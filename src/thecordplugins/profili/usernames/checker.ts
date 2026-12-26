/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Asks Discord whether a username is free, one name at a time. It uses the public endpoint of the sign up page
// (POMELO_ATTEMPT_UNAUTHED in Discord's bundle) without your token, so nothing is tied to your account and the
// quota of Discord's own "change username" dialog stays untouched.
// The limit is tight: on 2026-11-01 the 21st request in about a minute got a 429 with retry_after 2097 seconds,
// scope "shared". So every answer is kept on disk, the pause survives a restart, and nothing is sent during it.
// The requests are counted here, and the pause starts before Discord's limit instead of on its 429.
// A captcha stops everything: solving one is up to you, on Discord's own page.

import { DataStore } from "@api/index";

const ENDPOINT = "https://discord.com/api/v9/unique-username/username-attempt-unauthed";
const STORE_KEY = "profili-usernames";
const KEEP_FOR = 14 * 24 * 3600_000;
const GAP_MS = 2500;
/** Requests per window, under the 20 Discord answered on 2026-11-01. */
const BUDGET = 18;
/** A little over the measured window (2097 seconds of retry_after, plus the minute it took to get there). */
const WINDOW_MS = 38 * 60_000;
/** A 429 in spite of the local count means the count is wrong or the limit is shared with something else: a second one in a row stops the search. */
const MAX_429_IN_A_ROW = 2;
/** Names "Check them all slowly" may ask for until Discord restarts. */
const SESSION_CAP = 200;

export type NameState = "free" | "taken" | "invalid";

interface Result {
    state: NameState;
    at: number;
    reason?: string;
}

interface Saved {
    results: Record<string, Result>;
    blockedUntil: number;
    windowStart?: number;
    windowCount?: number;
}

const results = new Map<string, Result>();
let blockedUntil = 0;
let windowStart = 0;
let windowCount = 0;
let tooManyInARow = 0;
let askedByAuto = 0;
let loaded: Promise<void> | null = null;

let queue: string[] = [];
let running = false;
let generation = 0;
let wake: (() => void) | null = null;
let stoppedBy: string | null = null;

const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

function changed() {
    for (const listener of listeners) listener();
}

export function loadResults() {
    return loaded ??= DataStore.get<Saved>(STORE_KEY).then(saved => {
        if (!saved) return;
        const oldest = Date.now() - KEEP_FOR;
        for (const [name, result] of Object.entries(saved.results)) {
            if (result.at >= oldest) results.set(name, result);
        }
        blockedUntil = Math.max(blockedUntil, saved.blockedUntil ?? 0);
        windowStart = saved.windowStart ?? 0;
        windowCount = saved.windowCount ?? 0;
        changed();
    });
}

function save() {
    void DataStore.set(STORE_KEY, { results: Object.fromEntries(results), blockedUntil, windowStart, windowCount } satisfies Saved);
}

/** Counts one request against the local window and starts the pause when the budget is spent. */
function spend() {
    const now = Date.now();
    if (now - windowStart >= WINDOW_MS) {
        windowStart = now;
        windowCount = 0;
    }
    if (++windowCount >= BUDGET) blockedUntil = Math.max(blockedUntil, windowStart + WINDOW_MS);
}

export const getResult = (name: string) => results.get(name);
export const getBlockedUntil = () => blockedUntil;
export const isRunning = () => running;
export const queueLength = () => queue.length;
export const getStopReason = () => stoppedBy;

/** Same rules as Discord, so a name that can't exist doesn't cost a check. */
export function normalizeName(text: string) {
    return text.trim().toLowerCase();
}

export function isWellFormed(name: string) {
    return /^[a-z0-9_.]{2,32}$/.test(name) && !name.includes("..");
}

type Outcome = "done" | "blocked" | "stop";

async function ask(name: string): Promise<Outcome> {
    if (Date.now() < blockedUntil) return "blocked";

    spend();
    let response: Response;
    let body: any;
    try {
        response = await fetch(ENDPOINT, {
            method: "POST",
            credentials: "omit",
            // the page's address has the ids of the server and channel you are looking at
            referrerPolicy: "no-referrer",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: name })
        });
        body = await response.json().catch(() => null);
    } catch {
        stoppedBy = "Can't reach Discord. Check your connection and try again.";
        return "stop";
    }

    if (response.status === 200 && typeof body?.taken === "boolean") {
        tooManyInARow = 0;
        results.set(name, { state: body.taken ? "taken" : "free", at: Date.now() });
        save();
        return "done";
    }

    if (response.status === 429) {
        tooManyInARow++;
        const seconds = Number(body?.retry_after ?? response.headers.get("retry-after")) || 60;
        blockedUntil = Date.now() + Math.ceil(seconds) * 1000 + 1000;
        // Discord's window starts over when its pause ends, so does the local count
        windowStart = 0;
        save();
        return "blocked";
    }

    if (body?.captcha_key) {
        stoppedBy = "Discord asked for a captcha, so the search stopped. Try again later.";
        return "stop";
    }

    const reason = body?.errors?.username?._errors?.[0]?.message;
    if (response.status === 400 && reason) {
        tooManyInARow = 0;
        results.set(name, { state: "invalid", at: Date.now(), reason });
        save();
        return "done";
    }

    stoppedBy = `Discord answered with an error (HTTP ${response.status}), so the search stopped.`;
    return "stop";
}

/** One name, from a click: answers from the disk when it can, so a name is never paid for twice. */
export async function checkName(name: string) {
    await loadResults();
    if (results.has(name)) return;
    stoppedBy = null;
    await ask(name);
    changed();
}

function sleep(ms: number) {
    return new Promise<void>(resolve => {
        const timer = setTimeout(resolve, ms);
        wake = () => {
            clearTimeout(timer);
            resolve();
        };
    });
}

async function loop(mine: number) {
    while (mine === generation && running && queue.length) {
        const wait = blockedUntil - Date.now();
        if (wait > 0) {
            changed();
            await sleep(wait);
            continue;
        }

        const name = queue[0];
        if (results.has(name)) {
            queue.shift();
            continue;
        }

        if (askedByAuto >= SESSION_CAP) {
            stoppedBy = `That's ${SESSION_CAP} names checked in this session, so the search stopped. It can go on after you restart Discord.`;
            break;
        }
        askedByAuto++;

        const outcome = await ask(name);
        if (mine !== generation) return;
        if (outcome === "stop") break;
        if (outcome === "blocked" && tooManyInARow >= MAX_429_IN_A_ROW) {
            stoppedBy = "Discord keeps refusing for too many requests, so the search stopped. Try again later.";
            break;
        }
        if (outcome === "done") queue.shift();
        changed();
        if (outcome === "done") await sleep(GAP_MS);
    }
    if (mine !== generation) return;
    running = false;
    wake = null;
    changed();
}

/** Goes through the names slowly, waiting out every pause, while Discord stays open and up to SESSION_CAP names. */
export async function startAuto(names: string[]) {
    await loadResults();
    // a running loop keeps its queue: swapping it under an answer on its way would drop a name never checked
    if (running) return;
    queue = names.filter(name => !results.has(name));
    stoppedBy = null;
    running = true;
    void loop(generation);
}

export function stopAuto() {
    // an answer still on its way must not revive the old loop if a new search starts right after
    generation++;
    running = false;
    queue = [];
    wake?.();
    changed();
}
