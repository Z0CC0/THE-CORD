/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Thumbnails through Discord's media proxy, and renewal of expired links. Links to files on
 * Discord's CDN are signed and expire: the window asks for new ones only for what is on
 * screen, with the same call the Gifs plugin uses (gifs/collections/refreshUrl.ts), one
 * request at a time and never the same address twice.
 */

import { batchRefreshAttachmentUrls, isCdnUrlExpired } from "../gifs/collections/refreshUrl";
import { updateLinks } from "./db";
import { proxyFromCdn } from "./extract";
import { logger } from "./misc";
import { settings } from "./settings";
import { Item, View } from "./types";

/** Addresses per request: the size the Gifs plugin uses for the same call. */
const BATCH = 50;
/** At least this long between two requests. */
const GAP_MS = 2500;
/** Tiles that come on screen together wait this long to leave in one request. */
const GATHER_MS = 400;
/** After a refusal nothing is asked for this long. */
const QUIET_MS = 5 * 60_000;

export type LinkChange = Pick<Item, "key" | "url"> & Partial<Pick<Item, "px" | "src">>;

export const proxyOf = (item: Item): string | undefined => item.px ?? proxyFromCdn(item.url);

// Discord's own client asks the proxy the same way: format=webp alone is one frame (the poster of a
// video too), with animated=true it moves.
function sized(base: string | undefined, item: Item, box: number, still: boolean): string | undefined {
    if (!base) return undefined;
    try {
        const u = new URL(base);
        // in steps of 80 pixels: a window resized a little asks for the pictures it already has
        const target = Math.ceil(box * Math.min(2, window.devicePixelRatio || 1) / 80) * 80;
        let w = target;
        let h = target;
        if (item.w && item.h) {
            // the short side fills the box, never enlarged
            const scale = Math.min(1, target / Math.min(item.w, item.h));
            w = Math.max(1, Math.round(item.w * scale));
            h = Math.max(1, Math.round(item.h * scale));
        }
        u.searchParams.set("width", String(w));
        u.searchParams.set("height", String(h));
        u.searchParams.set("format", "webp");
        if (!still) u.searchParams.set("animated", "true");
        return u.href;
    } catch {
        return undefined;
    }
}

/** A still picture of the item, `box` pixels on its short side, or nothing when the proxy has none. */
export function thumbUrl(item: Item, box: number): string | undefined {
    if (item.v === View.FILES) return undefined;
    // a link has a picture only if its embed had one
    if (item.v === View.LINKS && !item.px) return undefined;
    return sized(proxyOf(item), item, box, true);
}

/** The moving version of a GIF that is a file (GIF embeds play their video instead). */
export function animatedUrl(item: Item, box: number): string | undefined {
    return item.k === "gif" && !item.src ? sized(proxyOf(item), item, box, false) : undefined;
}

/** Signed addresses of the item that are past their date. Only files on Discord's CDN can be renewed. */
export function expiredLinks(item: Item): string[] {
    const out: string[] = [];
    for (const url of [item.url, item.px, item.src]) {
        if (url && url.includes("/attachments/") && isCdnUrlExpired(url)) out.push(url);
    }
    return out;
}

export const isExpired = (item: Item) => expiredLinks(item).length > 0;

// ---------- renewal

let active = false;
let busy = false;
let timer: ReturnType<typeof setTimeout> | undefined;
let lastRequest = 0;
let blockedUntil = 0;
/** Items on screen with an expired link, by key. */
const watched = new Map<string, Item>();
/** Addresses already sent in this session. */
const asked = new Set<string>();
const listeners = new Set<(changes: LinkChange[]) => void>();

/** Called with the renewed items, and with an empty list when renewal pauses. */
export function onRenewed(fn: (changes: LinkChange[]) => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
}

export const renewalPaused = () => Date.now() < blockedUntil;

function notify(changes: LinkChange[]) {
    for (const fn of listeners) {
        try { fn(changes); } catch (error) { logger.error("renewal listener failed", error); }
    }
}

function changesFor(items: Item[], fresh: Record<string, string>): LinkChange[] {
    const changes: LinkChange[] = [];
    for (const item of items) {
        const change: LinkChange = { key: item.key, url: fresh[item.url] ?? item.url };
        if (item.px && fresh[item.px]) change.px = fresh[item.px];
        if (item.src && fresh[item.src]) change.src = fresh[item.src];
        if (change.url !== item.url || change.px || change.src) changes.push(change);
    }
    return changes;
}

function pause(refused: string[]) {
    blockedUntil = Date.now() + QUIET_MS;
    // not "asked" after all: they may be tried again once the pause is over
    for (const url of refused) asked.delete(url);
    watched.clear();
    notify([]);
}

function schedule() {
    if (timer || busy || !watched.size || renewalPaused()) return;
    timer = setTimeout(() => void run(), Math.max(GATHER_MS, lastRequest + GAP_MS - Date.now()));
}

async function run() {
    timer = undefined;
    if (!active || busy) return;

    const urls: string[] = [];
    const items: Item[] = [];
    for (const [key, item] of watched) {
        const mine = expiredLinks(item).filter(url => !asked.has(url));
        if (urls.length + mine.length > BATCH) break;
        watched.delete(key);
        if (!mine.length) continue;
        urls.push(...mine);
        items.push(item);
    }
    if (!urls.length) return;

    for (const url of urls) asked.add(url);
    busy = true;
    lastRequest = Date.now();
    try {
        const fresh = await batchRefreshAttachmentUrls(urls);
        if (!active) return;
        // the helper answers with nothing both for a refusal and for a failure: either way, stop asking
        if (!Object.keys(fresh).length) return pause(urls);
        const changes = changesFor(items, fresh);
        if (changes.length) {
            await updateLinks(changes);
            notify(changes);
        }
    } catch (error) {
        logger.error("Failed to renew links", error);
        pause(urls);
    } finally {
        busy = false;
    }
    schedule();
}

/** A tile with an expired link came on screen. */
export function watch(item: Item) {
    if (!active || !settings.store.renewLinks || renewalPaused()) return;
    if (!expiredLinks(item).some(url => !asked.has(url))) return;
    watched.set(item.key, item);
    schedule();
}

/** The tile left the screen before its turn. */
export function unwatch(key: string) {
    watched.delete(key);
}

/** For a click on one item (open, copy, download): its links renewed now, in one request, if they can be. */
export async function freshNow(item: Item): Promise<Item> {
    const urls = expiredLinks(item);
    if (!urls.length || !active || !settings.store.renewLinks || renewalPaused()) return item;
    try {
        for (const url of urls) asked.add(url);
        lastRequest = Date.now();
        const fresh = await batchRefreshAttachmentUrls(urls);
        if (!Object.keys(fresh).length) {
            pause(urls);
            return item;
        }
        const [change] = changesFor([item], fresh);
        if (!change) return item;
        await updateLinks([change]);
        notify([change]);
        return { ...item, ...change };
    } catch (error) {
        logger.error("Failed to renew a link", error);
        return item;
    }
}

export function setRenewalActive(on: boolean) {
    active = on;
    if (on) return;
    clearTimeout(timer);
    timer = undefined;
    watched.clear();
}
