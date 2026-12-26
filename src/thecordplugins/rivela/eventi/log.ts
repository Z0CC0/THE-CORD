/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Testcord's EventLogs plugin (src/testcordplugins/eventLogs, GPL-3.0-or-later).
// Changes: message deletes/edits, pings and the logout entry are gone (Rivela's eliminati/
// already keeps messages); the bulk VOICE_STATE_UPDATES Discord sends when a server loads
// no longer count as "joined"; servers you join or leave are logged; the texts are stored
// in English and translated on screen by the Lingua plugin; no Nightcord helpers.

/*
 * Log of voice, friend and server events, kept on this PC (IndexedDB through
 * DataStore). Newest first in memory, saved a few seconds after the last change.
 */

import { DataStore } from "@api/index";
import { Logger } from "@utils/Logger";
import { ChannelStore, GuildStore, SelectedChannelStore, UserStore } from "@webpack/common";

import { settings } from "../settings";

export type EventType =
    | "voice_join" | "voice_leave" | "voice_move" | "voice_mute" | "voice_deaf" | "voice_stream" | "voice_server_mute"
    | "friend_add" | "friend_remove" | "friend_request" | "friend_request_cancel" | "block" | "unblock"
    | "guild_join" | "guild_leave" | "member_join" | "member_leave" | "member_ban" | "member_unban" | "member_timeout";

export type EventCategory = "voice" | "friends" | "servers";

export interface LoggedEvent {
    id: string;
    type: EventType;
    /** ms since epoch */
    at: number;
    userId?: string;
    userName?: string;
    /** avatar hash, null for the default one */
    avatar?: string | null;
    channelId?: string;
    channelName?: string;
    guildId?: string;
    guildName?: string;
    /** what happened, in English: the Lingua plugin translates it on screen */
    text: string;
    /** voice_move: the channel they came from */
    fromChannel?: string;
    /** member_timeout: when it ends, ms since epoch */
    until?: number;
    /** it happened to you, or in the voice channel you were in */
    mine?: boolean;
}

const STORE_KEY = "rivela-events";
export const DEFAULT_MAX_EVENTS = 10000;
const MAX_PREV_VOICE = 2000;
const logger = new Logger("Rivela");

let events: LoggedEvent[] = [];
let counter = 0;
let version = 0;
const listeners = new Set<() => void>();

export const getEvents = () => events;
export const getVersion = () => version;

/** Called after each batch of changes; returns the function that unsubscribes. */
export function onEventsChange(fn: () => void) {
    listeners.add(fn);
    return () => { listeners.delete(fn); };
}

export function categoryOf(type: EventType): EventCategory {
    if (type.startsWith("voice_")) return "voice";
    if (type.startsWith("friend_") || type === "block" || type === "unblock") return "friends";
    return "servers";
}

function enabled(category: EventCategory) {
    const s = settings.store;
    if (!s.eventLog) return false;
    return category === "voice" ? s.logVoiceEvents : category === "friends" ? s.logFriendEvents : s.logServerEvents;
}

function readMaxEvents() {
    const { maxEvents } = settings.store;
    return Number.isInteger(maxEvents) && maxEvents >= 0 ? maxEvents : DEFAULT_MAX_EVENTS;
}

/**
 * The limit in force. Not read from the settings on every event: while "20000" is being typed the
 * setting is "2" for a moment, and cutting the log to 2 events cannot be undone. See applyLimit.
 */
let maxInForce = DEFAULT_MAX_EVENTS;

export function getMaxEvents() {
    return maxInForce;
}

function prune() {
    const max = getMaxEvents();
    if (max > 0 && events.length > max) events.length = max;
}

// ---- persistence ---------------------------------------------------------

/** False until the saved log was read: saving before that would replace it with this session's events. */
let loaded = false;

export async function load() {
    let saved: LoggedEvent[] | undefined;
    try {
        saved = await DataStore.get<LoggedEvent[]>(STORE_KEY);
    } catch (e) {
        logger.error("Could not read the event log, nothing will be saved this session", e);
        return;
    }
    loaded = true;
    if (!Array.isArray(saved)) return;
    events = saved.concat(events).sort((a, b) => b.at - a.at);
    prune();
    counter = events.length;
    bump();
}

export function save() {
    if (!loaded) return;
    const max = getMaxEvents();
    const toSave = max > 0 ? events.slice(0, max) : events;
    void DataStore.set(STORE_KEY, toSave).catch(e => logger.error("Could not save the event log", e));
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
/** A busy server fires many events a second: one write every 10 s at most. */
function scheduleSave() {
    if (saveTimer !== null) return;
    saveTimer = setTimeout(() => { saveTimer = null; save(); }, 10_000);
}

let flushTimer: ReturnType<typeof setTimeout> | null = null;
function bump() {
    version++;
    for (const fn of listeners) {
        try { fn(); } catch (e) { logger.error(e); }
    }
}
/** Tell the open modal half a second after the last event, so it does not redraw per event. */
function scheduleFlush() {
    if (flushTimer !== null) return;
    flushTimer = setTimeout(() => { flushTimer = null; bump(); scheduleSave(); }, 500);
}

function push(entry: Omit<LoggedEvent, "id" | "at">) {
    if (!enabled(categoryOf(entry.type))) return;
    const at = Date.now();
    events.unshift({ id: `${at}-${counter++}`, at, ...entry });
    prune();
    scheduleFlush();
}

/** Drop the entries that match; the list and the file follow right away. */
export function removeEvents(keep: (e: LoggedEvent) => boolean) {
    events = events.filter(keep);
    bump();
    save();
}

let limitTimer: ReturnType<typeof setTimeout> | null = null;
/** After a change of the limit from the settings: in force 5 s after the last keystroke, not at each one. */
export function applyLimit() {
    if (limitTimer !== null) clearTimeout(limitTimer);
    limitTimer = setTimeout(() => {
        limitTimer = null;
        maxInForce = readMaxEvents();
        if (!loaded) return;
        prune();
        bump();
        save();
    }, 5000);
}

// ---- helpers -------------------------------------------------------------

function userInfo(userId: string, raw?: any) {
    const u = UserStore.getUser(userId);
    return {
        userId,
        userName: u?.globalName ?? u?.username ?? raw?.global_name ?? raw?.globalName ?? raw?.username ?? userId,
        avatar: u?.avatar ?? raw?.avatar ?? null
    };
}

function channelName(channel: any) {
    if (!channel) return undefined;
    return channel.name || (channel.guild_id ? undefined : "DM call");
}

function placeInfo(channelId: string | undefined, guildId?: string | null) {
    const channel = channelId ? ChannelStore.getChannel(channelId) : undefined;
    const gid = guildId ?? channel?.guild_id ?? undefined;
    return {
        channelId,
        channelName: channelName(channel),
        guildId: gid,
        guildName: gid ? GuildStore.getGuild(gid)?.name : undefined
    };
}

function guildInfo(guildId: string | undefined) {
    return { guildId, guildName: guildId ? GuildStore.getGuild(guildId)?.name ?? knownGuilds.get(guildId) : undefined };
}

const me = () => UserStore.getCurrentUser()?.id;

// ---- voice ---------------------------------------------------------------

interface PrevVoice { selfMute: boolean; selfDeaf: boolean; mute: boolean; selfStream: boolean; }
const prevVoice = new Map<string, PrevVoice>();
let myVoiceChannelId: string | null = null;

function rememberVoice(userId: string, s: any) {
    prevVoice.delete(userId);
    prevVoice.set(userId, { selfMute: !!s.selfMute, selfDeaf: !!s.selfDeaf, mute: !!s.mute, selfStream: !!s.selfStream });
    while (prevVoice.size > MAX_PREV_VOICE) {
        const oldest = prevVoice.keys().next().value;
        if (oldest === undefined) break;
        prevVoice.delete(oldest);
    }
}

function onVoiceStates(d: any) {
    // the gateway's VOICE_STATE_UPDATE carries receivedAt; the bulk dispatches that
    // come with a server loading, a call or the connection do not: they only seed the memory
    const live = !!d?.receivedAt && !d.initial;
    const myId = me();

    for (const s of d?.voiceStates ?? []) {
        const { userId, channelId, oldChannelId } = s;
        if (!userId) continue;

        const prev = prevVoice.get(userId);
        rememberVoice(userId, s);
        if (!live) {
            if (userId === myId) myVoiceChannelId = channelId ?? null;
            continue;
        }

        const mine = userId === myId
            || (myVoiceChannelId != null && (channelId === myVoiceChannelId || oldChannelId === myVoiceChannelId));
        if (userId === myId) myVoiceChannelId = channelId ?? null;

        const who = userInfo(userId);
        const place = placeInfo(channelId ?? oldChannelId, s.guildId);

        if (channelId && !oldChannelId) {
            push({ type: "voice_join", text: "Joined", ...who, ...place, mine });
        } else if (oldChannelId && !channelId) {
            push({ type: "voice_leave", text: "Left", ...who, ...place, mine });
        } else if (oldChannelId && channelId && oldChannelId !== channelId) {
            push({ type: "voice_move", text: "Moved from", fromChannel: channelName(ChannelStore.getChannel(oldChannelId)) ?? "?", ...who, ...place, mine });
        }

        if (!prev || !channelId) continue;
        const base = { ...who, ...place, mine };
        if (!!s.selfMute !== prev.selfMute) push({ type: "voice_mute", text: s.selfMute ? "Mic muted" : "Mic unmuted", ...base });
        if (!!s.selfDeaf !== prev.selfDeaf) push({ type: "voice_deaf", text: s.selfDeaf ? "Deafened" : "Undeafened", ...base });
        if (!!s.mute !== prev.mute) push({ type: "voice_server_mute", text: s.mute ? "Muted by a moderator" : "Unmuted by a moderator", ...base });
        if (!!s.selfStream !== prev.selfStream) push({ type: "voice_stream", text: s.selfStream ? "Stream started" : "Stream stopped", ...base });
    }
}

// ---- friends -------------------------------------------------------------

// relationship types: 1 friend, 2 blocked, 3 incoming request, 4 outgoing request
function onRelationshipAdd({ relationship: r }: any) {
    if (!r?.id) return;
    const type = Number(r.type);
    const who = userInfo(r.id, r.user);
    if (type === 1) push({ type: "friend_add", text: "Friend added", ...who });
    else if (type === 2) push({ type: "block", text: "Blocked", ...who });
    else if (type === 3) push({ type: "friend_request", text: "Friend request received", ...who });
    else if (type === 4) push({ type: "friend_request", text: "Friend request sent", ...who });
}

function onRelationshipRemove({ relationship: r }: any) {
    if (!r?.id) return;
    const type = Number(r.type);
    const who = userInfo(r.id, r.user);
    if (type === 1) push({ type: "friend_remove", text: "Friend removed", ...who });
    else if (type === 2) push({ type: "unblock", text: "Unblocked", ...who });
    else if (type === 3 || type === 4) push({ type: "friend_request_cancel", text: "Friend request cancelled", ...who });
}

// ---- servers -------------------------------------------------------------

/** id -> name of the servers you are in, to tell a new one from one that just loaded. */
const knownGuilds = new Map<string, string>();
let guildsReady = false;

function seedGuilds(fromPayload?: any[]) {
    for (const g of fromPayload ?? []) if (g?.id) knownGuilds.set(g.id, g.name ?? knownGuilds.get(g.id) ?? "");
    for (const g of GuildStore.getGuildsArray()) knownGuilds.set(g.id, g.name);
}

function onConnectionOpen(d: any) {
    seedGuilds(d?.guilds);
    guildsReady = true;
    myVoiceChannelId = SelectedChannelStore.getVoiceChannelId?.() ?? null;
}

function onGuildCreate({ guild }: any) {
    if (!guild?.id || guild.unavailable) return;
    const isNew = guildsReady && !knownGuilds.has(guild.id);
    knownGuilds.set(guild.id, guild.name ?? "");
    if (isNew) push({ type: "guild_join", text: "You joined the server", ...guildInfo(guild.id) });
}

function onGuildDelete({ guild }: any) {
    if (!guild?.id || guild.unavailable) return;
    const name = knownGuilds.get(guild.id) ?? guild.name;
    knownGuilds.delete(guild.id);
    if (guildsReady) push({ type: "guild_leave", text: "You left the server", guildId: guild.id, guildName: name || undefined });
}

function member(type: EventType, text: string) {
    return ({ guildId, user }: any) => {
        if (!guildId || !user?.id || user.id === me()) return;
        push({ type, text, ...userInfo(user.id, user), ...guildInfo(guildId) });
    };
}

/** guildId:userId -> the timeout already logged, so role or nick changes do not log it again. */
const timeouts = new Map<string, string>();

function onMemberUpdate(d: any) {
    const { guildId, user } = d ?? {};
    if (!guildId || !user?.id) return;
    const key = `${guildId}:${user.id}`;
    const raw = d.communicationDisabledUntil ?? d.communication_disabled_until;
    const until = raw ? Date.parse(raw) : NaN;
    if (!(until > Date.now())) {
        timeouts.delete(key);
        return;
    }
    if (timeouts.get(key) === raw) return;
    // the map is empty after a restart: the log itself knows whether this timeout is already in it
    const known = !timeouts.has(key) && events.some(e => e.type === "member_timeout" && e.userId === user.id && e.guildId === guildId && e.until === until);
    timeouts.set(key, raw);
    if (known) return;
    push({ type: "member_timeout", text: "Timed out until", until, ...userInfo(user.id, user), ...guildInfo(guildId) });
}

/** Flux handlers of the part, keyed by event. */
export const handlers = {
    CONNECTION_OPEN: onConnectionOpen,
    VOICE_STATE_UPDATES: onVoiceStates,
    RELATIONSHIP_ADD: onRelationshipAdd,
    RELATIONSHIP_REMOVE: onRelationshipRemove,
    GUILD_CREATE: onGuildCreate,
    GUILD_DELETE: onGuildDelete,
    GUILD_MEMBER_ADD: member("member_join", "Joined the server"),
    GUILD_MEMBER_REMOVE: member("member_leave", "Left the server"),
    GUILD_BAN_ADD: member("member_ban", "Banned"),
    GUILD_BAN_REMOVE: member("member_unban", "Unbanned"),
    GUILD_MEMBER_UPDATE: onMemberUpdate,
};

export function start() {
    seedGuilds();
    guildsReady = knownGuilds.size > 0;
    myVoiceChannelId = SelectedChannelStore.getVoiceChannelId?.() ?? null;
    maxInForce = readMaxEvents();
    void load();
}

export function stop() {
    if (flushTimer !== null) { clearTimeout(flushTimer); flushTimer = null; }
    if (saveTimer !== null) { clearTimeout(saveTimer); saveTimer = null; }
    if (limitTimer !== null) { clearTimeout(limitTimer); limitTimer = null; }
    save();
    loaded = false;
    events = [];
    prevVoice.clear();
    knownGuilds.clear();
    timeouts.clear();
    listeners.clear();
    guildsReady = false;
    myVoiceChannelId = null;
}
