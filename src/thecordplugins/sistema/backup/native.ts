/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Main-process functions of the backup, re-exported by ../native.ts.
 * Export functions only: every export becomes an IPC handler (src/main/ipcPlugins.ts).
 *
 * Everything that arrives from the renderer is untrusted:
 *  - it never supplies a path on disk. The folder is picked in a dialog opened here and
 *    remembered in DATA_DIR/sistema/backup-state.json; the renderer only names files inside
 *    the backup, and those names must match a fixed pattern (format.ts);
 *  - the repository address is checked by remote.ts before it is stored or used;
 *  - git is run by git.ts with execFile and an argument array.
 */

import { createHash, type Hash, randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { appendFile, copyFile, mkdir, open, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

import { DATA_DIR, THEMES_DIR } from "@main/utils/constants";
import { BrowserWindow, dialog, type IpcMainInvokeEvent, type OpenDialogOptions, shell } from "electron";

import {
    BACKUP_DIR_NAME, type BackupManifest, type BackupMeta, CHUNK_BYTES, DATASTORE_DIR, FORMAT_NAME, FORMAT_VERSION,
    isBackupPath, isThemeFileName, isWritablePath, LOG_DIR, MANIFEST_FILE, README_FILE, type SkippedKey, type SkipReason, THEMES_DIR_NAME
} from "./format";
import { cloneRepo, hasGit, isRepo, originOf, pullRepo, syncRepo } from "./git";
import { checkRemote, repoFolderName } from "./remote";
import type {
    BackupStatus, BeginResult, CloneResult, FinishResult, FolderResult, GitOutcome, InspectResult, LastBackup, PullResult,
    RemoteResult, WriteResult
} from "./types";

const SISTEMA_DIR = path.join(DATA_DIR, "sistema");
const STATE_FILE = path.join(SISTEMA_DIR, "backup-state.json");
const SAFETY_DIR = path.join(SISTEMA_DIR, "safety");
const SAFETY_KEPT = 3;
const SAFETY_NAME = /^(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})$/;

const MAX_WRITE_BYTES = 64 * 1024 * 1024;
const MAX_FILES = 50_000;
const MAX_THEME_BYTES = 5 * 1024 * 1024;
const MAX_MANIFEST_BYTES = 32 * 1024 * 1024;

const NO_GIT: GitOutcome = { used: false, committed: false, pushed: "no", problem: null };

// ---- what this PC remembers: the folder, the address, how the last backup went

interface State {
    folder: string | null;
    remote: string | null;
    last: LastBackup | null;
    dirtySince: number | null;
}

let state: State | undefined;
/** One long job (finish, pull, clone) at a time. */
let busy = false;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function loadState(): Promise<State> {
    if (state) return state;
    const loaded: State = { folder: null, remote: null, last: null, dirtySince: null };
    try {
        const raw: unknown = JSON.parse(await readFile(STATE_FILE, "utf-8"));
        if (isRecord(raw)) {
            if (typeof raw.folder === "string" && path.isAbsolute(raw.folder)) loaded.folder = path.resolve(raw.folder);
            // the file can be edited by hand: the address is checked again, like one typed in the panel
            const remote = checkRemote(raw.remote);
            if (remote.ok) loaded.remote = remote.url;
            if (isRecord(raw.last) && typeof raw.last.at === "number") loaded.last = raw.last as unknown as LastBackup;
            if (typeof raw.dirtySince === "number") loaded.dirtySince = raw.dirtySince;
        }
    } catch { /* no file yet, or unreadable: start empty */ }
    return state = loaded;
}

async function saveState() {
    if (!state) return;
    await mkdir(SISTEMA_DIR, { recursive: true });
    const temp = `${STATE_FILE}.tmp`;
    await writeFile(temp, JSON.stringify(state, null, 4), "utf-8");
    await rename(temp, STATE_FILE);
}

async function isDirectory(dir: string): Promise<boolean> {
    return stat(dir).then(info => info.isDirectory(), () => false);
}

async function exists(file: string): Promise<boolean> {
    return stat(file).then(() => true, () => false);
}

function isInside(child: string, parent: string): boolean {
    const relative = path.relative(parent, child);
    return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

/** A relative path of the backup (forward slashes, already checked against the pattern) under `dir`. */
function inDir(dir: string, relPath: string): string {
    return path.join(dir, ...relPath.split("/"));
}

async function safetyDirs(): Promise<string[]> {
    const names = await readdir(SAFETY_DIR).catch(() => [] as string[]);
    const found: string[] = [];
    for (const name of names.filter(n => SAFETY_NAME.test(n)).sort())
        if (await exists(path.join(SAFETY_DIR, name, MANIFEST_FILE))) found.push(name);
    return found;
}

function safetyTime(name: string): number | null {
    const m = SAFETY_NAME.exec(name);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime() : null;
}

async function status(): Promise<BackupStatus> {
    const s = await loadState();
    const folderOk = !!s.folder && await isDirectory(s.folder);
    const repo = folderOk && await isRepo(s.folder!);
    const copies = await safetyDirs();
    return {
        folder: s.folder,
        remote: s.remote,
        isRepo: repo,
        origin: repo ? await originOf(s.folder!) : null,
        gitFound: await hasGit(),
        hasBackup: folderOk && await exists(path.join(s.folder!, BACKUP_DIR_NAME, MANIFEST_FILE)),
        last: s.last,
        dirtySince: s.dirtySince,
        safetyAt: copies.length ? safetyTime(copies[copies.length - 1]) : null
    };
}

function windowOf(event: IpcMainInvokeEvent): BrowserWindow | null {
    try {
        return BrowserWindow.fromWebContents(event.sender);
    } catch {
        return null;
    }
}

async function pickFolder(event: IpcMainInvokeEvent, title: string): Promise<string | null> {
    const options: OpenDialogOptions = { title, properties: ["openDirectory", "createDirectory", "promptToCreate"] };
    const parent = windowOf(event);
    const result = parent ? await dialog.showOpenDialog(parent, options) : await dialog.showOpenDialog(options);
    return result.canceled || !result.filePaths[0] ? null : path.resolve(result.filePaths[0]);
}

export async function backupGetStatus(_event: IpcMainInvokeEvent): Promise<BackupStatus> {
    return status();
}

export async function backupChooseFolder(event: IpcMainInvokeEvent): Promise<FolderResult> {
    try {
        let folder = await pickFolder(event, "Choose the folder for the backup");
        if (!folder) return { ok: false, error: "cancelled" };

        // the user pointed at the backup itself: the folder we remember is the one that holds it
        if (path.basename(folder) === BACKUP_DIR_NAME && await exists(path.join(folder, MANIFEST_FILE)))
            folder = path.dirname(folder);
        // a backup kept where a reinstall wipes it would be lost together with what it protects
        if (isInside(folder, DATA_DIR)) return { ok: false, error: "inside-data" };

        const s = await loadState();
        s.folder = folder;
        await saveState();
        return { ok: true, status: await status() };
    } catch (error) {
        return { ok: false, error: "failed", detail: String(error) };
    }
}

export async function backupForgetFolder(_event: IpcMainInvokeEvent): Promise<BackupStatus> {
    const s = await loadState();
    s.folder = null;
    s.dirtySince = null;
    await saveState();
    return status();
}

export async function backupSetRemote(_event: IpcMainInvokeEvent, address: unknown): Promise<RemoteResult> {
    const s = await loadState();
    if (address === "") {
        s.remote = null;
    } else {
        const checked = checkRemote(address);
        if (!checked.ok) return { ok: false, problem: checked.problem };
        s.remote = checked.url;
    }
    await saveState();
    return { ok: true, status: await status() };
}

export async function backupOpenFolder(_event: IpcMainInvokeEvent): Promise<void> {
    const { folder } = await loadState();
    if (folder && await isDirectory(folder)) await shell.openPath(folder);
}

/** The settings changed and that change is not in a backup yet: remembered across restarts. */
export async function backupMarkDirty(_event: IpcMainInvokeEvent): Promise<void> {
    const s = await loadState();
    if (s.dirtySince !== null || !s.folder) return;
    s.dirtySince = Date.now();
    await saveState();
}

// ---- writing a backup: begin, write the files one piece at a time, finish

interface WriteSession {
    id: string;
    target: "folder" | "safety";
    /** Where the pieces are written first. */
    staging: string;
    files: Map<string, { hash: Hash; bytes: number; }>;
}

let writing: WriteSession | null = null;

async function dropWriting() {
    const session = writing;
    writing = null;
    if (session) await rm(session.staging, { recursive: true, force: true }).catch(() => { });
}

function stamp(date: Date): string {
    const p = (n: number) => String(n).padStart(2, "0");
    return `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}-${p(date.getHours())}${p(date.getMinutes())}${p(date.getSeconds())}`;
}

export async function backupBegin(_event: IpcMainInvokeEvent, target: unknown): Promise<BeginResult> {
    if (target !== "folder" && target !== "safety") return { ok: false, error: "failed", detail: "Unknown target." };
    if (busy) return { ok: false, error: "busy" };

    try {
        // a session left open by a renderer that was reloaded half way
        await dropWriting();

        let staging: string;
        if (target === "folder") {
            const { folder } = await loadState();
            if (!folder || !await isDirectory(folder)) return { ok: false, error: "no-folder" };
            staging = path.join(folder, `${BACKUP_DIR_NAME}.new`);
        } else {
            staging = path.join(SAFETY_DIR, stamp(new Date()));
        }

        await rm(staging, { recursive: true, force: true });
        await mkdir(staging, { recursive: true });
        writing = { id: randomUUID(), target, staging, files: new Map() };
        return { ok: true, id: writing.id };
    } catch (error) {
        return { ok: false, error: "failed", detail: String(error) };
    }
}

export async function backupWrite(_event: IpcMainInvokeEvent, id: unknown, relPath: unknown, data: unknown, append: unknown): Promise<WriteResult> {
    const session = writing;
    if (!session || id !== session.id) return { ok: false, error: "session" };
    if (!isWritablePath(relPath)) return { ok: false, error: "path" };

    let bytes: Buffer;
    if (typeof data === "string") bytes = Buffer.from(data, "utf-8");
    else if (data instanceof Uint8Array) bytes = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    else return { ok: false, error: "data" };
    if (bytes.byteLength > MAX_WRITE_BYTES) return { ok: false, error: "data" };

    try {
        const file = inDir(session.staging, relPath);
        let entry = session.files.get(relPath);
        if (append === true) {
            if (!entry) return { ok: false, error: "path" };
            await appendFile(file, bytes);
        } else {
            // each file is written once: a second "first piece" would mean two keys ended up with one name
            if (entry || session.files.size >= MAX_FILES) return { ok: false, error: "path" };
            await mkdir(path.dirname(file), { recursive: true });
            await writeFile(file, bytes, { flag: "wx" });
            entry = { hash: createHash("sha256"), bytes: 0 };
            session.files.set(relPath, entry);
        }
        entry.hash.update(bytes);
        entry.bytes += bytes.byteLength;
        return { ok: true };
    } catch (error) {
        return { ok: false, error: "failed", detail: String(error) };
    }
}

export async function backupAbort(_event: IpcMainInvokeEvent, id: unknown): Promise<void> {
    if (writing && id === writing.id) await dropWriting();
}

const SKIP_REASONS: SkipReason[] = ["large", "private", "secret", "unsupported"];

function count(value: unknown): number {
    return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

/** The renderer's description of what it collected, reduced to what a manifest may hold. */
function cleanMeta(meta: unknown): BackupMeta {
    const m = isRecord(meta) ? meta : {};
    const counts = isRecord(m.counts) ? m.counts : {};
    const includes = isRecord(m.includes) ? m.includes : {};

    const secretsOmitted: string[][] = [];
    for (const item of Array.isArray(m.secretsOmitted) ? m.secretsOmitted.slice(0, 500) : [])
        if (Array.isArray(item) && item.length <= 8 && item.every(seg => typeof seg === "string" && seg.length <= 200))
            secretsOmitted.push(item as string[]);

    const skipped: SkippedKey[] = [];
    for (const item of Array.isArray(m.skipped) ? m.skipped.slice(0, 5000) : []) {
        if (!isRecord(item) || typeof item.key !== "string") continue;
        const reason = SKIP_REASONS.find(r => r === item.reason);
        if (!reason) continue;
        skipped.push({ key: item.key.slice(0, 200), reason, ...(typeof item.bytes === "number" ? { bytes: count(item.bytes) } : {}) });
    }

    return {
        counts: {
            pluginsEnabled: count(counts.pluginsEnabled),
            pluginsWithSettings: count(counts.pluginsWithSettings),
            dataKeys: count(counts.dataKeys),
            logMessages: count(counts.logMessages)
        },
        includes: {
            secrets: includes.secrets === true,
            largeData: includes.largeData === true,
            messageLog: includes.messageLog === true
        },
        secretsOmitted,
        skipped
    };
}

/** The theme files of the themes folder join the backup here: the renderer has no part in it. */
async function addThemes(session: WriteSession): Promise<number> {
    const names = await readdir(THEMES_DIR).catch(() => [] as string[]);
    let copied = 0;
    for (const name of names) {
        if (!isThemeFileName(name)) continue;
        const source = path.join(THEMES_DIR, name);
        const info = await stat(source).catch(() => null);
        if (!info?.isFile() || info.size > MAX_THEME_BYTES) continue;

        const bytes = await readFile(source);
        const relPath = `${THEMES_DIR_NAME}/${name}`;
        const target = inDir(session.staging, relPath);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, bytes);
        session.files.set(relPath, { hash: createHash("sha256").update(bytes), bytes: bytes.byteLength });
        copied++;
    }
    return copied;
}

function parseManifest(raw: unknown): BackupManifest | null {
    if (!isRecord(raw) || raw.format !== FORMAT_NAME) return null;
    if (typeof raw.formatVersion !== "number" || !Number.isInteger(raw.formatVersion) || raw.formatVersion < 1) return null;
    if (!isRecord(raw.files)) return null;

    const files: BackupManifest["files"] = {};
    for (const [relPath, info] of Object.entries(raw.files)) {
        if (!isBackupPath(relPath) || !isRecord(info)) return null;
        if (typeof info.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(info.sha256) || typeof info.bytes !== "number") return null;
        files[relPath] = { sha256: info.sha256, bytes: info.bytes };
    }

    const meta = cleanMeta(raw);
    return {
        format: FORMAT_NAME,
        formatVersion: raw.formatVersion,
        createdAt: typeof raw.createdAt === "string" ? raw.createdAt.slice(0, 40) : "",
        app: typeof raw.app === "string" ? raw.app.slice(0, 40) : "",
        appVersion: typeof raw.appVersion === "string" ? raw.appVersion.slice(0, 40) : "",
        counts: { ...meta.counts, themeFiles: count(isRecord(raw.counts) ? raw.counts.themeFiles : 0) },
        includes: meta.includes,
        secretsOmitted: meta.secretsOmitted,
        skipped: meta.skipped,
        totalBytes: count(raw.totalBytes),
        files
    };
}

async function readManifest(dir: string): Promise<{ manifest: BackupManifest | null; raw: unknown; }> {
    try {
        const file = path.join(dir, MANIFEST_FILE);
        if ((await stat(file)).size > MAX_MANIFEST_BYTES) return { manifest: null, raw: null };
        const raw: unknown = JSON.parse(await readFile(file, "utf-8"));
        return { manifest: parseManifest(raw), raw };
    } catch {
        return { manifest: null, raw: null };
    }
}

function sameContent(a: BackupManifest, b: BackupManifest): boolean {
    const names = Object.keys(a.files);
    return a.formatVersion === b.formatVersion
        && JSON.stringify(a.includes) === JSON.stringify(b.includes)
        && names.length === Object.keys(b.files).length
        && names.every(name => b.files[name]?.sha256 === a.files[name].sha256);
}

/** The backup files already in `dir`, by the same names a manifest uses. */
async function listBackupFiles(dir: string): Promise<string[]> {
    const found: string[] = [];
    for (const name of await readdir(dir).catch(() => [] as string[]))
        if (isBackupPath(name)) found.push(name);
    for (const sub of [DATASTORE_DIR, THEMES_DIR_NAME, LOG_DIR])
        for (const name of await readdir(path.join(dir, sub)).catch(() => [] as string[]))
            if (isBackupPath(`${sub}/${name}`)) found.push(`${sub}/${name}`);
    return found;
}

const README_TEXT = `# Backup di THE CORD

Questa cartella contiene un backup di THE CORD: quali plugin sono accesi, tutte le opzioni,
il QuickCSS, i file dei temi e i dati dei plugin (cartelle GIF e simili).

Non modificare i file a mano: al ripristino ogni file viene confrontato con l'impronta scritta
in \`manifest.json\`, e un file cambiato fa rifiutare il backup.

## Come ripristinare

1. Installa THE CORD e apri Discord.
2. Impostazioni > Plugin > Sistema.
3. Se il backup sta in un repository git: premi "Ripristina da un indirizzo git" (in inglese
   "Restore from a git address"), scrivi l'indirizzo del repository e scegli una cartella vuota.
   Se sta gia' in una cartella del PC: premi "Scegli cartella" ("Choose folder") e scegli la
   cartella che contiene \`the-cord-backup\`.
4. Premi "Ripristina dalla cartella" ("Restore from the folder"), oppure "Scarica l'ultima
   versione e ripristina" ("Pull and restore") per prendere prima l'ultima versione dal
   repository; leggi cosa verra' sostituito e conferma.
5. Riavvia Discord quando te lo chiede.

Prima di ripristinare, THE CORD salva una copia dello stato attuale nella sua cartella dati
(\`sistema/safety\`), cosi' il ripristino si puo' annullare.

Le chiavi e le password di altri servizi (per esempio la chiave DeepL) non sono nel backup, a
meno che tu non l'abbia chiesto nelle opzioni: al ripristino restano quelle gia' sul PC.
Il token di Discord non viene mai letto ne' scritto.

---

# THE CORD backup

This folder holds a backup of THE CORD: which plugins are on, every option, your QuickCSS,
your theme files and the plugins' data (GIF folders and the like).

Do not edit the files by hand: at restore every file is compared with the fingerprint written
in \`manifest.json\`, and a changed file makes the backup be refused.

## How to restore

1. Install THE CORD and open Discord.
2. Settings > Plugins > Sistema.
3. If the backup is in a git repository: press "Restore from a git address", type the address
   of the repository and choose an empty folder. If it is already in a folder on the PC: press
   "Choose folder" and choose the folder that contains \`the-cord-backup\`.
4. Press "Restore from the folder" (or "Pull and restore" to get the latest version from the
   repository first), read what will be replaced and confirm.
5. Restart Discord when asked.

Before restoring, THE CORD saves a copy of the current state in its data folder
(\`sistema/safety\`), so the restore can be undone.

Keys and passwords of other services (for example the DeepL key) are not in the backup unless
you asked for it in the options: at restore the ones already on the PC are kept.
Discord's token is never read or written.
`;

async function writeManifest(dir: string, manifest: BackupManifest) {
    const temp = path.join(dir, `${MANIFEST_FILE}.tmp`);
    await writeFile(temp, JSON.stringify(manifest, null, 2), "utf-8");
    await rename(temp, path.join(dir, MANIFEST_FILE));
}

/**
 * Move the new files into the backup folder and remove the ones that are no longer part of it.
 * File by file instead of swapping the folder: on Windows a folder cannot be renamed while any
 * program has a file of it open. The manifest goes last, so a run cut short leaves a backup
 * whose fingerprints do not match and that is refused at restore, never one half applied.
 */
async function publish(session: WriteSession, finalDir: string, manifest: BackupManifest, old: BackupManifest | null) {
    await mkdir(finalDir, { recursive: true });

    for (const [relPath, info] of Object.entries(manifest.files)) {
        const target = inDir(finalDir, relPath);
        const same = old?.files[relPath]?.sha256 === info.sha256
            && await stat(target).then(s => s.size === info.bytes, () => false);
        if (same) continue;
        await mkdir(path.dirname(target), { recursive: true });
        await rm(target, { force: true });
        await rename(inDir(session.staging, relPath), target);
    }

    for (const relPath of await listBackupFiles(finalDir))
        if (!manifest.files[relPath]) await rm(inDir(finalDir, relPath), { force: true });

    // git on Windows rewrites line endings of text files unless told not to, and the fingerprints would no longer match
    await writeFile(path.join(finalDir, ".gitattributes"), "* -text\n", "utf-8");
    await writeFile(path.join(finalDir, README_FILE), README_TEXT, "utf-8");
    await writeManifest(finalDir, manifest);
}

async function pruneSafety() {
    const names = await safetyDirs();
    for (const name of names.slice(0, Math.max(0, names.length - SAFETY_KEPT)))
        await rm(path.join(SAFETY_DIR, name), { recursive: true, force: true }).catch(() => { });
}

function commitMessage(date: Date): string {
    const p = (n: number) => String(n).padStart(2, "0");
    return `THE CORD backup ${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())} ${p(date.getHours())}:${p(date.getMinutes())}`;
}

export async function backupFinish(_event: IpcMainInvokeEvent, id: unknown, meta: unknown, options: unknown): Promise<FinishResult> {
    const session = writing;
    if (!session || id !== session.id) return { ok: false, error: "session" };
    if (busy) return { ok: false, error: "busy" };
    busy = true;

    const s = await loadState();
    const opts = isRecord(options) ? options : {};
    const automatic = opts.automatic === true;
    const now = new Date();

    try {
        const clean = cleanMeta(meta);
        const themeFiles = await addThemes(session);

        const files: BackupManifest["files"] = {};
        let totalBytes = 0;
        for (const [relPath, entry] of [...session.files].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)) {
            files[relPath] = { sha256: entry.hash.digest("hex"), bytes: entry.bytes };
            totalBytes += entry.bytes;
        }

        let manifest: BackupManifest = {
            format: FORMAT_NAME,
            formatVersion: FORMAT_VERSION,
            createdAt: now.toISOString(),
            app: "THE CORD",
            appVersion: typeof VERSION === "string" ? VERSION : "",
            counts: { ...clean.counts, themeFiles },
            includes: clean.includes,
            secretsOmitted: clean.secretsOmitted,
            skipped: clean.skipped,
            totalBytes,
            files
        };

        if (session.target === "safety") {
            await writeManifest(session.staging, manifest);
            writing = null;
            await pruneSafety();
            const last: LastBackup = {
                at: now.getTime(), ok: true, unchanged: false, automatic, bytes: totalBytes,
                files: Object.keys(files).length, dataKeys: clean.counts.dataKeys, skipped: clean.skipped.length, git: NO_GIT
            };
            // the copy made before a restore is not "the last backup" the panel talks about
            return { ok: true, last, status: await status() };
        }

        const folder = s.folder!;
        const finalDir = path.join(folder, BACKUP_DIR_NAME);
        const { manifest: old } = await readManifest(finalDir);
        const unchanged = !!old && sameContent(old, manifest);
        if (unchanged) manifest = old;
        else await publish(session, finalDir, manifest, old);
        await dropWriting();

        const previous = s.last?.git;
        const git = await syncRepo(folder, {
            remote: s.remote,
            push: opts.push === true,
            message: commitMessage(now),
            interactive: !automatic,
            // nothing new and the last send went through: no need to reach the server again
            skipPushIfNoCommit: !!previous && previous.problem === null && (previous.pushed === "yes" || previous.pushed === "nothing")
        });

        s.last = {
            at: now.getTime(), ok: true, unchanged, automatic, bytes: manifest.totalBytes,
            files: Object.keys(manifest.files).length, dataKeys: manifest.counts.dataKeys, skipped: manifest.skipped.length, git
        };
        s.dirtySince = null;
        await saveState();
        return { ok: true, last: s.last, status: await status() };
    } catch (error) {
        await dropWriting();
        const detail = error instanceof Error ? error.message : String(error);
        if (session.target === "folder") {
            s.last = { at: now.getTime(), ok: false, unchanged: false, automatic, bytes: 0, files: 0, dataKeys: 0, skipped: 0, error: detail, git: NO_GIT };
            await saveState().catch(() => { });
        }
        return { ok: false, error: "failed", detail };
    } finally {
        busy = false;
    }
}

// ---- reading a backup back: inspect (and check every fingerprint), then read file by file

interface ReadSession {
    id: string;
    dir: string;
    manifest: BackupManifest;
}

let reading: ReadSession | null = null;

function hashFile(file: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const hash = createHash("sha256");
        createReadStream(file)
            .on("data", chunk => hash.update(chunk))
            .on("error", reject)
            .on("end", () => resolve(hash.digest("hex")));
    });
}

export async function backupInspect(_event: IpcMainInvokeEvent, source: unknown): Promise<InspectResult> {
    reading = null;

    let dir: string;
    if (source === "safety") {
        const copies = await safetyDirs();
        if (!copies.length) return { ok: false, problem: "none" };
        dir = path.join(SAFETY_DIR, copies[copies.length - 1]);
    } else {
        const { folder } = await loadState();
        if (!folder || !await isDirectory(folder)) return { ok: false, problem: "no-folder" };
        dir = path.join(folder, BACKUP_DIR_NAME);
    }

    if (!await exists(path.join(dir, MANIFEST_FILE))) return { ok: false, problem: "none" };
    const { manifest, raw } = await readManifest(dir);
    // a backup from a newer THE CORD may hold things this one would restore wrongly: all of it or none of it
    if (isRecord(raw) && raw.format === FORMAT_NAME && typeof raw.formatVersion === "number" && raw.formatVersion > FORMAT_VERSION)
        return { ok: false, problem: "newer", formatVersion: raw.formatVersion };
    if (!manifest) return { ok: false, problem: "unreadable" };

    const bad: string[] = [];
    for (const [relPath, info] of Object.entries(manifest.files)) {
        const file = inDir(dir, relPath);
        const size = await stat(file).then(s => s.isFile() ? s.size : -1, () => -1);
        if (size !== info.bytes || await hashFile(file).catch(() => "") !== info.sha256) bad.push(relPath);
    }
    if (bad.length) return { ok: false, problem: "damaged", files: bad.slice(0, 10), count: bad.length };

    reading = { id: randomUUID(), dir, manifest };
    return { ok: true, id: reading.id, manifest };
}

/** Up to CHUNK_BYTES of a file of the inspected backup, from `offset`. Empty when past the end. */
export async function backupRead(_event: IpcMainInvokeEvent, id: unknown, relPath: unknown, offset: unknown): Promise<Uint8Array | null> {
    const session = reading;
    if (!session || id !== session.id || typeof relPath !== "string") return null;
    // only what the manifest lists, and the manifest only lists names of the fixed pattern
    const info = Object.prototype.hasOwnProperty.call(session.manifest.files, relPath) ? session.manifest.files[relPath] : null;
    if (!info || !isBackupPath(relPath)) return null;

    const start = count(offset);
    const length = Math.min(CHUNK_BYTES, Math.max(0, info.bytes - start));
    if (length === 0) return new Uint8Array(0);

    const handle = await open(inDir(session.dir, relPath), "r");
    try {
        const buffer = Buffer.alloc(length);
        const { bytesRead } = await handle.read(buffer, 0, length, start);
        return buffer.subarray(0, bytesRead);
    } finally {
        await handle.close();
    }
}

/** Copy the theme files of the inspected backup into the themes folder. Returns how many. */
export async function backupRestoreThemes(_event: IpcMainInvokeEvent, id: unknown): Promise<number> {
    const session = reading;
    if (!session || id !== session.id) return 0;

    let copied = 0;
    for (const relPath of Object.keys(session.manifest.files)) {
        if (!relPath.startsWith(`${THEMES_DIR_NAME}/`)) continue;
        const name = relPath.slice(THEMES_DIR_NAME.length + 1);
        if (!isThemeFileName(name) || path.basename(name) !== name) continue;
        await mkdir(THEMES_DIR, { recursive: true });
        await copyFile(inDir(session.dir, relPath), path.join(THEMES_DIR, name));
        copied++;
    }
    return copied;
}

// ---- git, for the restore side

export async function backupPull(_event: IpcMainInvokeEvent): Promise<PullResult> {
    const { folder } = await loadState();
    if (!folder || !await isDirectory(folder)) return { ok: false, error: "no-folder" };
    if (busy) return { ok: false, error: "busy" };
    busy = true;
    try {
        // always started by a click, so git may show its own sign-in window
        const git = await pullRepo(folder, true);
        return { ok: git.problem === null, git };
    } finally {
        busy = false;
    }
}

/** A fresh install: download the repository into a folder picked here, and make it the backup folder. */
export async function backupClone(event: IpcMainInvokeEvent, address: unknown): Promise<CloneResult> {
    const checked = checkRemote(address);
    if (!checked.ok) return { ok: false, problem: checked.problem };
    if (busy) return { ok: false, error: "busy" };
    busy = true;

    try {
        if (!await hasGit()) return { ok: false, git: { used: true, committed: false, pushed: "no", problem: "missing", step: "clone" } };

        const picked = await pickFolder(event, "Choose where to download the backup");
        if (!picked) return { ok: false, error: "cancelled" };

        // git only downloads into an empty folder: a folder with things in it gets a subfolder
        let target = picked;
        if ((await readdir(picked).catch(() => [] as string[])).length) {
            target = path.join(picked, repoFolderName(checked.url));
            if ((await readdir(target).catch(() => [] as string[])).length)
                return { ok: false, error: "not-empty", detail: target };
        }
        if (isInside(target, DATA_DIR)) return { ok: false, error: "failed", detail: "inside-data" };

        const git = await cloneRepo(checked.url, target, true);
        if (git.problem !== null) return { ok: false, git };

        const s = await loadState();
        s.folder = target;
        s.remote = checked.url;
        await saveState();
        return { ok: true, status: await status() };
    } catch (error) {
        return { ok: false, error: "failed", detail: String(error) };
    } finally {
        busy = false;
    }
}
