/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Collects what a backup holds and hands it to the main process, one file at a time:
 *  - the engine's settings and QuickCSS, through the engine's own exportSettings
 *    (src/api/SettingsSync/offline.ts), minus the credentials unless asked for;
 *  - every key of the engine's DataStore, one file per key (serialize.ts);
 *  - Rivela's message log, only when asked for.
 * Theme files are added by the main process. Nothing is read from localStorage, cookies or
 * Discord's stores: Discord's token never passes through here.
 */

import * as DataStore from "@api/DataStore";
import { exportSettings } from "@api/SettingsSync/offline";

import { DB_NAME as LOG_DB_NAME, getAllLogs } from "../../rivela/registro/db";
import {
    type BackupMeta, CHUNK_BYTES, DATASTORE_DIR, isAttachmentKey, isPrivateKey, type KeyDocument, keyFileBase, LOG_DIR, QUICKCSS_FILE,
    SETTINGS_FILE, type SkippedKey
} from "./format";
import { Native, readOptions } from "./nativeShim";
import { isSecretName, stripSecrets } from "./secrets";
import { binaryBytes, encodeValue, UnsupportedValueError } from "./serialize";
import type { BackupStatus, LastBackup } from "./types";

export type BackupKind = "manual" | "automatic" | "safety";

export type RunResult =
    | { ok: true; last: LastBackup; status: BackupStatus; }
    | { ok: false; error: "busy" | "no-folder" | "session" | "failed"; detail?: string; };

const TEXT_CHUNK = 2_000_000;
const LOG_CHUNK_CHARS = 4_000_000;
const LOG_CHUNK_RECORDS = 2000;

let running: Promise<RunResult> | null = null;
const listeners = new Set<(result: RunResult, kind: BackupKind) => void>();

/** After a restore the running plugins still hold the old data: no automatic backup until the restart. */
let automaticBlocked = false;

export function blockAutomatic() {
    automaticBlocked = true;
}

export function isAutomaticBlocked() {
    return automaticBlocked;
}

export function isBackupRunning() {
    return running !== null;
}

/** Called after every backup to the folder, automatic ones included: the panel uses it to refresh. */
export function onBackupDone(listener: (result: RunResult, kind: BackupKind) => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
}

async function send(id: string, relPath: string, data: string | Uint8Array) {
    const total = data.length;
    let offset = 0;
    do {
        let end = Math.min(total, offset + (typeof data === "string" ? TEXT_CHUNK : CHUNK_BYTES));
        // never cut between the two halves of one character (emoji and the like)
        if (typeof data === "string" && end < total && (data.charCodeAt(end - 1) & 0xfc00) === 0xd800) end++;

        const piece = typeof data === "string" ? data.slice(offset, end) : data.subarray(offset, end);
        const result = await Native.backupWrite(id, relPath, piece, offset > 0);
        if (!result.ok) throw new Error(`Could not write ${relPath} (${result.error}${result.detail ? `: ${result.detail}` : ""})`);
        offset = end;
    } while (offset < total);
}

async function logExists(): Promise<boolean> {
    try {
        // opening Rivela's database would create it: look first
        return (await indexedDB.databases()).some(db => db.name === LOG_DB_NAME);
    } catch {
        return false;
    }
}

async function writeLog(id: string): Promise<number> {
    if (!await logExists()) return 0;
    const records = await getAllLogs();
    const exportedAt = new Date().toISOString();

    let file = 0;
    let parts: string[] = [];
    let chars = 0;
    // the same shape as Rivela's own export (rivela/registro/io.ts), so each file can also be imported there
    const flush = async () => {
        if (!parts.length) return;
        await send(id, `${LOG_DIR}/${file++}.json`, `{"format":"MessageLoggerTestcord","version":1,"exportedAt":${JSON.stringify(exportedAt)},"messages":[${parts.join(",")}]}`);
        parts = [];
        chars = 0;
    };

    for (const record of records) {
        const text = JSON.stringify(record);
        parts.push(text);
        chars += text.length;
        if (chars >= LOG_CHUNK_CHARS || parts.length >= LOG_CHUNK_RECORDS) await flush();
    }
    await flush();
    return records.length;
}

async function collect(id: string, kind: BackupKind, onlyBases?: ReadonlySet<string>): Promise<BackupMeta> {
    const options = readOptions();
    // the copy made before a restore stays on this PC and must be able to bring everything back
    const safety = kind === "safety";
    const includeSecrets = safety || options.includeSecrets;
    const includeLarge = safety || options.includeLargeData;
    const includeLog = !safety && options.includeMessageLog;

    // ---- settings and QuickCSS, as the engine exports them
    const exported = JSON.parse(await exportSettings({ minify: true })) as { settings: Record<string, any>; quickCss: string; };
    let { settings } = exported;
    let secretsOmitted: string[][] = [];
    if (!includeSecrets) ({ settings, omitted: secretsOmitted } = stripSecrets(settings));

    const quickCss = typeof exported.quickCss === "string" ? exported.quickCss : "";
    await send(id, SETTINGS_FILE, JSON.stringify({ settings, quickCss }, null, 4));
    await send(id, QUICKCSS_FILE, quickCss);

    const pluginEntries = Object.values(settings.plugins ?? {}) as { enabled?: boolean; }[];

    // ---- the DataStore, one file per key
    const skipped: SkippedKey[] = [];
    const used = new Set<string>();
    let dataKeys = 0;

    for (const key of await DataStore.keys()) {
        const keyTree = (await encodeValue(key, Infinity)).tree;
        const keyName = typeof key === "string" ? key : JSON.stringify(keyTree);

        if (isAttachmentKey(keyName)) continue;
        if (!safety && !includeLog && isPrivateKey(keyName)) {
            skipped.push({ key: keyName, reason: "private" });
            continue;
        }
        if (!includeSecrets && isSecretName(keyName)) {
            skipped.push({ key: keyName, reason: "secret" });
            continue;
        }

        const base = keyFileBase(keyName, used);
        // before a restore: only the keys that restore is about to overwrite
        if (onlyBases && !onlyBases.has(base)) continue;

        const value = await DataStore.get(key);
        // a key removed while we were going through the list
        if (value === undefined) continue;

        const heavy = binaryBytes(value);
        if (!includeLarge && heavy > options.largeLimitBytes) {
            skipped.push({ key: keyName, reason: "large", bytes: heavy });
            continue;
        }

        try {
            const encoded = await encodeValue(value);
            const doc: KeyDocument = {
                format: 1,
                key: keyTree,
                value: encoded.tree,
                binaries: encoded.binaries.map((_, i) => `${base}.${i}.bin`)
            };
            const json = JSON.stringify(doc, null, 1);
            const bytes = json.length + encoded.binaries.reduce((sum, part) => sum + part.byteLength, 0);
            if (!includeLarge && bytes > options.largeLimitBytes) {
                skipped.push({ key: keyName, reason: "large", bytes });
                continue;
            }

            await send(id, `${DATASTORE_DIR}/${base}.json`, json);
            for (let i = 0; i < encoded.binaries.length; i++)
                await send(id, `${DATASTORE_DIR}/${doc.binaries[i]}`, encoded.binaries[i]);
            dataKeys++;
        } catch (error) {
            if (!(error instanceof UnsupportedValueError)) throw error;
            skipped.push({ key: keyName, reason: "unsupported" });
        }
    }

    const logMessages = includeLog ? await writeLog(id) : 0;

    return {
        counts: {
            pluginsEnabled: pluginEntries.filter(p => p?.enabled === true).length,
            pluginsWithSettings: pluginEntries.length,
            dataKeys,
            logMessages
        },
        includes: { secrets: includeSecrets, largeData: includeLarge, messageLog: includeLog },
        secretsOmitted,
        skipped
    };
}

async function doBackup(kind: BackupKind, onlyBases?: ReadonlySet<string>): Promise<RunResult> {
    const begun = await Native.backupBegin(kind === "safety" ? "safety" : "folder");
    if (!begun.ok) return { ok: false, error: begun.error, detail: begun.detail };

    try {
        const meta = await collect(begun.id, kind, onlyBases);
        const finished = await Native.backupFinish(begun.id, meta, { push: readOptions().push, automatic: kind === "automatic" });
        return finished.ok ? finished : { ok: false, error: finished.error, detail: finished.detail };
    } catch (error) {
        await Native.backupAbort(begun.id).catch(() => { });
        return { ok: false, error: "failed", detail: error instanceof Error ? error.message : String(error) };
    }
}

/**
 * One backup at a time. "safety" writes the copy kept before a restore (under THE CORD's data
 * folder, with only the keys named by `onlyBases`); the other two write to the chosen folder.
 */
export function runBackup(kind: BackupKind, onlyBases?: ReadonlySet<string>): Promise<RunResult> {
    if (running) return Promise.resolve({ ok: false, error: "busy" });

    const job = doBackup(kind, onlyBases).finally(() => { running = null; });
    running = job;
    if (kind !== "safety")
        void job.then(result => listeners.forEach(listener => { try { listener(result, kind); } catch { /* a listener of the panel, not ours to fix */ } }));
    return job;
}
