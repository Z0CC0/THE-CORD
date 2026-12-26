/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Downloads the media the GIF maker works on, in the main process so CORS
 * and the page's CSP don't matter (Equicord's GifMaker ships the same kind of
 * helper; this one is written from scratch). Only the media hosts the maker
 * accepts are allowed, and only files up to MAX_BYTES.
 */

const ALLOWED_HOST = /(^|\.)(discordapp\.com|discordapp\.net|discord\.com|tenor\.com|giphy\.com|klipy\.com)$/i;
const MAX_BYTES = 50 * 1024 * 1024;

export async function fetchMedia(_: unknown, url: string): Promise<{ data: ArrayBuffer; type: string; } | null> {
    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        return null;
    }
    if (parsed.protocol !== "https:" || !ALLOWED_HOST.test(parsed.hostname)) return null;

    try {
        const res = await fetch(parsed, { signal: AbortSignal.timeout(30_000) });
        if (!res.ok) return null;
        if (Number(res.headers.get("content-length") ?? 0) > MAX_BYTES) return null;

        const data = await res.arrayBuffer();
        if (data.byteLength > MAX_BYTES) return null;
        return { data, type: res.headers.get("content-type") ?? "application/octet-stream" };
    } catch {
        return null;
    }
}
