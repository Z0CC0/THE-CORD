/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// THE CORD: periodic cleanup of the message log from the plugin's settings. Every chat with logged deleted or
// edited messages, with how many, and a button to delete one chat's records; "Clear everything" wipes them all.
// Unlike Testcord's clear items (channel menu, logs window), each clear also removes the attachment files saved
// on disk that no remaining record points at, so the space really comes back. Chat names sit in a class with
// "markup" in it, so Lingua leaves them alone.

import { ChannelStore, GuildStore, TextInput, useEffect, UserStore, useState } from "@webpack/common";

import { getDatabase } from "./db";
import { flushQueuedLogs, removeAllLogs, removeChannelLogs } from "./engine";
import { Native } from "./nativeShim";
import { ensureDefaultDir, getAttachmentDir } from "./saveImage";
import { type LogRecord, LogStatus } from "./types";
import { cl, showAlert, showToast } from "./utils";

/** Files younger than this are never removed as orphans: their record may still be on its way to the database. */
const ORPHAN_MIN_AGE_MS = 2 * 60_000;

interface ChatStat {
    channelId: string;
    name: string;
    where: string;
    /** Discord no longer knows this chat, so the name is a guess from the people who wrote in it. */
    unknown: boolean;
    deleted: number;
    edited: number;
}

function attachmentIdsOf(record: LogRecord, into: Set<string>) {
    for (const att of record.message?.attachments ?? []) if (att?.id) into.add(att.id);
    for (const rev of record.message?.editHistory ?? []) {
        for (const att of (rev as { attachments?: Array<{ id?: string; }>; })?.attachments ?? []) if (att?.id) into.add(att.id);
    }
}

function describeChannel(channelId: string): Pick<ChatStat, "name" | "where" | "unknown"> {
    const channel = ChannelStore.getChannel(channelId);
    if (!channel) return { name: channelId, where: "Unknown chat", unknown: true };
    if (channel.guild_id) {
        return { name: `#${channel.name}`, where: GuildStore.getGuild(channel.guild_id)?.name ?? "Server", unknown: false };
    }
    if (channel.name) return { name: channel.name, where: "Group", unknown: false };
    const people = (channel.recipients ?? []).map(id => {
        const user = UserStore.getUser(id);
        return user?.globalName ?? user?.username ?? id;
    });
    return { name: people.join(", ") || "DM", where: "DM", unknown: false };
}

/** One pass over the whole log: records per chat, and every attachment id still in use. */
async function readLog() {
    // what is still queued must count too, or its files would look unused
    await flushQueuedLogs();
    const database = await getDatabase();
    const myId = UserStore.getCurrentUser()?.id;
    const chats = new Map<string, ChatStat>();
    const inUse = new Set<string>();
    let cursor = await database.transaction("messages").store.openCursor();
    while (cursor) {
        const record = cursor.value as LogRecord;
        const channelId = record.channel_id ?? (record.message as { channel_id?: string; })?.channel_id;
        if (channelId) {
            let stat = chats.get(channelId);
            if (!stat) {
                stat = { channelId, ...describeChannel(channelId), deleted: 0, edited: 0 };
                chats.set(channelId, stat);
            }
            // a chat Discord forgot (a server you left, a closed DM): name it after someone else who wrote there
            if (stat.unknown && stat.name === channelId) {
                const author = (record.message as { author?: { id?: string; globalName?: string; username?: string; }; })?.author;
                const name = author?.globalName ?? author?.username;
                if (name && author?.id !== myId) stat.name = `${name} (${channelId})`;
            }
            if (record.status === LogStatus.EDITED) stat.edited++;
            else stat.deleted++;
        }
        attachmentIdsOf(record, inUse);
        cursor = await cursor.continue();
    }
    return { chats: [...chats.values()].sort((a, b) => b.deleted + b.edited - (a.deleted + a.edited)), inUse };
}

/** Deletes the saved attachment files that no record points at any more. Returns how many went. */
async function removeOrphanFiles(inUse: Set<string>): Promise<number> {
    const dir = getAttachmentDir() || await ensureDefaultDir();
    if (!dir) return 0;
    const result = await Native.pruneAttachmentFiles(dir, Date.now() - ORPHAN_MIN_AGE_MS, [...inUse]);
    return result.deleted;
}

function filesNote(files: number) {
    return files > 0 ? ` ${files} saved files removed from disk.` : "";
}

export function LogCleanup() {
    const [chats, setChats] = useState<ChatStat[] | null>(null);
    const [failed, setFailed] = useState(false);
    const [query, setQuery] = useState("");
    const [busy, setBusy] = useState(false);

    async function reload() {
        try {
            const log = await readLog();
            setChats(log.chats);
            setFailed(false);
            return log;
        } catch {
            setChats([]);
            setFailed(true);
            return null;
        }
    }
    useEffect(() => { void reload(); }, []);

    /** Runs one cleanup, then removes the files it left without a record and reads the log again. */
    async function run(work: () => Promise<unknown>, done: (files: number) => string, error: string) {
        setBusy(true);
        try {
            await work();
            const log = await reload();
            const files = log ? await removeOrphanFiles(log.inUse) : 0;
            showToast(done(files), "success");
        } catch {
            showToast(error, "critical");
            await reload();
        } finally {
            setBusy(false);
        }
    }

    const confirmChat = (chat: ChatStat) => showAlert({
        title: `Delete the logs of ${chat.name}`,
        body: `This deletes ${chat.deleted + chat.edited} saved records (deleted messages and edit histories) of this chat, protected ones too, and their saved files. It cannot be undone.`,
        confirmText: "Delete",
        cancelText: "Cancel",
        onConfirm: () => {
            let count = 0;
            void run(
                async () => { count = await removeChannelLogs(chat.channelId, true); },
                files => `Deleted ${count} logs from ${chat.name}.${filesNote(files)}`,
                `Could not delete the logs of ${chat.name}.`
            );
        }
    });

    const confirmAll = () => showAlert({
        title: "Clear every message log",
        body: "This deletes every saved deleted message and edit history of every chat, protected ones too, and every saved attachment file. It cannot be undone.",
        confirmText: "Clear everything",
        cancelText: "Cancel",
        onConfirm: () => void run(removeAllLogs, files => `Cleared every message log.${filesNote(files)}`, "Could not clear the message log.")
    });

    const q = query.trim().toLowerCase();
    const shown = (chats ?? []).filter(c => !q || c.name.toLowerCase().includes(q) || c.where.toLowerCase().includes(q));
    const total = (chats ?? []).reduce((n, c) => n + c.deleted + c.edited, 0);

    return (
        <div className={cl("cleanup")}>
            <div className={cl("cleanup-head")}>
                <span>{chats === null ? "Reading the log…" : failed ? "Could not read the log." : `${total} records in ${chats.length} chats`}</span>
                <button className="vc-testcord-ml-btn" disabled={busy} onClick={() => void reload()}>Refresh</button>
                <button className="vc-testcord-ml-btn" style={{ color: "var(--status-danger)" }} disabled={busy || !total} onClick={confirmAll}>Clear everything</button>
            </div>
            {chats !== null && chats.length > 0 && (
                <>
                    <TextInput value={query} onChange={setQuery} placeholder="Search" />
                    <div className={cl("cleanup-list")}>
                        {shown.map(chat => (
                            <div key={chat.channelId} className={cl("cleanup-row")}>
                                <span className={cl("cleanup-markup-name")}>{chat.name}</span>
                                <span className={cl("cleanup-where")}>{chat.where}</span>
                                <span className={cl("cleanup-count")}>{`${chat.deleted} deleted · ${chat.edited} edited`}</span>
                                <button className="vc-testcord-ml-btn" style={{ color: "var(--status-danger)" }} disabled={busy} onClick={() => confirmChat(chat)}>Delete</button>
                            </div>
                        ))}
                    </div>
                </>
            )}
            {chats !== null && chats.length === 0 && !failed && <span className={cl("cleanup-where")}>The log is empty.</span>}
        </div>
    );
}
