/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Message -> items. Pure: no Discord module is imported here, so the same code runs in a
 * script outside the client. It reads raw API messages (snake_case, what the Flux events
 * carry) and store messages (camelCase) alike.
 */

import { isGifUrl } from "../gifs/collections/url";
import { Item, Kind, viewOf } from "./types";

const DISCORD_EPOCH = 1420070400000n;
const EPHEMERAL = 1 << 6;
const MAX_LINKS = 20;
const MAX_TEXT = 200;
const MAX_NAME = 120;
/** Same list as gifs/farm/farm.ts: providers whose "video" embeds are GIFs. */
const gifProviders = ["tenor", "giphy", "klipy"];
/** Discord's own file hosts: the same file under either, with a signature that changes. */
const FILE_HOSTS = new Set(["cdn.discordapp.com", "media.discordapp.net"]);

const IMAGE_EXT = new Set(["png", "jpg", "jpeg", "jfif", "webp", "avif", "bmp"]);
const VIDEO_EXT = new Set(["mp4", "webm", "mov", "m4v", "mkv"]);
const AUDIO_EXT = new Set(["mp3", "ogg", "oga", "opus", "wav", "flac", "m4a", "aac"]);

export function snowflakeTime(id: string): number {
    try {
        return Number((BigInt(id) >> 22n) + DISCORD_EPOCH);
    } catch {
        return 0;
    }
}

/** Ids are 17 to 20 digits: padded, their text order is their time order. */
export const padId = (id: string) => id.padStart(20, "0");

/** The smallest key an item of a message sent at this time can have. */
export function keyAtTime(ms: number): string {
    const sinceEpoch = BigInt(Math.max(0, Math.floor(ms) - Number(DISCORD_EPOCH)));
    return padId((sinceEpoch << 22n).toString());
}

function parseUrl(url: unknown): URL | null {
    if (typeof url !== "string" || !/^https?:\/\//i.test(url)) return null;
    try {
        return new URL(url);
    } catch {
        return null;
    }
}

/** What makes two addresses the same item inside one message. */
export function identity(url: string): string {
    const u = parseUrl(url);
    if (!u) return url;
    u.hash = "";
    if (FILE_HOSTS.has(u.hostname)) {
        u.search = "";
        u.hostname = "cdn.discordapp.com";
    }
    return u.href;
}

/** The media proxy address of a file on Discord's CDN: same path and signature, other host. */
export function proxyFromCdn(url: string): string | undefined {
    const u = parseUrl(url);
    if (!u || u.hostname !== "cdn.discordapp.com" || !/^\/(ephemeral-)?attachments\//.test(u.pathname)) return undefined;
    u.hostname = "media.discordapp.net";
    return u.href;
}

// FNV-1a, 32 bit: short and stable, so the same link gives the same key at every pass
function hash(text: string): string {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36);
}

const str = (v: unknown): string | undefined => typeof v === "string" && v ? v : undefined;
const num = (v: unknown): number | undefined => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : undefined;
const list = (v: unknown): any[] => Array.isArray(v) ? v : [];
const proxyOf = (o: any): string | undefined => str(o?.proxy_url ?? o?.proxyURL);
const typeOf = (o: any): string | undefined => str(o?.content_type ?? o?.contentType);
const clip = (v: unknown): string | undefined => str(v)?.trim().slice(0, MAX_TEXT) || undefined;
const isEmojiOrSticker = (u: URL) => FILE_HOSTS.has(u.hostname) && /^\/(emojis|stickers)\//.test(u.pathname);
const siteOf = (url: string) => parseUrl(url)?.hostname.replace(/^(www|m|mobile)\./, "") ?? "";

function lastSegment(url: string | undefined): string | undefined {
    const segment = parseUrl(url)?.pathname.split("/").pop();
    if (!segment) return undefined;
    try {
        return decodeURIComponent(segment).slice(0, MAX_NAME);
    } catch {
        return segment.slice(0, MAX_NAME);
    }
}

/** Kept only when it cannot be rebuilt from the item's own address. */
const keptProxy = (url: string, proxy: string | undefined) => proxy && proxy !== proxyFromCdn(url) ? proxy : undefined;

function fileKind(contentType: string | undefined, name: string, measured: boolean): Kind {
    const ct = (contentType ?? "").toLowerCase();
    const ext = name.includes(".") ? name.split(".").pop()!.toLowerCase() : "";
    let kind: Kind = "file";
    if (ct === "image/gif" || (!ct && ext === "gif")) kind = "gif";
    else if (ct.startsWith("image/") || (!ct && IMAGE_EXT.has(ext))) kind = "image";
    else if (ct.startsWith("video/") || (!ct && VIDEO_EXT.has(ext))) kind = "video";
    else if (ct.startsWith("audio/") || (!ct && AUDIO_EXT.has(ext))) kind = "audio";
    // an image Discord gave no dimensions to has no preview (SVG, HEIC...): it is listed as a file
    if ((kind === "image" || kind === "gif") && !measured) kind = "file";
    return kind;
}

const count = (text: string, char: string) => text.split(char).length - 1;

function trimLink(raw: string): string {
    while (raw) {
        const last = raw[raw.length - 1];
        if (".,;:!?*_~'\"".includes(last)) raw = raw.slice(0, -1);
        // a bracket with no partner inside the address closes a markdown link, it is not part of it
        else if (last === ")" && count(raw, ")") > count(raw, "(")) raw = raw.slice(0, -1);
        else if (last === "]" && count(raw, "]") > count(raw, "[")) raw = raw.slice(0, -1);
        else break;
    }
    return raw;
}

interface TextLink {
    url: string;
    id: string;
}

function contentLinks(content: string | undefined): TextLink[] {
    if (!content || !content.includes("http")) return [];
    const out: TextLink[] = [];
    const seen = new Set<string>();
    for (const match of content.matchAll(/https?:\/\/[^\s<>"`|\\^{}]+/gi)) {
        const url = trimLink(match[0]);
        const parsed = parseUrl(url);
        if (!parsed || !parsed.hostname.includes(".") || isEmojiOrSticker(parsed)) continue;
        const id = identity(url);
        if (seen.has(id)) continue;
        seen.add(id);
        out.push({ url, id });
        if (out.length >= MAX_LINKS) break;
    }
    return out;
}

/**
 * Which link of the text each embed stands for. The embed's address is often not the one that was
 * typed (youtu.be becomes youtube.com/watch), and without this the same link would be listed twice:
 * once bare, once with its title. Same address first; then, where the counts agree, in order: for
 * each site, and at last for the whole message. Bots are left out of that last step, because their
 * embeds need no link in the text. A link that finds no embed stays as a bare link: never lost.
 */
function pairEmbeds(embeds: any[], links: TextLink[], automated: boolean) {
    const owner = new Map<any, string>();
    const free = new Map(links.map(l => [l.id, l]));
    const claimed = new Set<string>();
    let orphans: any[] = [];

    for (const e of embeds) {
        const id = parseUrl(e.url) ? identity(e.url) : undefined;
        if (!id) continue;
        if (free.has(id)) {
            owner.set(e, id);
            free.delete(id);
            claimed.add(id);
        } else if (!claimed.has(id)) {
            orphans.push(e);
            // several embeds of one address (a post with four pictures) are one orphan
            claimed.add(id);
        }
    }

    const pairInOrder = (lonely: any[], candidates: TextLink[]) => {
        lonely.forEach((e, i) => {
            owner.set(e, candidates[i].id);
            free.delete(candidates[i].id);
        });
        orphans = orphans.filter(e => !lonely.includes(e));
    };

    for (const site of new Set(orphans.map(e => siteOf(e.url)))) {
        const lonely = orphans.filter(e => siteOf(e.url) === site);
        const candidates = [...free.values()].filter(l => siteOf(l.url) === site);
        if (lonely.length === candidates.length) pairInOrder(lonely, candidates);
    }
    if (!automated && orphans.length && orphans.length === free.size) pairInOrder(orphans, [...free.values()]);

    return { owner, free };
}

/** What the caller knows and the message may not say (updates are partial, history has no server id). */
export interface Fallback {
    channelId?: string;
    guildId?: string;
    authorId?: string;
    content?: string;
}

export function extractItems(message: any, fallback: Fallback = {}): Item[] {
    if (!message || typeof message.id !== "string" || !/^\d{15,20}$/.test(message.id)) return [];
    // only you see it, and it is gone at the next restart: nothing to go back to
    if ((message.flags ?? 0) & EPHEMERAL) return [];
    const channelId = message.channel_id ?? message.channelId ?? fallback.channelId;
    if (typeof channelId !== "string") return [];

    const base = {
        m: message.id as string,
        c: channelId,
        g: String(message.guild_id ?? message.guildId ?? fallback.guildId ?? "@me"),
        a: String(message.author?.id ?? fallback.authorId ?? ""),
        t: snowflakeTime(message.id),
    };
    const prefix = padId(message.id) + ":";
    const deleted = message.deleted === true;
    const automated = !!(message.author?.bot || message.webhook_id || message.webhookId);

    const out: Item[] = [];
    /** addresses and file fingerprints that already became an item */
    const taken = new Set<string>();

    const add = (kind: Kind, suffix: string, marks: string[], fields: Partial<Item>, forwarded: boolean) => {
        if (marks.some(mark => taken.has(mark))) return;
        for (const mark of marks) taken.add(mark);
        const item = { key: prefix + suffix, ...base, v: viewOf(kind), k: kind, size: 0 } as Item;
        // no undefined fields: they would be written into every record
        for (const [field, value] of Object.entries(fields)) {
            if (value !== undefined) (item as any)[field] = value;
        }
        if (deleted) item.del = 1;
        if (forwarded) item.fwd = 1;
        out.push(item);
    };

    const scanAttachments = (attachments: unknown, forwarded: boolean) => {
        for (const a of list(attachments)) {
            const parsed = parseUrl(a?.url);
            if (!parsed || isEmojiOrSticker(parsed)) continue;
            const name = String(a.filename ?? a.name ?? lastSegment(a.url) ?? "file").slice(0, MAX_NAME);
            const size = num(a.size) ?? 0;
            const w = num(a.width);
            const h = num(a.height);
            const ct = typeOf(a);
            const id = identity(a.url);
            const marks = [id];
            // the same file attached twice has two ids and two addresses: name, weight and shape tell
            if (size) marks.push(`file:${name}:${size}:${w ?? 0}x${h ?? 0}`);
            add(fileKind(ct, name, !!w && !!h), typeof a.id === "string" ? a.id : hash(id), marks, {
                url: a.url,
                px: keptProxy(a.url, proxyOf(a)),
                name,
                size,
                w,
                h,
                ct,
                sp: a.spoiler || name.startsWith("SPOILER_") ? 1 : undefined,
            }, forwarded);
        }
    };

    const scanEmbeds = (embeds: any[], owner: Map<any, string>, forwarded: boolean) => {
        for (const e of embeds) {
            const link = parseUrl(e.url) ? e.url as string : undefined;
            const still = e.image ?? e.thumbnail;
            const { video } = e;
            const provider = String(e.provider?.name ?? "").toLowerCase();
            const title = clip(e.rawTitle ?? e.title ?? e.author?.name);
            let kind: Kind;
            let fields: Partial<Item>;

            if (e.type === "gifv" || (e.type === "video" && gifProviders.some(p => provider.includes(p)))) {
                kind = "gif";
                fields = {
                    url: link ?? str(video?.url),
                    px: proxyOf(e.thumbnail),
                    src: proxyOf(video),
                    w: num(video?.width ?? e.thumbnail?.width),
                    h: num(video?.height ?? e.thumbnail?.height),
                    title,
                };
            } else if (e.type === "image" || (!link && str(still?.url) && !proxyOf(video))) {
                // a link to a picture, or the picture of a bot's embed that links nowhere
                const url = str(still?.url) ?? link;
                kind = isGifUrl(url) || typeOf(still) === "image/gif" ? "gif" : "image";
                fields = { url, px: proxyOf(still), w: num(still?.width), h: num(still?.height), ct: typeOf(still), name: lastSegment(url) };
            } else if (proxyOf(video) && (e.type === "video" || !link)) {
                // a video file Discord plays itself; players of other sites (YouTube...) have no proxied video and stay links
                kind = "video";
                fields = {
                    url: str(video.url) ?? link,
                    px: proxyOf(e.thumbnail),
                    src: proxyOf(video),
                    w: num(video.width),
                    h: num(video.height),
                    ct: typeOf(video),
                    title,
                    name: lastSegment(str(video.url)),
                };
            } else if (link) {
                kind = "link";
                fields = { url: link, px: proxyOf(e.thumbnail ?? e.image), title };
            } else {
                continue;
            }

            const parsed = parseUrl(fields.url);
            if (!parsed || isEmojiOrSticker(parsed)) continue;
            const url = fields.url!;
            fields.px = keptProxy(url, fields.px);
            fields.host = siteOf(link ?? url).slice(0, MAX_NAME) || undefined;
            const mediaId = identity(url);
            // keyed by the link of the text it stands for: it then replaces the bare link saved before the embed arrived
            const id = owner.get(e) ?? (link ? identity(link) : mediaId);
            add(kind, hash(id), [id, mediaId], fields, forwarded);
        }
    };

    // bot messages made of components: galleries, thumbnails and files carry their media here
    const scanComponents = (node: any, forwarded: boolean, depth = 0) => {
        if (!node || typeof node !== "object" || depth > 6) return;
        if (Array.isArray(node)) {
            for (const child of node) scanComponents(child, forwarded, depth + 1);
            return;
        }
        for (const media of [node.media, node.file]) {
            const parsed = parseUrl(media?.url);
            if (!parsed || isEmojiOrSticker(parsed)) continue;
            const name = String(node.name ?? lastSegment(media.url) ?? "file").slice(0, MAX_NAME);
            const w = num(media.width);
            const h = num(media.height);
            const ct = typeOf(media);
            const id = identity(media.url);
            add(fileKind(ct, name, !!w && !!h), hash(id), [id], {
                url: media.url,
                px: keptProxy(media.url, proxyOf(media)),
                name,
                size: num(node.size) ?? 0,
                w,
                h,
                ct,
                sp: node.spoiler ? 1 : undefined,
            }, forwarded);
        }
        scanComponents(node.components, forwarded, depth + 1);
        scanComponents(node.items, forwarded, depth + 1);
        scanComponents(node.accessory, forwarded, depth + 1);
    };

    const scan = (part: any, content: string | undefined, forwarded: boolean) => {
        scanAttachments(part.attachments, forwarded);
        const embeds = list(part.embeds).filter(e => e && typeof e === "object");
        const { owner, free } = pairEmbeds(embeds, contentLinks(content), automated);
        scanEmbeds(embeds, owner, forwarded);
        scanComponents(part.components, forwarded);
        for (const link of free.values()) {
            add("link", hash(link.id), [link.id], { url: link.url, host: siteOf(link.url).slice(0, MAX_NAME) || undefined }, forwarded);
        }
    };

    scan(message, str(message.content) ?? fallback.content, false);
    // a forwarded message carries what it forwards in a snapshot; stickers and emoji are never read
    for (const snapshot of list(message.message_snapshots ?? message.messageSnapshots)) {
        if (snapshot?.message && typeof snapshot.message === "object") scan(snapshot.message, str(snapshot.message.content), true);
    }

    return out;
}

/** Cheap test run on every message before anything else: most messages carry nothing. */
export function mayHaveItems(message: any): boolean {
    return !!(
        message?.attachments?.length
        || message?.embeds?.length
        || message?.message_snapshots?.length
        || message?.messageSnapshots?.length
        || message?.components?.length
        || (typeof message?.content === "string" && message.content.includes("http"))
    );
}
