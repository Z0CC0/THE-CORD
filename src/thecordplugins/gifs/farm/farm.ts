/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * GIF farming: every GIF posted in the configured channels lands in a folder
 * named after the channel. Live messages come from Flux (MESSAGE_CREATE /
 * MESSAGE_UPDATE, the latter because Tenor embeds arrive after the message);
 * the past is scanned page by page through the REST API, with the position
 * persisted so an interrupted scan resumes where it stopped.
 */

import { DataStore } from "@api/index";
import { ChannelStore, Constants, RestAPI } from "@webpack/common";

import { addManyToCollection, cache_collections, ensureCollection } from "../collections/collectionManager";
import { logger, sleep } from "../collections/misc";
import { cleanUrl, isGifUrl, uuidv4 } from "../collections/url";
import { settings } from "../settings";
import { Gif } from "../types";

export interface FarmProgress {
    /** full collection name (prefix included) */
    collection: string;
    /** id of the oldest message already scanned; undefined = never scanned */
    before?: string;
    done: boolean;
    /** stopped by you or by an error: stays stopped across restarts until you press Resume */
    paused?: boolean;
    scanned: number;
    lastRun?: number;
    error?: string;
}

const PROGRESS_KEY = "gifs-farm-progress";
const PAGE_SIZE = 100;
/** One page a second, and one channel at a time (see scanHistory): the scan reads with your account. */
const PAGE_DELAY_MS = 1000;
const gifProviders = ["tenor", "giphy", "klipy"];

export let progress: Record<string, FarmProgress> = {};
/** Scanning or waiting for its turn. */
const running = new Map<string, AbortController>();
/** The turn of the scan that started last: the next one waits for it. */
let lastTurn: Promise<void> = Promise.resolve();
const listeners = new Set<() => void>();
let loaded = false;
/** False while the plugin is off: its settings still fire onChange, and must not start scans then. */
let active = false;

export function setFarmActive(on: boolean) {
    active = on;
}

export function subscribe(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
}

function notify() {
    for (const fn of listeners) {
        try { fn(); } catch (e) { logger.error("farm listener failed", e); }
    }
}

export function parseChannels(raw: string): string[] {
    return [...new Set(raw.match(/\d{17,20}/g) ?? [])];
}

export function farmedChannels(): string[] {
    return parseChannels(settings.store.farmChannels ?? "");
}

export function isScanning(channelId: string) {
    return running.has(channelId);
}

export async function loadProgress() {
    if (loaded) return;
    progress = (await DataStore.get<Record<string, FarmProgress>>(PROGRESS_KEY)) ?? {};
    loaded = true;
    notify();
}

async function saveProgress() {
    await DataStore.set(PROGRESS_KEY, progress);
    notify();
}

export function channelLabel(channelId: string): string {
    const channel = ChannelStore.getChannel(channelId);
    return channel?.name || channelId;
}

export function collectionNameFor(channelId: string): string {
    return progress[channelId]?.collection ?? `${settings.store.collectionPrefix}farm-${channelLabel(channelId)}`;
}

export function savedCount(channelId: string): number {
    return cache_collections.find(c => c.name === collectionNameFor(channelId))?.gifs.length ?? 0;
}

async function ensureFarmCollection(channelId: string): Promise<string> {
    const name = collectionNameFor(channelId);
    await ensureCollection(name);
    progress[channelId] ??= { collection: name, done: false, scanned: 0 };
    progress[channelId].collection = name;
    return name;
}

// ---------- GIF extraction from raw API messages (snake_case) or store messages (camelCase)

interface RawMessage {
    id: string;
    channel_id?: string;
    channelId?: string;
    embeds?: any[];
    attachments?: any[];
}

const proxyOf = (o: any): string | undefined => o?.proxy_url ?? o?.proxyURL;

export function extractGifs(message: RawMessage): Gif[] {
    const out: Gif[] = [];
    const seen = new Set<string>();
    const channelId = message.channel_id ?? message.channelId;

    const push = (src?: string, url?: string, width?: number, height?: number, attachmentId?: string) => {
        if (!src || !url) return;
        const key = cleanUrl(url);
        if (seen.has(key)) return;
        seen.add(key);
        out.push({
            id: uuidv4(settings.store.itemPrefix),
            src,
            url,
            width: width ?? 200,
            height: height ?? 200,
            channelId,
            messageId: message.id,
            attachmentId,
        });
    };

    for (const e of message.embeds ?? []) {
        const provider = String(e.provider?.name ?? "").toLowerCase();
        const { video, thumbnail, image } = e;

        if (e.type === "gifv" || (e.type === "video" && gifProviders.some(p => provider.includes(p)))) {
            push(proxyOf(video) ?? proxyOf(thumbnail), e.url ?? video?.url, video?.width ?? thumbnail?.width, video?.height ?? thumbnail?.height);
            continue;
        }
        for (const candidate of [image, thumbnail]) {
            if (candidate && isGifUrl(candidate.url)) {
                push(proxyOf(candidate) ?? candidate.url, candidate.url, candidate.width, candidate.height);
                break;
            }
        }
    }

    for (const a of message.attachments ?? []) {
        const contentType = a.content_type ?? a.contentType ?? "";
        if (contentType === "image/gif" || /\.gif$/i.test(a.filename ?? "") || isGifUrl(a.url)) {
            push(proxyOf(a) ?? a.url, a.url, a.width, a.height, a.id);
        }
    }

    return out;
}

// ---------- live

export async function onMessageEvent(message: RawMessage | undefined) {
    const channelId = message?.channel_id ?? message?.channelId;
    if (!channelId || !farmedChannels().includes(channelId)) return;

    const gifs = extractGifs(message!);
    if (!gifs.length) return;

    await loadProgress();
    const name = await ensureFarmCollection(channelId);
    if (await addManyToCollection(name, gifs)) await saveProgress();
}

// ---------- history

export async function scanHistory(channelId: string, restart = false) {
    if (running.has(channelId)) return;
    await loadProgress();
    if (running.has(channelId)) return;

    const controller = new AbortController();
    running.set(channelId, controller);
    notify();

    // one channel at a time: every scan waits for the one that started before it
    const previous = lastTurn;
    let endTurn = () => { };
    lastTurn = new Promise<void>(resolve => { endTurn = resolve; });
    await previous;

    let p: FarmProgress | undefined;
    try {
        if (controller.signal.aborted) return;
        const name = await ensureFarmCollection(channelId);
        p = progress[channelId];
        if (restart) {
            p.before = undefined;
            p.scanned = 0;
        }
        p.done = false;
        p.paused = false;
        p.error = undefined;

        // a channel taken off the list has no Stop button any more: the scan ends by itself
        while (!controller.signal.aborted && farmedChannels().includes(channelId)) {
            const query: Record<string, any> = { limit: PAGE_SIZE };
            if (p.before) query.before = p.before;

            const res = await RestAPI.get({ url: Constants.Endpoints.MESSAGES(channelId), query, oldFormErrors: true });
            const messages: RawMessage[] = res.body ?? [];
            if (!messages.length) {
                p.done = true;
                break;
            }

            const gifs = messages.flatMap(extractGifs);
            if (gifs.length) {
                // the folder may have been deleted since the scan started
                await ensureCollection(name);
                await addManyToCollection(name, gifs);
            }

            p.scanned += messages.length;
            p.before = messages[messages.length - 1].id;
            p.lastRun = Date.now();
            await saveProgress();

            if (messages.length < PAGE_SIZE) {
                p.done = true;
                break;
            }
            await sleep(PAGE_DELAY_MS);
        }
    } catch (err: any) {
        const text = err?.body?.message ?? err?.message ?? String(err);
        if (p) {
            p.error = text;
            // no retry at every start: a deleted or closed channel would be asked for ever
            p.paused = true;
        }
        logger.error(`history scan failed for ${channelId}`, err);
    } finally {
        running.delete(channelId);
        endTurn();
        await saveProgress();
    }
}

/** The Stop button: the scan stays stopped, across restarts too, until Resume. */
export function stopScan(channelId: string) {
    if (progress[channelId]) progress[channelId].paused = true;
    running.get(channelId)?.abort();
    void saveProgress();
}

export function stopAllScans() {
    for (const controller of running.values()) controller.abort();
}

export async function resetProgress(channelId: string) {
    running.get(channelId)?.abort();
    await loadProgress();
    delete progress[channelId];
    await saveProgress();
}

/** Starts (or resumes) the history scan of every farmed channel that is not finished. */
export async function resumePendingScans() {
    if (!active) return;
    await loadProgress();
    if (!active || !settings.store.farmHistory) return;
    for (const id of farmedChannels()) {
        const p = progress[id];
        if (!p?.done && !p?.paused && !running.has(id)) void scanHistory(id);
    }
}
