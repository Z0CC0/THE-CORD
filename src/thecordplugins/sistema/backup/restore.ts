/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Puts a backup back. The main process has already checked the format version and every
 * fingerprint (backupInspect); here, in order: a copy of what is about to be replaced, the
 * settings and QuickCSS through the engine's own importSettings
 * (src/api/SettingsSync/offline.ts), the DataStore keys, the theme files, Rivela's log.
 *
 * Keys of the DataStore that are not in the backup stay as they are. Credentials the backup
 * does not hold are kept from this PC (secrets.ts).
 */

import * as DataStore from "@api/DataStore";
import { importSettings } from "@api/SettingsSync/offline";

import { importLogRecords } from "../../rivela/registro/db";
import type { LogRecord } from "../../rivela/registro/types";
import { blockAutomatic, runBackup } from "./collect";
import { type BackupManifest, DATASTORE_DIR, type KeyDocument, LOG_DIR, QUICKCSS_FILE, SETTINGS_FILE } from "./format";
import { Native } from "./nativeShim";
import { keepLocalSecrets } from "./secrets";
import { decodeValue } from "./serialize";

export interface RestoreSummary {
    dataKeys: number;
    /** Files of data keys that could not be put back, and why. */
    failed: { file: string; reason: string; }[];
    themeFiles: number;
    logMessages: number;
    /** Credentials that were on this PC and not in the backup, and were kept. */
    secretsKept: number;
}

async function readBytes(id: string, manifest: BackupManifest, relPath: string): Promise<Uint8Array> {
    const info = manifest.files[relPath];
    if (!info) throw new Error(`${relPath} is not part of the backup`);

    const out = new Uint8Array(info.bytes);
    let offset = 0;
    while (offset < info.bytes) {
        const chunk = await Native.backupRead(id, relPath, offset);
        if (!chunk || chunk.byteLength === 0) throw new Error(`${relPath} could not be read`);
        out.set(chunk, offset);
        offset += chunk.byteLength;
    }
    return out;
}

async function readText(id: string, manifest: BackupManifest, relPath: string): Promise<string> {
    return new TextDecoder().decode(await readBytes(id, manifest, relPath));
}

/** The data keys of a backup, by the file names collect.ts gives them: "datastore/<base>.json" -> "<base>". */
export function keyBases(manifest: BackupManifest): Set<string> {
    const bases = new Set<string>();
    for (const relPath of Object.keys(manifest.files)) {
        const m = /^datastore\/(.+)\.json$/.exec(relPath);
        if (m) bases.add(m[1]);
    }
    return bases;
}

function isLogRecord(value: unknown): value is LogRecord {
    if (typeof value !== "object" || value === null) return false;
    const record = value as Record<string, any>;
    return typeof record.message_id === "string" && typeof record.channel_id === "string"
        && typeof record.message === "object" && record.message !== null && typeof record.message.id === "string";
}

/**
 * @param id the session backupInspect opened
 * @throws when the copy of the current state or the settings cannot be written: nothing, or
 *         only that copy, has been touched at that point
 */
export async function applyRestore(id: string, manifest: BackupManifest): Promise<RestoreSummary> {
    const summary: RestoreSummary = { dataKeys: 0, failed: [], themeFiles: 0, logMessages: 0, secretsKept: 0 };

    // ---- first, a copy of what is about to be replaced
    const safety = await runBackup("safety", keyBases(manifest));
    if (!safety.ok) throw new Error(`The copy of the current state could not be saved (${safety.detail ?? safety.error}). Nothing was changed.`);

    // from here on the running plugins hold data older than what is on disk
    blockAutomatic();

    // ---- settings and QuickCSS
    const parsed = JSON.parse(await readText(id, manifest, SETTINGS_FILE)) as { settings?: unknown; quickCss?: unknown; };
    if (typeof parsed.settings !== "object" || parsed.settings === null) throw new Error("The settings file of the backup is not valid.");
    const quickCss = manifest.files[QUICKCSS_FILE]
        ? await readText(id, manifest, QUICKCSS_FILE)
        : typeof parsed.quickCss === "string" ? parsed.quickCss : "";

    summary.secretsKept = keepLocalSecrets(parsed.settings, VencordNative.settings.get(), manifest.secretsOmitted);
    await importSettings(JSON.stringify({ settings: parsed.settings, quickCss }));

    // ---- the DataStore, one key per file
    for (const relPath of Object.keys(manifest.files)) {
        if (!/^datastore\/.+\.json$/.test(relPath)) continue;
        try {
            const doc = JSON.parse(await readText(id, manifest, relPath)) as KeyDocument;
            if (doc?.format !== 1 || !Array.isArray(doc.binaries)) throw new Error("unknown layout");

            const binaries: Uint8Array[] = [];
            for (const name of doc.binaries) {
                if (typeof name !== "string") throw new Error("unknown layout");
                binaries.push(await readBytes(id, manifest, `${DATASTORE_DIR}/${name}`));
            }

            const key = decodeValue(doc.key, []) as IDBValidKey;
            await DataStore.set(key, decodeValue(doc.value, binaries));
            summary.dataKeys++;
        } catch (error) {
            summary.failed.push({ file: relPath, reason: error instanceof Error ? error.message : String(error) });
        }
    }

    // ---- theme files (copied by the main process)
    summary.themeFiles = await Native.backupRestoreThemes(id);

    // ---- Rivela's message log, when the backup has it: added to the log, nothing is deleted
    for (const relPath of Object.keys(manifest.files)) {
        if (!relPath.startsWith(`${LOG_DIR}/`)) continue;
        try {
            const doc = JSON.parse(await readText(id, manifest, relPath)) as { messages?: unknown; };
            const records = Array.isArray(doc.messages) ? doc.messages.filter(isLogRecord) : [];
            await importLogRecords(records);
            summary.logMessages += records.length;
        } catch (error) {
            summary.failed.push({ file: relPath, reason: error instanceof Error ? error.message : String(error) });
        }
    }

    return summary;
}
