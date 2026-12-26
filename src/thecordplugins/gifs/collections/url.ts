/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// URL helpers adapted from Equicord's GifCollections plugin
// (src/equicordplugins/gifCollections/utils/{cleanUrl,getUrlExtension,getFormat,isAudio,uuidv4}.ts, GPL-3.0-or-later).

import { Format } from "../types";

const videoExtensions = ["mp4", "ogg", "webm", "avi", "wmv", "flv", "mov", "mkv", "m4v"];
const audioExtensions = ["mp3", "wav", "ogg", "aac", "m4a", "wma", "flac"];

/** Same URL without query string (strips Discord's expiring CDN parameters). */
export function cleanUrl(url: string): string {
    try {
        const u = new URL(url);
        u.search = "";
        return u.href;
    } catch {
        return url;
    }
}

export function getUrlExtension(url: string): string | undefined {
    if (!url.startsWith("https:")) url = "https:" + url;
    try {
        return new URL(url).pathname.split(".").pop()?.toLowerCase();
    } catch {
        return undefined;
    }
}

export function getFormat(url: string): Format {
    const extension = getUrlExtension(url);
    return extension != null && videoExtensions.includes(extension) ? Format.VIDEO : Format.IMAGE;
}

export function isAudio(url: string): boolean {
    const extension = getUrlExtension(url);
    return !!extension && audioExtensions.includes(extension);
}

export function isGifUrl(url?: string | null): boolean {
    return !!url && getUrlExtension(cleanUrl(url)) === "gif";
}

export function uuidv4(prefix: string): string {
    return `${prefix}${crypto.randomUUID()}`;
}
