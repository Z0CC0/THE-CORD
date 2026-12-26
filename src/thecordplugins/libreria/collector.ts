/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Collecting: what the client already received (Flux events) goes through extract.ts and
 * waits in memory; a flush writes everything in one transaction. No request is made here.
 */

import { DataStore } from "@api/index";
import { ChannelStore, GuildStore, MessageStore, SelectedChannelStore, UserStore } from "@webpack/common";

import { closeDb, prune, writeBatch } from "./db";
import { extractItems, mayHaveItems } from "./extract";
import { logger } from "./misc";
import { settings } from "./settings";
import { Item } from "./types";

const EXCLUDED_KEY = "libreria-excluded";
/** A flush this long after the first item of a batch, or at once when the batch is this big. */
const FLUSH_DELAY_MS = 2500;
const FLUSH_SIZE = 400;
/** The caps are applied again every this many records written. */
const PRUNE_EVERY = 2000;
const REMEMBERED = 5000;

let running = false;
const pending = new Map<string, Item>();
const pendingDeleted = new Set<string>();
const pendingNames = new Map<string, string>();
/** Names already written in this session: a name goes to the database once, then only if it changes. */
const knownNames = new Map<string, string>();
/** key -> address of what was queued lately: the same message seen again (a chat reopened) is dropped before the database. */
const remembered = new Map<string, string>();
/** Server channels opened in this session: with "only the channels you open", live messages count only there. */
const opened = new Set<string>();
let excluded = new Set<string>();
let flushTimer: ReturnType<typeof setTimeout> | undefined;
let pruneTimer: ReturnType<typeof setTimeout> | undefined;
let writing: Promise<void> = Promise.resolve();
let sincePrune = 0;
const listeners = new Set<(written: number) => void>();

export const isRunning = () => running;

/** Called after each flush that wrote something, with how many records. */
export function onWritten(fn: (written: number) => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
}

// ---------- scope

function isAgeRestricted(channel: any): boolean {
    try {
        if (channel.nsfw) return true;
        // a thread has no flag of its own: it follows the channel it hangs from
        return !!(channel.parent_id && ChannelStore.getChannel(channel.parent_id)?.nsfw);
    } catch {
        return false;
    }
}

/**
 * @param live true for a message that just arrived, false for history loaded in a channel
 * @returns the server id to store ("@me" for direct messages and groups), or null when out of scope
 */
function scopeOf(channelId: string, live: boolean): string | null {
    if (excluded.has(channelId)) return null;
    const channel = ChannelStore.getChannel(channelId);
    // a channel Discord does not know cannot be told apart: direct message or server, restricted or not
    if (!channel) return null;

    const guildId = channel.guild_id;
    if (!guildId) return settings.store.directMessages ? "@me" : null;

    const mode = settings.store.servers;
    if (mode === "off") return null;
    if (mode === "opened" && live && !opened.has(channelId)) return null;
    if (!settings.store.ageRestricted && isAgeRestricted(channel)) return null;
    return guildId;
}

// ---------- names

function remember(id: string, name: unknown) {
    if (typeof name !== "string" || !name || knownNames.get(id) === name) return;
    knownNames.set(id, name);
    pendingNames.set(id, name.slice(0, 100));
}

function rememberNames(message: any, channelId: string, guildId: string) {
    const { author } = message;
    if (author?.id) remember(`u:${author.id}`, author.global_name ?? author.globalName ?? author.username);
    const channel = ChannelStore.getChannel(channelId);
    if (channel?.name) remember(`c:${channelId}`, channel.name);
    else if (channel?.recipients?.length === 1) {
        const other = UserStore.getUser(channel.recipients[0]);
        if (other) remember(`c:${channelId}`, other.globalName ?? other.username);
    }
    if (guildId !== "@me") remember(`g:${guildId}`, GuildStore.getGuild(guildId)?.name);
}

// ---------- queue

function schedule() {
    if (pending.size >= FLUSH_SIZE) void flush();
    else flushTimer ??= setTimeout(() => void flush(), FLUSH_DELAY_MS);
}

/** Writes what is waiting. Flushes run one after the other. */
export function flush(): Promise<void> {
    clearTimeout(flushTimer);
    flushTimer = undefined;
    if (!pending.size && !pendingDeleted.size && !pendingNames.size) return writing;

    const items = [...pending.values()];
    const deleted = [...pendingDeleted];
    const names = [...pendingNames];
    pending.clear();
    pendingDeleted.clear();
    pendingNames.clear();

    writing = writing.then(async () => {
        try {
            const written = await writeBatch(items, deleted, names);
            if (!written) return;
            sincePrune += written;
            if (sincePrune >= PRUNE_EVERY) await applyCaps();
            for (const fn of listeners) fn(written);
        } catch (error) {
            logger.error("Failed to write the batch", error);
        }
    });
    return writing;
}

export async function applyCaps() {
    sincePrune = 0;
    try {
        await prune(Math.max(0, Math.floor(settings.store.maxItems ?? 0)), Math.max(0, settings.store.maxAgeDays ?? 0));
    } catch (error) {
        logger.error("Failed to apply the caps", error);
    }
}

/** For the two cap options: they fire while the plugin is off too. */
export function capsChanged() {
    if (running) void applyCaps();
}

// ---------- Flux

/**
 * @param live true for MESSAGE_CREATE and MESSAGE_UPDATE, false for history
 */
export function collect(message: any, channelId: string | undefined, live: boolean) {
    // this runs for every message of every server: the cheap checks first
    if (!running || !mayHaveItems(message)) return;
    channelId = message.channel_id ?? channelId;
    if (!channelId) return;
    const guildId = scopeOf(channelId, live);
    if (!guildId) return;

    try {
        // an update may carry only what changed: the text and the author are then in the message store
        let known: any;
        if (message.author === undefined || message.content === undefined) {
            known = MessageStore.getMessage(channelId, message.id);
        }
        const items = extractItems(message, {
            channelId,
            guildId,
            authorId: known?.author?.id,
            content: known?.content,
        });
        if (!items.length) return;

        let queued = false;
        for (const item of items) {
            const mark = `${item.url}|${item.k}|${item.title ?? ""}|${item.del ?? ""}`;
            if (remembered.get(item.key) === mark) continue;
            if (remembered.size >= REMEMBERED) remembered.clear();
            remembered.set(item.key, mark);
            pending.set(item.key, item);
            queued = true;
        }
        if (!queued) return;
        rememberNames(message, channelId, guildId);
        schedule();
    } catch (error) {
        logger.error("Failed to read a message", error);
    }
}

export function collectHistory(channelId: string | undefined, messages: unknown) {
    if (!running || !channelId || !Array.isArray(messages)) return;
    // history loads for the channel on screen: that is a channel you opened
    if (SelectedChannelStore.getChannelId() === channelId) opened.add(channelId);
    else if (settings.store.servers === "opened" && !opened.has(channelId) && ChannelStore.getChannel(channelId)?.guild_id) return;
    for (const message of messages) collect(message, channelId, false);
}

export function channelOpened(channelId: string | null | undefined) {
    if (running && channelId) opened.add(channelId);
}

/** Deleted messages keep their items, marked. Nothing is read here: the flush looks the ids up. */
export function markDeleted(channelId: string | undefined, ids: unknown) {
    if (!running || !channelId || !Array.isArray(ids) || !scopeOf(channelId, false)) return;
    for (const id of ids) {
        if (typeof id !== "string") continue;
        pendingDeleted.add(id);
        // the item may still be waiting for its first write
        for (const item of pending.values()) {
            if (item.m === id) item.del = 1;
        }
    }
    schedule();
}

// ---------- chats left out

export const isExcluded = (channelId: string) => excluded.has(channelId);
export const excludedCount = () => excluded.size;

export async function setExcluded(channelId: string, on: boolean) {
    if (on) excluded.add(channelId);
    else excluded.delete(channelId);
    if (on) {
        for (const [key, item] of pending) {
            if (item.c === channelId) pending.delete(key);
        }
    }
    await DataStore.set(EXCLUDED_KEY, [...excluded]);
}

export async function clearExcluded() {
    excluded = new Set();
    await DataStore.set(EXCLUDED_KEY, []);
}

/** After "forget": what was dropped must be collected again if it shows up again. */
export function forgetRemembered() {
    remembered.clear();
    knownNames.clear();
}

// ---------- life cycle

export function startCollector() {
    running = true;
    void DataStore.get<string[]>(EXCLUDED_KEY).then(list => {
        // setExcluded may have run before the list arrived: keep both
        for (const id of list ?? []) excluded.add(id);
    }).catch(error => logger.error("Failed to load the excluded chats", error));
    const current = SelectedChannelStore.getChannelId();
    if (current) opened.add(current);
    // not at start, when Discord is busy loading everything else
    pruneTimer = setTimeout(() => void applyCaps(), 60_000);
}

export function stopCollector() {
    running = false;
    clearTimeout(pruneTimer);
    pruneTimer = undefined;
    // what was collected while the plugin was on is still written, then the database is let go
    void flush().then(closeDb);
    remembered.clear();
    knownNames.clear();
    opened.clear();
    listeners.clear();
}
