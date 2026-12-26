/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Testcord's Exporter by sirphantom89 (src/testcordplugins/exporter/index.tsx, GPL-3.0-or-later):
// reading the whole history page by page and saving the file. Changes: Discord's own RestAPI instead of fetch
// with the token read by hand, and no request coordinator (the engine has none); one page a second instead of
// 4, the limit on this route is about 5 requests in 5 seconds, and slower for the rest of the job once Discord
// says to slow down; the job lives outside the window, so closing it doesn't lose a long download; Stop, or an
// error part way, saves what was read in a file marked "partial" (the original threw all of it away); the last
// file stays in memory so it can be saved again without asking Discord anything; deleted messages come from
// Rivela's log.

import { sleep } from "@utils/misc";
import { Constants, MessageStore, RestAPI } from "@webpack/common";

import { getDatabase } from "../../rivela/registro/db";
import { settings } from "../settings";
import { buildFile, ExportFormat, fromCachedMessage, proxyOf, RichMessage } from "./formats";

export interface ExportChannel {
    id: string;
    name: string;
}

export type ExportPhase = "idle" | "running" | "stopping" | "done" | "stopped" | "failed";

interface BuiltFile {
    content: string;
    name: string;
    mime: string;
}

const PAGE_GAP_MS = 1000;
const MAX_GAP_MS = 5000;
const MAX_PAGE_RETRIES = 3;
/** Asked to wait longer than this, the job saves what it has instead of sitting there and trying again. */
const MAX_WAIT_S = 60;

let phase: ExportPhase = "idle";
let progress = "";
/** Between two requests. Doubles at every 429 and stays there until the job ends. */
let gap = PAGE_GAP_MS;
let lastFile: BuiltFile | null = null;

const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

function report(text: string) {
    progress = text;
    for (const listener of listeners) listener();
}

export const getPhase = () => phase;
export const getProgress = () => progress;
export const isExporting = () => phase === "running" || phase === "stopping";
export const canSaveAgain = () => !isExporting() && lastFile !== null;

// a function, so that TypeScript doesn't narrow `phase` across the awaits
const stopRequested = () => phase !== "running";

/** Sleeps in slices, so Stop is felt at once and not at the end of a long wait. False when the job was stopped meanwhile. */
async function pause(ms: number) {
    for (let left = ms; left > 0 && !stopRequested(); left -= 250) await sleep(Math.min(left, 250));
    return !stopRequested();
}

function fromApi(m: any): RichMessage {
    return {
        id: m.id,
        timestamp: m.timestamp,
        editedAt: m.edited_timestamp ?? undefined,
        authorId: m.author.id,
        authorName: m.author.global_name ?? m.author.username,
        authorGlobalName: m.author.global_name ?? undefined,
        authorAvatar: m.author.avatar ?? null,
        content: m.content ?? "",
        attachments: (m.attachments ?? []).map((a: any) => ({
            url: a.url, filename: a.filename, size: a.size,
            contentType: a.content_type ?? "application/octet-stream",
        })),
        embeds: (m.embeds ?? []).map((e: any) => ({
            title: e.title, description: e.description, url: e.url,
            image: proxyOf(e.image) ?? proxyOf(e.thumbnail), type: e.type ?? "rich",
        })),
        stickers: (m.sticker_items ?? []).map((s: any) => ({ name: s.name, id: s.id })),
        reactions: (m.reactions ?? []).map((r: any) => ({ emoji: r.emoji.name ?? r.emoji.id, count: r.count })),
        referencedMessage: m.referenced_message ? {
            id: m.referenced_message.id,
            authorName: m.referenced_message.author?.username ?? "Unknown",
            content: m.referenced_message.content?.slice(0, 100) ?? "",
        } : undefined,
        pinned: m.pinned ?? false,
        type: m.type ?? 0,
        components: m.components ?? [],
        deleted: false
    };
}

/** One page of the history, or null when the job was stopped while waiting for Discord's rate limit. */
async function fetchPage(channelId: string, before: string | null, onWait: (seconds: number) => void): Promise<any[] | null> {
    const query: Record<string, any> = { limit: 100 };
    if (before) query.before = before;

    for (let attempt = 0; ; attempt++) {
        try {
            const res = await RestAPI.get({ url: Constants.Endpoints.MESSAGES(channelId), query, oldFormErrors: true });
            return Array.isArray(res.body) ? res.body : [];
        } catch (e: any) {
            const asked = Number(e?.body?.retry_after);
            const wait = asked > 0 ? Math.ceil(asked) : 2 ** attempt;
            if (e?.status !== 429 || attempt >= MAX_PAGE_RETRIES || wait > MAX_WAIT_S) {
                throw new Error(e?.status ? `Discord answered with an error (HTTP ${e.status})` : "Can't reach Discord");
            }
            gap = Math.min(gap * 2, MAX_GAP_MS);
            onWait(wait);
            if (!await pause(wait * 1000)) return null;
        }
    }
}

function loadedMessages(channelId: string): RichMessage[] {
    const cached: any = MessageStore.getMessages(channelId);
    const raw: any[] = Array.isArray(cached) ? cached : (cached?._array ?? Object.values(cached ?? {}));
    return raw
        .filter(m => m && m.state === "SENT" && !m.deleted)
        .flatMap(m => {
            try { return [fromCachedMessage(m, false)]; } catch { return []; }
        });
}

/** What Rivela kept of the messages that are gone: they are not in the history any more. */
async function addDeleted(channelId: string, messages: Map<string, RichMessage>) {
    try {
        const database = await getDatabase();
        const records = await database.transaction("messages").store.index("by_channel_id").getAll(channelId);
        for (const record of records as any[]) {
            const gone = record.status === "DELETED" || record.status === "GHOST_PINGED";
            if (!gone || !record.message || messages.has(record.message_id)) continue;
            // the log can be imported from a file: a record that can't be read is left out, the others stay
            try {
                messages.set(record.message_id, fromCachedMessage({ ...record.message, id: record.message_id }, true));
            } catch { }
        }
    } catch { }
}

async function saveFile({ content, name, mime }: BuiltFile) {
    const { DiscordNative } = window as any;
    if (DiscordNative?.fileManager?.saveWithDialog) {
        await DiscordNative.fileManager.saveWithDialog(new TextEncoder().encode(content), name);
        return;
    }

    const url = URL.createObjectURL(new Blob([content], { type: mime }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
}

/** Reads one chat and saves its file. Returns what went wrong while reading, if something did. */
async function exportChannel(channel: ExportChannel, format: ExportFormat, prefix: string): Promise<string | null> {
    const messages = new Map<string, RichMessage>();
    let failure: string | null = null;
    let partial = false;

    if (settings.store.exportLoadedOnly) {
        for (const m of loadedMessages(channel.id)) messages.set(m.id, m);
    } else {
        let before: string | null = null;
        while (!stopRequested()) {
            let page: any[] | null;
            try {
                page = await fetchPage(channel.id, before, seconds => report(`${prefix}Discord asked to slow down, waiting ${seconds} s`));
            } catch (e: any) {
                failure = `${prefix}${e.message}. The file holds what was read until then.`;
                break;
            }
            if (!page?.length) break;
            for (const m of page) {
                try { messages.set(m.id, fromApi(m)); } catch { }
            }
            report(`${prefix}${messages.size} messages read`);
            if (page.length < 100) break;
            before = page[page.length - 1].id;
            await pause(gap);
        }
        partial = failure !== null || stopRequested();
    }

    if (settings.store.exportDeleted) await addDeleted(channel.id, messages);

    if (!messages.size) {
        report(`${prefix}No messages`);
        return failure;
    }

    const sorted = [...messages.values()].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    const list = sorted.map(m => ({
        ...m,
        attachments: settings.store.exportMedia ? m.attachments : [],
        embeds: settings.store.exportEmbeds ? m.embeds : [],
        reactions: settings.store.exportReactions ? m.reactions : [],
        stickers: settings.store.exportReactions ? m.stickers : []
    }));

    report(`${prefix}${list.length} messages, saving the file`);
    let built: ReturnType<typeof buildFile>;
    try {
        built = buildFile(format, list, channel.name);
    } catch {
        // whatever the chosen format tripped on, the messages are read and JSON takes them as they are
        built = buildFile("json", list, channel.name);
    }
    const safeName = channel.name.replace(/[^a-z0-9_-]/gi, "_").slice(0, 30) || "Chat";
    const date = new Date().toISOString().slice(0, 10);
    lastFile = { content: built.content, name: `Chat_${safeName}_${date}${partial ? "_partial" : ""}.${built.ext}`, mime: built.mime };
    await saveFile(lastFile);
    return failure;
}

/** One file per chat. Runs on its own: the window can close and Discord stays usable. */
export async function startExport(channels: ExportChannel[], format: ExportFormat) {
    if (isExporting()) return;
    phase = "running";
    gap = PAGE_GAP_MS;
    lastFile = null;
    report("");

    let failure: string | null = null;
    try {
        for (let i = 0; i < channels.length && !failure && !stopRequested(); i++) {
            // the next chat is one more request to Discord: it waits like the next page does
            if (i > 0 && !settings.store.exportLoadedOnly && !await pause(gap)) break;
            const prefix = channels.length > 1 ? `[${i + 1}/${channels.length}] ` : "";
            failure = await exportChannel(channels[i], format, prefix);
        }
    } catch (e: any) {
        failure = `Can't save the file: ${e?.message ?? e}`;
    }

    const stopped = stopRequested();
    phase = failure ? "failed" : stopped ? "stopped" : "done";
    report(failure ?? (stopped ? "Stopped, the file holds what was read until then" : "Done"));
}

/** Also called when the plugin stops: the job ends at its next check and saves what it read. */
export function stopExport() {
    if (phase !== "running") return;
    phase = "stopping";
    report("Stopping");
}

/** The last file again, from memory: for a save window closed by mistake or a save that failed. No request to Discord. */
export async function saveAgain() {
    if (!canSaveAgain()) return;
    try {
        await saveFile(lastFile!);
    } catch (e: any) {
        phase = "failed";
        report(`Can't save the file: ${e?.message ?? e}`);
    }
}
