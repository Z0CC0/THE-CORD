/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * One-time import of the archive kept by older versions of Rivela (DataStore keys
 * "rivela-deleted" for the list, "rivela-raw:<message id>" for the whole message,
 * "rivela-file:<attachment id>" for a saved file) into the message log's database,
 * as DELETED records. Saved files are written to the attachments folder and linked
 * to their record, the same way the log saves them. A message the log already has
 * is left as it is. Afterwards the old keys are deleted and a flag stops this from
 * running again. If the attachments folder cannot be reached nothing is touched and
 * it is tried again at the next start; a single file that cannot be written keeps
 * its old key.
 */

import { DataStore } from "@api/index";
import { Logger } from "@utils/Logger";

import { getLogById, importLogRecords } from "./db";
import { Native } from "./nativeShim";
import { ensureDefaultDir, getAttachmentExt } from "./saveImage";
import { LoggedAttachment, LoggedMessage, LogRecord, LogStatus } from "./types";

const log = new Logger("Rivela");

const FLAG_KEY = "rivela-archive-imported";
const LOG_KEY = "rivela-deleted";
const RAW_PREFIX = "rivela-raw:";
const FILE_PREFIX = "rivela-file:";

/** An entry of the old "rivela-deleted" list. */
interface OldEntry {
    id: string;
    channelId: string;
    guildId?: string;
    authorId: string;
    authorName: string;
    content: string;
    sentAt: number;
    deletedAt: number;
    attachments: { id: string; filename: string; contentType?: string; size: number; saved: boolean; }[];
    embedUrls?: string[];
    hasRaw?: boolean;
}

const iso = (ms: number | undefined) => new Date(Number.isFinite(ms) ? ms! : Date.now()).toISOString();

/** The old entry as a log message: the stored full message when there is one, else rebuilt from the entry. */
function toLoggedMessage(entry: OldEntry | undefined, raw: any): LoggedMessage | undefined {
    if (raw && typeof raw === "object" && typeof raw.id === "string" && typeof raw.channel_id === "string") {
        const message = { ...raw } as LoggedMessage;
        message.timestamp = new Date(String(raw.timestamp ?? iso(entry?.sentAt))).toISOString();
        message.author = raw.author && typeof raw.author === "object" ? raw.author : { id: entry?.authorId, username: entry?.authorName };
        message.attachments = (Array.isArray(raw.attachments) ? raw.attachments : []).map((a: LoggedAttachment) => ({ ...a, deleted: true }));
        message.embeds = Array.isArray(raw.embeds) ? raw.embeds : [];
        message.mentions = Array.isArray(raw.mentions) ? raw.mentions : [];
        message.editHistory = Array.isArray(raw.editHistory) ? raw.editHistory : [];
        message.deleted = true;
        message.deletedTimestamp ??= iso(entry?.deletedAt);
        return message;
    }
    if (!entry?.id || !entry.channelId) return;

    return {
        id: entry.id,
        channel_id: entry.channelId,
        guild_id: entry.guildId,
        guildId: entry.guildId,
        author: { id: entry.authorId, username: entry.authorName },
        content: entry.content ?? "",
        timestamp: iso(entry.sentAt),
        attachments: (entry.attachments ?? []).map(a => ({
            id: a.id,
            filename: a.filename,
            content_type: a.contentType,
            size: a.size,
            deleted: true
        })),
        // links of GIFs and images from other sites: kept as plain link embeds
        embeds: (entry.embedUrls ?? []).map(url => ({ type: "link", url })),
        mentions: [],
        editHistory: [],
        deleted: true,
        deletedTimestamp: iso(entry.deletedAt)
    } as unknown as LoggedMessage;
}

let running = false;

export async function importOldArchive() {
    if (running) return;
    running = true;
    try {
        if (await DataStore.get(FLAG_KEY)) return;

        const allKeys = (await DataStore.keys()).filter((k): k is string => typeof k === "string");
        const entries = (await DataStore.get<OldEntry[]>(LOG_KEY)) ?? [];
        const rawKeys = allKeys.filter(k => k.startsWith(RAW_PREFIX));
        const fileKeys = allKeys.filter(k => k.startsWith(FILE_PREFIX));

        if (!entries.length && !rawKeys.length && !fileKeys.length) {
            await DataStore.set(FLAG_KEY, true);
            return;
        }

        // every message: the ones in the list, plus any full message left without its entry
        const byId = new Map<string, OldEntry | undefined>(entries.filter(e => e?.id).map(e => [e.id, e]));
        for (const key of rawKeys) {
            const id = key.slice(RAW_PREFIX.length);
            if (!byId.has(id)) byId.set(id, undefined);
        }
        const ids = [...byId.keys()];
        const raws = await DataStore.getMany(ids.map(id => RAW_PREFIX + id));

        const savedFiles = new Set(fileKeys.map(k => k.slice(FILE_PREFIX.length)));
        let dir = "";
        if (savedFiles.size) {
            dir = await ensureDefaultDir();
            // the folder of saved files cannot be reached: try again at the next start
            if (!dir) return;
        }

        const records: LogRecord[] = [];
        const written = new Set<string>();
        const now = new Date().toISOString();
        for (const [i, id] of ids.entries()) {
            const entry = byId.get(id);
            const message = toLoggedMessage(entry, raws[i]);
            if (!message) continue;

            for (const att of message.attachments) {
                if (!att.id || !savedFiles.has(att.id)) continue;
                try {
                    const blob = await DataStore.get<Blob>(FILE_PREFIX + att.id);
                    if (!blob) continue;
                    const ext = getAttachmentExt(att.filename ?? "");
                    const name = ext ? `${att.id}.${ext}` : att.id;
                    const res = await Native.writeImageNative(name, new Uint8Array(await blob.arrayBuffer()), dir);
                    if (!res.success) continue;
                    att.path = `${dir}${dir.includes("\\") ? "\\" : "/"}${name}`;
                    written.add(att.id);
                } catch (e) {
                    log.warn("Could not move a saved file of the old archive", att.id, e);
                }
            }

            records.push({
                message_id: message.id,
                channel_id: message.channel_id,
                status: LogStatus.DELETED,
                message,
                createdAt: message.deletedTimestamp ?? now,
                updatedAt: now
            });
        }

        // a message the log already has stays as it is
        const existing = await Promise.all(records.map(r => getLogById(r.message_id).catch(() => undefined)));
        const fresh = records.filter((_, i) => !existing[i]);
        await importLogRecords(fresh);

        // files of no message are of no use; files that could not be written keep their key
        const usedFiles = new Set(records.flatMap(r => r.message.attachments.map(a => a.id).filter(Boolean) as string[]));
        await DataStore.delMany([
            LOG_KEY,
            ...rawKeys,
            ...fileKeys.filter(k => {
                const id = k.slice(FILE_PREFIX.length);
                return written.has(id) || !usedFiles.has(id);
            })
        ]);
        await DataStore.set(FLAG_KEY, true);
        log.info(`Imported ${fresh.length} deleted messages and ${written.size} files from the old archive.`);
    } catch (e) {
        log.error("Could not import the old archive", e);
    } finally {
        running = false;
    }
}
