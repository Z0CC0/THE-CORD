/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The layout of a backup on disk, shared by the renderer and the main process.
// Pure: no engine, Electron or Node imports (the test script loads it on its own).

export const BACKUP_DIR_NAME = "the-cord-backup";
export const FORMAT_NAME = "the-cord-backup";
/** Raised when a backup written by this version could not be read by an older one. */
export const FORMAT_VERSION = 1;

export const MANIFEST_FILE = "manifest.json";
export const SETTINGS_FILE = "settings.json";
export const QUICKCSS_FILE = "quickCss.css";
export const README_FILE = "LEGGIMI.md";
export const DATASTORE_DIR = "datastore";
export const THEMES_DIR_NAME = "themes";
export const LOG_DIR = "rivela-log";

/** Bytes sent to the main process in one call. */
export const CHUNK_BYTES = 8 * 1024 * 1024;

export type SkipReason = "large" | "private" | "secret" | "unsupported";

export interface BackupCounts {
    pluginsEnabled: number;
    pluginsWithSettings: number;
    dataKeys: number;
    themeFiles: number;
    logMessages: number;
}

export interface BackupIncludes {
    secrets: boolean;
    largeData: boolean;
    messageLog: boolean;
}

export interface SkippedKey {
    key: string;
    reason: SkipReason;
    bytes?: number;
}

/** What the renderer knows about a backup it has just collected; the main process adds the rest. */
export interface BackupMeta {
    counts: Omit<BackupCounts, "themeFiles">;
    includes: BackupIncludes;
    /** Option paths left out because they hold credentials, as segments: ["plugins", "Chat", "deeplApiKey"]. */
    secretsOmitted: string[][];
    skipped: SkippedKey[];
}

export interface BackupManifest {
    format: typeof FORMAT_NAME;
    formatVersion: number;
    createdAt: string;
    app: string;
    appVersion: string;
    counts: BackupCounts;
    includes: BackupIncludes;
    secretsOmitted: string[][];
    skipped: SkippedKey[];
    totalBytes: number;
    /** Every data file, with forward slashes, relative to the backup folder. */
    files: Record<string, { sha256: string; bytes: number; }>;
}

/** One DataStore key on disk: datastore/<name>.json, its binary parts beside it. */
export interface KeyDocument {
    format: 1;
    key: unknown;
    value: unknown;
    /** File names (inside datastore/) of the binary parts, by index. */
    binaries: string[];
}

const WRITABLE = /^(?:settings\.json|quickCss\.css|datastore\/[A-Za-z0-9][A-Za-z0-9._-]{0,119}\.(?:json|bin)|rivela-log\/\d{1,6}\.json)$/;

/** The only relative paths the renderer may ask the main process to write. */
export function isWritablePath(path: unknown): path is string {
    return typeof path === "string" && WRITABLE.test(path) && !path.includes("..");
}

/** A theme file name we are willing to copy: a plain .css name, no folders, nothing hidden. */
export function isThemeFileName(name: unknown): name is string {
    return typeof name === "string"
        && name.length <= 150
        && name.toLowerCase().endsWith(".css")
        && !name.startsWith(".")
        && !name.includes("..")
        // oxlint-disable-next-line no-control-regex
        && !/[\\/:*?"<>|\u0000-\u001f]/.test(name);
}

/** Every relative path a manifest may list. */
export function isBackupPath(path: unknown): path is string {
    if (isWritablePath(path)) return true;
    if (typeof path !== "string" || !path.startsWith(`${THEMES_DIR_NAME}/`)) return false;
    return isThemeFileName(path.slice(THEMES_DIR_NAME.length + 1));
}

function fnv1a(text: string): string {
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
}

/**
 * A file name for a DataStore key: readable, safe on every file system (Windows is not case
 * sensitive and reserves names like CON), and different for different keys thanks to the hash.
 */
export function keyFileBase(keyName: string, used: Set<string>): string {
    const readable = keyName.replace(/[^A-Za-z0-9_-]+/g, "_").replace(/^[^A-Za-z0-9]+/, "").slice(0, 60);
    const stem = `${readable || "key"}-${fnv1a(keyName)}`;
    let base = stem;
    for (let n = 2; used.has(base.toLowerCase()); n++) base = `${stem}-${n}`;
    used.add(base.toLowerCase());
    return base;
}

/**
 * DataStore keys that hold other people's messages or activity: Rivela's old message log,
 * its event log, and the engine's notification log. Out unless the user asks for the logs.
 */
const PRIVATE_KEY_PREFIXES = ["rivela-deleted", "rivela-raw:", "rivela-events", "notification-log"];
/** Attachment files Rivela once kept in the DataStore: never in a backup the user sends away. */
const ATTACHMENT_KEY_PREFIXES = ["rivela-file:"];

export function isPrivateKey(keyName: string): boolean {
    return PRIVATE_KEY_PREFIXES.some(prefix => keyName.startsWith(prefix));
}

export function isAttachmentKey(keyName: string): boolean {
    return ATTACHMENT_KEY_PREFIXES.some(prefix => keyName.startsWith(prefix));
}

export function formatBytes(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes < 1024) return `${Math.max(0, Math.round(bytes) || 0)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
}
