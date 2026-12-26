/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Discord updates only after you confirm: the main-process half, re-exported by ../native.ts.
 * Export functions only: every export becomes an IPC handler (src/main/ipcPlugins.ts).
 *
 * What is held: Discord's desktop host and its native modules, which the host's Rust updater
 * (updater.node, next to Discord.exe) installs when Discord's own code sends it "UpdateToLatest":
 * once on the splash screen and then about once an hour. While the hold is on, that one request is
 * answered here with the same "Ok" the updater gives when there is nothing to do. Nothing of
 * Discord's is written or changed on disk; without this code Discord updates as it always did.
 *
 * Everything else the updater is asked (which versions are installed, installing a module the app
 * needs, cleaning up) goes through untouched. See README.md for the lines of Discord's code this
 * was read from, and for the web interface, which is not held.
 */

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import Module from "node:module";
import path from "node:path";

import { RendererSettings } from "@main/settings";
import { DATA_DIR, IS_VANILLA } from "@main/utils/constants";
import type { IpcMainInvokeEvent } from "electron";

const DAY = 24 * 60 * 60 * 1000;
const DEFAULT_MAX_DAYS = 14;
const MAX_DAYS_LIMIT = 30;
/** How long "Update now" keeps the hold lifted: long enough for the restart and the splash screen's update. */
const RELEASE_WINDOW = 30 * 60 * 1000;
const AUTO_CHECK_EVERY = 10 * 60 * 1000;
const MANUAL_CHECK_EVERY = 30 * 1000;
/** Request id of our own question to the updater: far from the small counter Discord's code uses. */
const PROBE_ID = 0x7fffffff;

const MANIFEST_URL = "https://updates.discord.com/distributions/app/manifests/latest";
const WEB_APP_URL = "https://discord.com/app";

const STATE_DIR = path.join(DATA_DIR, "sistema");
const STATE_FILE = path.join(STATE_DIR, "aggiornamenti.json");

/** Only what was read and checked: Discord stable for Windows on x64. */
const SUPPORTED = IS_DISCORD_DESKTOP && process.platform === "win32" && process.arch === "x64";

export type HoldReason =
    /** not Windows x64 */
    | "unsupported"
    /** the option is off */
    | "off"
    /** the option was turned on after Discord started: nothing is hooked until the next start */
    | "restart"
    /** hooked, but Discord never loaded its updater through the hook */
    | "not-loaded"
    /** "Update now" was clicked */
    | "released"
    /** held for the maximum number of days */
    | "expired"
    /** the install is not whole (an update is half done, or a newer host is already on disk) */
    | "unsafe"
    | "holding";

export interface HoldPending {
    /** The newer host version, or null when only modules are newer. */
    host: string | null;
    modules: string[];
    since: number;
}

export interface HoldStatus {
    reason: HoldReason;
    /** Host version running now, e.g. "1.0.9269". */
    host: string | null;
    pending: HoldPending | null;
    /** When the hold ends by itself. */
    expiresAt: number | null;
    lastCheck: number | null;
    lastCheckError: string | null;
    snoozedUntil: number | null;
    /** Update requests answered here since Discord started. */
    held: number;
    /** Build id of the web interface Discord's servers hand out now; asked only on "Check now". */
    webLive: string | null;
}

interface HostInfo {
    version: string;
    triple: Triple;
    channel: string;
    dir: string;
}

interface State {
    /** The host version these dates belong to: a different host starts from scratch. */
    host: string;
    lastCheck?: number;
    /** First check that failed since the last one that worked. */
    failingSince?: number;
    pending?: HoldPending | null;
    releaseUntil?: number;
    snoozeUntil?: number;
}

type Triple = [number, number, number];

/** The part of the native updater object this file touches (Discord's wrapper: bootstrap bundle, class Updater). */
interface NativeUpdater {
    command(payload: string): unknown;
    command_blocking(payload: string): string;
}

const session = {
    hooked: false,
    wrapped: false,
    held: 0,
    /** Result of the last look at the install, taken when an update request came in; null before the first. */
    whole: null as boolean | null,
    lastCheckError: null as string | null,
    lastAutoCheck: 0,
    lastManualCheck: 0,
    webLive: null as string | null,
    checking: null as Promise<void> | null
};

let state: State | null = null;
let hostInfo: HostInfo | null | undefined;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseTriple(value: unknown): Triple | null {
    if (!Array.isArray(value) || value.length !== 3) return null;
    if (!value.every(n => Number.isInteger(n) && n >= 0)) return null;
    return value as Triple;
}

function compareTriples(a: Triple, b: Triple) {
    for (let i = 0; i < 3; i++) {
        if (a[i] !== b[i]) return a[i] - b[i];
    }
    return 0;
}

function finite(value: unknown): number | undefined {
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

/** Version and channel as Discord itself reads them (bootstrap bundle, module 90289: resources/build_info.json). */
function readHost(): HostInfo | null {
    if (hostInfo !== undefined) return hostInfo;
    hostInfo = null;
    try {
        const info: unknown = JSON.parse(readFileSync(path.join(process.resourcesPath, "build_info.json"), "utf-8"));
        if (!isRecord(info) || typeof info.version !== "string" || typeof info.releaseChannel !== "string") return null;
        const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(info.version);
        if (!match || !/^[a-z]+$/.test(info.releaseChannel)) return null;
        hostInfo = {
            version: info.version,
            triple: [Number(match[1]), Number(match[2]), Number(match[3])],
            channel: info.releaseChannel,
            dir: path.dirname(process.execPath)
        };
    } catch {
        // unreadable: nothing is held
    }
    return hostInfo;
}

/** The plugin's options as the renderer last saved them; they follow the switch without a restart. */
function option() {
    try {
        const mine = RendererSettings.store.plugins?.Sistema;
        const days = Number(mine?.holdMaxDays);
        return {
            on: mine?.enabled !== false && mine?.holdDiscordUpdates === true,
            maxDays: Number.isFinite(days) ? Math.min(MAX_DAYS_LIMIT, Math.max(1, Math.round(days))) : DEFAULT_MAX_DAYS
        };
    } catch {
        return { on: false, maxDays: DEFAULT_MAX_DAYS };
    }
}

function readPending(value: unknown): HoldPending | null {
    if (!isRecord(value)) return null;
    const since = finite(value.since);
    if (since === undefined) return null;
    return {
        host: typeof value.host === "string" && /^\d+\.\d+\.\d+$/.test(value.host) ? value.host : null,
        modules: Array.isArray(value.modules) ? value.modules.filter((m): m is string => typeof m === "string").slice(0, 64) : [],
        since
    };
}

function loadState(host: string): State {
    if (state?.host === host) return state;

    let saved: unknown = null;
    try {
        saved = JSON.parse(readFileSync(STATE_FILE, "utf-8"));
    } catch {
        // no file yet, or unreadable: start clean
    }

    state = isRecord(saved) && saved.host === host
        ? {
            host,
            lastCheck: finite(saved.lastCheck),
            failingSince: finite(saved.failingSince),
            pending: readPending(saved.pending),
            releaseUntil: finite(saved.releaseUntil),
            snoozeUntil: finite(saved.snoozeUntil)
        }
        : { host };
    return state;
}

function saveState() {
    if (!state) return;
    try {
        mkdirSync(STATE_DIR, { recursive: true });
        writeFileSync(STATE_FILE, JSON.stringify(state, null, 4));
    } catch (err) {
        console.error("[Sistema] could not save the update hold state", err);
    }
}

/**
 * The hold counts from the day an update was first seen waiting. With none known it has no end, unless
 * the update server stopped answering: a hold that cannot see what it is holding back ends as well.
 */
function expiry(current: State, maxDays: number) {
    const from = current.pending?.since ?? current.failingSince;
    return from === undefined ? Infinity : from + maxDays * DAY;
}

/**
 * The check Discord's own splash screen makes before starting without an update (bootstrap bundle,
 * module 55754, tryFailOpen): the last finished update lists its required modules and all of them are
 * installed. Added here: the host on disk is the one running, so a host that is already downloaded is
 * never kept waiting. Anything else, and the updater is left alone.
 */
function installIsWhole(updater: NativeUpdater, host: HostInfo): boolean {
    // the same blocking question Discord's Updater.queryCurrentVersionsSync asks
    const answer: unknown = JSON.parse(updater.command_blocking(JSON.stringify([PROBE_ID, { QueryCurrentVersions: { options: null } }])));
    if (!isRecord(answer) || !isRecord(answer.VersionInfo)) return false;

    const versions = answer.VersionInfo;
    const current = parseTriple(versions.current_host);
    if (!current || compareTriples(current, host.triple) !== 0) return false;

    const last = versions.last_successful_update;
    if (!isRecord(last) || !Array.isArray(last.required_modules) || !last.required_modules.length) return false;
    const modules = isRecord(versions.current_modules) ? versions.current_modules : {};
    return last.required_modules.every(name => typeof name === "string" && Object.prototype.hasOwnProperty.call(modules, name));
}

/** Whether the update request that just came in is answered here ("holding") or handed to the updater. */
function decide(updater: NativeUpdater): HoldReason {
    const { on, maxDays } = option();
    if (!on) return "off";

    const host = readHost();
    if (!host) return "unsafe";

    const current = loadState(host.version);
    const now = Date.now();
    if (current.releaseUntil && now < current.releaseUntil) return "released";
    if (now >= expiry(current, maxDays)) return "expired";

    try {
        session.whole = installIsWhole(updater, host);
    } catch {
        // the updater did not answer the question: leave it alone
        session.whole = false;
    }
    return session.whole ? "holding" : "unsafe";
}

function installedModules(host: HostInfo): Record<string, number> {
    const found: Record<string, number> = {};
    try {
        // <host folder>/modules/<name>-<version>
        for (const entry of readdirSync(path.join(host.dir, "modules"))) {
            const match = /^(.+)-(\d+)$/.exec(entry);
            if (match) found[match[1]] = Math.max(found[match[1]] ?? 0, Number(match[2]));
        }
    } catch {
        // no modules folder: only the host is compared
    }
    return found;
}

/**
 * Asks Discord's update server what the newest version is, with the request the updater itself would
 * have made (no account, no cookies), and compares it with what is installed. Downloads nothing.
 */
async function askUpdateServer(host: HostInfo) {
    const url = new URL(MANIFEST_URL);
    url.searchParams.set("channel", host.channel);
    url.searchParams.set("platform", "win");
    url.searchParams.set("arch", "x64");

    const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const manifest: unknown = await res.json();
    const latest = isRecord(manifest) && isRecord(manifest.full) ? parseTriple(manifest.full.host_version) : null;
    if (!isRecord(manifest) || !latest) throw new Error("unexpected answer");

    const newerHost = compareTriples(latest, host.triple) > 0;
    const newerModules: string[] = [];
    if (!newerHost && compareTriples(latest, host.triple) === 0 && isRecord(manifest.modules)) {
        for (const [name, version] of Object.entries(installedModules(host))) {
            const offered = manifest.modules[name];
            const offeredVersion = isRecord(offered) && isRecord(offered.full) ? offered.full.module_version : null;
            if (typeof offeredVersion === "number" && offeredVersion > version) newerModules.push(name);
        }
    }

    const current = loadState(host.version);
    const now = Date.now();
    current.lastCheck = now;
    current.failingSince = undefined;
    current.pending = newerHost || newerModules.length
        // the clock keeps running from the first update seen, even when a newer one replaces it
        ? { host: newerHost ? latest.join(".") : null, modules: newerModules, since: current.pending?.since ?? now }
        : null;
    saveState();
}

async function askWebBuild() {
    const res = await fetch(WEB_APP_URL, { method: "HEAD", signal: AbortSignal.timeout(20_000) });
    const id = res.headers.get("x-build-id");
    session.webLive = res.ok && id && /^[a-f0-9]{40}$/.test(id) ? id : null;
}

function refresh(web: boolean): Promise<void> {
    if (session.checking) return session.checking;

    const host = readHost();
    if (!host) return Promise.resolve();

    session.checking = (async () => {
        try {
            await askUpdateServer(host);
            session.lastCheckError = null;
        } catch (err) {
            session.lastCheckError = err instanceof Error ? err.message : String(err);
            const current = loadState(host.version);
            if (current.failingSince === undefined) {
                current.failingSince = Date.now();
                saveState();
            }
        }
        if (web) {
            try {
                await askWebBuild();
            } catch {
                session.webLive = null;
            }
        }
    })().finally(() => {
        session.checking = null;
    });
    return session.checking;
}

function refreshAfterRequest() {
    const now = Date.now();
    if (now - session.lastAutoCheck < AUTO_CHECK_EVERY) return;
    session.lastAutoCheck = now;
    void refresh(false);
}

/** Replaces the updater's `command` with one that answers "UpdateToLatest" itself while the hold is on. */
function holdUpdater(updater: NativeUpdater, respond: (response: string) => void) {
    const nativeCommand = updater.command;

    const heldCommand = function (this: unknown, ...args: unknown[]) {
        const payload = args[0];
        try {
            if (typeof payload === "string" && payload.includes("\"UpdateToLatest\"")) {
                // Discord's Updater._sendRequest: JSON of [request id, detail]
                const request: unknown = JSON.parse(payload);
                if (Array.isArray(request) && request.length === 2 && Number.isInteger(request[0]) && isRecord(request[1]) && "UpdateToLatest" in request[1]) {
                    const reason = decide(updater);
                    // an expired hold checks too: if nothing is waiting any more, it starts again
                    if (reason === "holding" || reason === "expired") refreshAfterRequest();

                    if (reason === "holding") {
                        session.held++;
                        // what the updater answers when there is nothing to install (Updater._handleResponse, "Ok")
                        const answer = JSON.stringify([request[0], "Ok"]);
                        setImmediate(() => {
                            try {
                                respond(answer);
                            } catch {
                                // Discord must get an answer, or its splash screen waits forever
                                Reflect.apply(nativeCommand, updater, args);
                            }
                        });
                        return undefined;
                    }
                }
            }
        } catch (err) {
            console.error("[Sistema] update hold skipped, Discord's updater takes the request", err);
        }
        return Reflect.apply(nativeCommand, updater, args);
    };

    updater.command = heldCommand as NativeUpdater["command"];
    return updater.command === heldCommand;
}

const wrappedModules = new WeakMap<object, object>();

/** The updater module as Discord gets it: the same exports, with a constructor that hooks the object it builds. */
function wrapUpdaterModule(exports: Record<string, any>): object {
    const known = wrappedModules.get(exports);
    if (known) return known;

    const NativeUpdaterClass = exports.Updater;
    const HeldUpdater = function (this: unknown, options: any) {
        // a failure here is Discord's own failure, exactly as without the hold
        const updater = new NativeUpdaterClass(options);
        try {
            if (typeof options?.response_handler === "function" && typeof updater?.command === "function" && typeof updater?.command_blocking === "function") {
                session.wrapped = holdUpdater(updater, options.response_handler) || session.wrapped;
            }
        } catch (err) {
            console.error("[Sistema] could not hook Discord's updater, updates are not held", err);
        }
        return updater;
    };

    const wrapped: object = Object.create(exports, {
        Updater: { value: HeldUpdater, enumerable: true, writable: true, configurable: true }
    });
    wrappedModules.set(exports, wrapped);
    return wrapped;
}

/**
 * Plugin natives are loaded before Discord's own code (src/main/index.ts imports ./ipcMain first and
 * requires ./patcher, which loads Discord, last), so this is in place when Discord's bootstrap requires
 * updater.node. Only with the option already on: with it off nothing of Node's is touched.
 */
function arm() {
    if (!SUPPORTED || IS_VANILLA || !option().on || !readHost()) return;
    // the overlay host and the installer hooks start the same code but never ask for updates
    if (process.argv.some(arg => arg === "--overlay-host" || arg.startsWith("--squirrel"))) return;

    const loader = Module as unknown as { _load?: (request: string, ...rest: unknown[]) => unknown; };
    const originalLoad = loader._load;
    if (typeof originalLoad !== "function") return;

    // where Discord's bootstrap looks for it: path.join(process.execPath, "..", "updater.node")
    const updaterPath = path.join(path.dirname(process.execPath), "updater.node").toLowerCase();

    loader._load = function (this: unknown, request: string, ...rest: unknown[]) {
        const loaded = Reflect.apply(originalLoad, this, [request, ...rest]);
        try {
            if (typeof request === "string" && request.endsWith("updater.node") && path.resolve(request).toLowerCase() === updaterPath
                && isRecord(loaded) && typeof loaded.Updater === "function") {
                return wrapUpdaterModule(loaded);
            }
        } catch (err) {
            console.error("[Sistema] could not wrap Discord's updater, updates are not held", err);
        }
        return loaded;
    };
    session.hooked = true;
}

try {
    arm();
} catch (err) {
    console.error("[Sistema] update hold not started", err);
}

function status(): HoldStatus {
    const host = readHost();
    const { on, maxDays } = option();
    const current = host ? loadState(host.version) : null;
    const now = Date.now();

    let reason: HoldReason;
    if (!SUPPORTED || !host || !current) reason = "unsupported";
    else if (!on) reason = "off";
    else if (!session.hooked) reason = "restart";
    else if (!session.wrapped) reason = "not-loaded";
    else if (current.releaseUntil && now < current.releaseUntil) reason = "released";
    else if (now >= expiry(current, maxDays)) reason = "expired";
    else if (session.whole === false) reason = "unsafe";
    else reason = "holding";

    return {
        reason,
        host: host?.version ?? null,
        pending: current?.pending ?? null,
        expiresAt: current && reason === "holding" && Number.isFinite(expiry(current, maxDays)) ? expiry(current, maxDays) : null,
        lastCheck: current?.lastCheck ?? null,
        lastCheckError: session.lastCheckError,
        snoozedUntil: current?.snoozeUntil && current.snoozeUntil > now ? current.snoozeUntil : null,
        held: session.held,
        webLive: session.webLive
    };
}

/** Where the hold stands. No network, nothing asked of the updater. */
export function holdStatus(_: IpcMainInvokeEvent): HoldStatus {
    return status();
}

/** "Check now": asks the update server and the web page's build id, at most once every 30 seconds. */
export async function holdCheck(_: IpcMainInvokeEvent): Promise<HoldStatus> {
    const now = Date.now();
    if (SUPPORTED && now - session.lastManualCheck >= MANUAL_CHECK_EVERY) {
        session.lastManualCheck = now;
        await refresh(true);
    }
    return status();
}

/** "Update now": the next update requests go to Discord's updater. The renderer restarts Discord after this. */
export function holdRelease(_: IpcMainInvokeEvent): boolean {
    const host = readHost();
    if (!host) return false;
    const current = loadState(host.version);
    current.releaseUntil = Date.now() + RELEASE_WINDOW;
    current.snoozeUntil = undefined;
    saveState();
    return true;
}

/** "Later": no reminder for the given hours (1 to 168). The hold itself is not touched. */
export function holdSnooze(_: IpcMainInvokeEvent, hours: unknown): boolean {
    const host = readHost();
    if (!host) return false;
    const safeHours = typeof hours === "number" && Number.isFinite(hours) ? Math.min(168, Math.max(1, hours)) : 24;
    loadState(host.version).snoozeUntil = Date.now() + safeHours * 60 * 60 * 1000;
    saveState();
    return true;
}
