/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifMaker plugin (src/equicordplugins/gifMaker/utils/contextMenu.ts and
// utils/gifPicker.ts, GPL-3.0-or-later). Changes: the two files merged, lodash.clamp replaced by Math.

import { DEFAULT_OPTIONS } from "./types";

export const MEDIA_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif", "video/mp4", "video/webm", "video/quicktime"];
export const MEDIA_EXT_RE = /\.(png|jpe?g|webp|gif|mp4|webm|mov)([?#]|$)/i;
export const VIDEO_EXT_RE = /\.(mp4|webm|mov)([?#]|$)/i;
const GIF_EXT_RE = /\.gif([?#]|$)/i;

export interface MediaInfo {
    url: string;
    isVideo: boolean;
    sourceWidth?: number;
    sourceHeight?: number;
}

interface MediaAttachment {
    content_type?: string;
    proxy_url?: string;
    url?: string;
    width?: number;
    height?: number;
}

interface MediaEmbed {
    url?: string;
    video?: { proxyURL?: string; url?: string; width?: number; height?: number; };
    image?: { proxyURL?: string; url?: string; width?: number; height?: number; };
    thumbnail?: { proxyURL?: string; url?: string; width?: number; height?: number; };
}

interface MediaMessage {
    content?: string;
    attachments?: MediaAttachment[];
    embeds?: MediaEmbed[];
}

/** The media a message or image context menu was opened on, or null when there is none the maker can use. */
export function getMediaInfo(props: Record<string, unknown>): MediaInfo | null {
    const msg = props.message as MediaMessage | undefined;

    const directAttachment = props.attachment as MediaAttachment | undefined;
    if (directAttachment?.proxy_url && MEDIA_TYPES.some(t => directAttachment.content_type?.startsWith(t))) {
        return {
            url: directAttachment.proxy_url ?? directAttachment.url,
            isVideo: directAttachment.content_type?.startsWith("video/") && !GIF_EXT_RE.test(directAttachment.proxy_url ?? directAttachment.url ?? "") || false,
            sourceWidth: directAttachment.width,
            sourceHeight: directAttachment.height
        };
    }

    const msgAttachment = msg?.attachments?.find(a => MEDIA_TYPES.some(t => a.content_type?.startsWith(t)));
    if (msgAttachment?.proxy_url) {
        return {
            url: msgAttachment.proxy_url ?? msgAttachment.url,
            isVideo: msgAttachment.content_type?.startsWith("video/") && !GIF_EXT_RE.test(msgAttachment.proxy_url ?? msgAttachment.url ?? "") || false,
            sourceWidth: msgAttachment.width,
            sourceHeight: msgAttachment.height
        };
    }

    const contentUrl = msg?.content?.match(/\bhttps?:\/\/\S+?\.gif(?:[?#][^\s.,;:!?)\]}"'»]*)?(?=$|\s|[,;:!?)\]}>"'»]|\.(?=\s|$))/i)?.[0];
    if (contentUrl) {
        return { url: contentUrl, isVideo: false };
    }
    if (msg?.embeds) {
        for (const embed of msg.embeds) {
            const i = embed?.image ?? embed?.thumbnail;
            const iurl = i?.proxyURL ?? i?.url;
            const gifUrl = [embed.url, iurl].find(u => u && GIF_EXT_RE.test(u));
            if (gifUrl) {
                return { url: gifUrl, isVideo: false, sourceWidth: i?.width, sourceHeight: i?.height };
            }
            const v = embed?.video;
            if (v?.proxyURL || v?.url) {
                return { url: v.proxyURL ?? (v.url || ""), isVideo: true, sourceWidth: v.width, sourceHeight: v.height };
            }
            if (iurl) {
                return { url: iurl, isVideo: false, sourceWidth: i?.width, sourceHeight: i?.height };
            }
        }
    }

    const linkUrl = (props.itemHref ?? props.itemSrc ?? props.src) as string | undefined;
    if (linkUrl && MEDIA_EXT_RE.test(linkUrl)) {
        return {
            url: linkUrl,
            isVideo: VIDEO_EXT_RE.test(linkUrl)
        };
    }

    return null;
}

export function clamp(val: number, min: number, max: number, fallback: number): number {
    return Math.min(max, Math.max(min, val || fallback));
}

export function getInitialSize(
    maxW: number,
    maxH: number,
    sourceWidth?: number,
    sourceHeight?: number,
    storedWidth?: number,
    storedHeight?: number
): [number, number] {
    if (sourceWidth && sourceHeight) {
        if (sourceWidth <= maxW && sourceHeight <= maxH) {
            return [sourceWidth, sourceHeight];
        }
        const scale = Math.min(maxW / sourceWidth, maxH / sourceHeight);
        return [Math.round(sourceWidth * scale), Math.round(sourceHeight * scale)];
    }
    return [storedWidth ?? DEFAULT_OPTIONS.width, storedHeight ?? DEFAULT_OPTIONS.height];
}

// ---- URLs of GIF picker items

const URL_KEYWORDS = ["url", "src", "proxy"];
const URL_CONTAINER_KEYS = ["gif", "media", "image", "video", "thumbnail", "preview", "result", "item"];

export function normalizeUrl(url: string) {
    return url.startsWith("//") ? `https:${url}` : url;
}

function looksLikeUrl(value: string) {
    return value.startsWith("http://") || value.startsWith("https://") || value.startsWith("//");
}

export function collectCandidateUrls(source: unknown, depth = 0, out = new Set<string>()) {
    if (!source || depth > 2) return out;

    if (typeof source === "string") {
        if (looksLikeUrl(source)) out.add(normalizeUrl(source));
        return out;
    }

    if (Array.isArray(source)) {
        for (const entry of source) collectCandidateUrls(entry, depth + 1, out);
        return out;
    }

    if (typeof source !== "object") return out;

    for (const [key, value] of Object.entries(source as Record<string, unknown>)) {
        const keyLower = key.toLowerCase();

        if (typeof value === "string") {
            if (looksLikeUrl(value) && URL_KEYWORDS.some(keyword => keyLower.includes(keyword))) {
                out.add(normalizeUrl(value));
            }
            continue;
        }

        if (value && typeof value === "object" && URL_CONTAINER_KEYS.some(keyword => keyLower.includes(keyword))) {
            collectCandidateUrls(value, depth + 1, out);
        }
    }

    return out;
}

function scoreUrl(url: string) {
    const { host } = new URL(url);

    let score = 0;
    if (host.endsWith("discordapp.net") || host.endsWith("discordapp.com")) score += 100;
    if (host.includes("images-ext")) score += 20;
    if (host.includes("media.discordapp.net") || host.includes("cdn.discordapp.com")) score += 10;
    if (host.endsWith("klipy.com")) score += 5;
    if (host.endsWith("tenor.com")) score += 5;

    return score;
}

function mediaExtScore(url: string) {
    const path = url.split(/[?#]/, 1)[0].toLowerCase();
    if (/\.(gif|webp|mp4|webm|m4v)$/.test(path)) return 2;
    if (/\.(png|jpe?g)$/.test(path)) return 1;
    return 0;
}

export function orderCandidateUrls(preferred: string | null, candidates: Set<string>) {
    return Array.from(candidates).sort((a, b) =>
        mediaExtScore(b) - mediaExtScore(a) ||
        (a === preferred ? -1 : b === preferred ? 1 : 0) ||
        scoreUrl(b) - scoreUrl(a)
    );
}

export function isLikelyVideoUrl(url: string) {
    return /\.(webm|mp4|m4v)(\?|$)/i.test(url);
}

export function ensureGifUrl(url: string): string {
    if (/\.gif(\?|$)/i.test(url)) return url;

    const parsed = new URL(url);
    const host = parsed.hostname;

    // verified against the live CDNs (2026-10): tenor ignores the filename and picks the
    // format by the id segment's suffix key (mp4 "Po" -> gif "d", thumbnail "P1" -> "AM");
    // giphy ids are the last dash-separated group of the page path (i.giphy.com/<id>.gif)
    if (host.includes("tenor.com")) {
        const segs = parsed.pathname.split("/").filter(Boolean);
        const file = segs[segs.length - 1];
        if (!file || !/\.mp4$/i.test(file)) return url;

        const id = segs[segs.length - 2];
        const gifId = id.replace(/Po$/, "d").replace(/P1$/, "AM");
        if (gifId === id) return url;

        segs[segs.length - 2] = gifId;
        segs[segs.length - 1] = file.replace(/\.mp4$/i, ".gif");
        parsed.pathname = "/" + segs.join("/");
        return parsed.href;
    }

    if (host.includes("giphy.com")) {
        const last = parsed.pathname.split("/").filter(Boolean).pop();
        const gifId = last?.split("-").pop() ?? "";
        if (/^[A-Za-z0-9]{10,}$/.test(gifId)) return `https://i.giphy.com/${gifId}.gif`;
        return url;
    }

    return url;
}

export function stripDiscordFormatParam(url: string): string {
    const parsed = new URL(url);
    if (/discord(app)?\.(com|net|gg)/i.test(parsed.hostname)) {
        parsed.searchParams.delete("format");
        parsed.searchParams.delete("animated");
        parsed.searchParams.delete("width");
        parsed.searchParams.delete("height");
    }
    return parsed.href;
}
