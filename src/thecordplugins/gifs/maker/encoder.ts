/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifMaker plugin (src/equicordplugins/gifMaker/utils/encoder.ts, GPL-3.0-or-later).
// Changes: animated GIFs are decoded with the browser's ImageDecoder (WebCodecs) instead of gifuct-js,
// which this repository does not ship; the media download goes through this plugin's native.ts
// (VencordNative.pluginHelpers.Gifs) and falls back to a renderer fetch.

import { sleep } from "@utils/misc";
import type { PluginNative } from "@utils/types";
import { applyPalette, GIFEncoder, quantize } from "gifenc";

import { CAPTIONS, getCaptionHeight } from "./captions";
import { stripDiscordFormatParam } from "./media";
import type { GifMakerOptions } from "./types";

const MAX_FRAMES = 200;
const INTERNAL_FPS = 30;
const PALETTE_COLORS = 255;
const FETCH_TIMEOUT_MS = 30_000;

const ALLOWED_MEDIA_HOSTS = new Set([
    "cdn.discordapp.com",
    "images-ext-1.discordapp.net",
    "images-ext-2.discordapp.net",
    "media.discordapp.net",
    "media.tenor.com",
    "tenor.com",
    "static.klipy.com",
    "media.giphy.com",
    "media0.giphy.com",
    "media1.giphy.com",
    "media2.giphy.com",
    "media3.giphy.com",
    "media4.giphy.com",
]);

const Native = VencordNative.pluginHelpers.Gifs as PluginNative<typeof import("../native")> | undefined;

const blobUrlMap = new WeakMap<HTMLElement, string>();

function isDiscordCdnUrl(url: string): boolean {
    try {
        return ALLOWED_MEDIA_HOSTS.has(new URL(url).hostname);
    } catch {
        return false;
    }
}

/** Bytes and content type of a media file: main process first (no CORS, no CSP), renderer fetch otherwise. */
async function fetchMediaBytes(url: string): Promise<{ data: ArrayBuffer; type: string; }> {
    if (Native?.fetchMedia) {
        try {
            const result = await Native.fetchMedia(url);
            if (result?.data) return result;
        } catch { /* fall back to the renderer */ }
    }
    const res = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (!res.ok) throw new Error(`fetch failed: ${res.status}`);
    return { data: await res.arrayBuffer(), type: res.headers.get("content-type") ?? "" };
}

async function fetchFullGifBytes(url: string): Promise<Uint8Array> {
    const { data } = await fetchMediaBytes(resolveMediaUrl(url));
    return new Uint8Array(data);
}

async function getMediaBlobUrl(url: string): Promise<string> {
    const { data, type } = await fetchMediaBytes(url);
    return URL.createObjectURL(new Blob([data], { type }));
}

const mediaProxyParser = /^https:\/\/(?:images-ext-\d+|cdn)\.discord(?:app|cdn)\.net\/external\/[^/]+\/(?<protocol>https?)\/(?<rest>.+)$/i;

function resolveMediaUrl(url: string): string {
    const normalized = url.startsWith("//") ? `https:${url}` : url;
    const stripped = stripDiscordFormatParam(normalized);
    const match = stripped.match(mediaProxyParser);
    if (match?.groups) {
        const { protocol, rest } = match.groups;
        return `${decodeURIComponent(protocol)}://${decodeURIComponent(rest)}`;
    }
    return stripped;
}

export function cleanupBlobUrl(el: HTMLElement) {
    const blobUrl = blobUrlMap.get(el);
    if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
        blobUrlMap.delete(el);
    }
}

export function loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
        img.crossOrigin = "anonymous";

        const resolved = resolveMediaUrl(url);
        if (isDiscordCdnUrl(resolved)) {
            getMediaBlobUrl(resolved).then(blobUrl => {
                blobUrlMap.set(img, blobUrl);
                img.src = blobUrl;
            }).catch(reject);
        } else {
            img.src = resolved;
        }
    });
}

function createVideoElement(src: string): Promise<HTMLVideoElement> {
    return new Promise((resolve, reject) => {
        const v = document.createElement("video");
        v.preload = "auto";
        v.muted = true;
        v.crossOrigin = "anonymous";
        // mount offscreen in the document: chromium skips frame presentation for
        // elements never attached or offscreen, so rvfc/waiting on frames hangs (crbug 40727525)
        v.setAttribute("style", "position:fixed;left:-99999px;top:0;width:1px;height:1px;pointer-events:none;");
        document.body.append(v);

        const timer = setTimeout(() => {
            v.remove();
            reject(new Error("Video load timed out"));
        }, 60_000);

        v.addEventListener("loadedmetadata", () => {
            clearTimeout(timer);
            const { duration, videoWidth, videoHeight } = v;
            if (!isFinite(duration) || duration <= 0 || !videoWidth || !videoHeight) {
                v.remove();
                reject(new Error(`Invalid video: duration=${duration} w=${videoWidth} h=${videoHeight}`));
                return;
            }
            resolve(v);
        }, { once: true });

        v.addEventListener("error", () => {
            clearTimeout(timer);
            v.remove();
            reject(new Error(`Video load failed: ${src} (code=${v.error?.code})`));
        }, { once: true });

        v.src = src;
        v.load();
    });
}

export function loadVideo(url: string): Promise<HTMLVideoElement> {
    const resolved = resolveMediaUrl(url);
    if (isDiscordCdnUrl(resolved)) {
        return getMediaBlobUrl(resolved).then(blobUrl =>
            createVideoElement(blobUrl).then(video => {
                blobUrlMap.set(video, blobUrl);
                return video;
            })
        );
    }
    return createVideoElement(resolved);
}

async function waitForMediaTime(video: HTMLVideoElement, t: number, isCancelled?: () => boolean): Promise<void> {
    // poll playback position instead of presented frames: drawImage reads the
    // decoder's current frame, which never needs compositing (see createVideoElement)
    while (true) {
        if (video.error) throw new Error(`Video failed while playing (code=${video.error.code})`);
        if (isCancelled?.()) throw new Error("Video capture timed out");
        if (video.ended || video.currentTime >= t) return;
        await sleep(15);
    }
}

async function encodeFrames(
    width: number,
    height: number,
    options: GifMakerOptions,
    frameCount: number,
    drawFrame: (ctx: CanvasRenderingContext2D, i: number) => void | Promise<void>,
    delays?: number[],
): Promise<Blob> {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return new Blob();
    const captionHeight = getCaptionHeight(ctx, width, options);
    const gifHeight = height + captionHeight;
    canvas.width = width;
    canvas.height = gifHeight;

    const defaultDelay = Math.round(1000 / INTERNAL_FPS);

    const frameData: Uint8ClampedArray[] = [];
    for (let i = 0; i < frameCount; i++) {
        ctx.clearRect(0, 0, width, gifHeight);

        ctx.save();
        ctx.translate(0, captionHeight);
        await drawFrame(ctx, i);
        ctx.restore();

        const caption = CAPTIONS.find(c => c.type === options.captionMode);
        if (caption) {
            ctx.save();
            caption.render(ctx, width, captionHeight > 0 ? captionHeight : height, options);
            ctx.restore();
        }

        frameData.push(ctx.getImageData(0, 0, width, gifHeight).data);
        if (i % 20 === 19) await sleep(0);
    }

    // palette from up to 32 evenly spaced frames; the full set doubles peak memory
    const frameLen = width * gifHeight * 4;
    const sampleCount = Math.min(frameCount, 32);
    const samples = new Uint8ClampedArray(sampleCount * frameLen);
    for (let i = 0; i < sampleCount; i++) {
        samples.set(frameData[Math.floor((i * frameCount) / sampleCount)], i * frameLen);
    }

    const palette = quantize(samples, PALETTE_COLORS);
    const gif = GIFEncoder();

    for (let i = 0; i < frameCount; i++) {
        const index = applyPalette(frameData[i], palette);
        gif.writeFrame(index, width, gifHeight, {
            delay: delays ? delays[i] : defaultDelay,
            palette: i === 0 ? palette : undefined,
        });
        if (i % 20 === 19) await sleep(0);
    }

    gif.finish();
    const bytes = gif.bytesView();
    return new Blob([new Uint8Array(bytes.buffer as ArrayBuffer, bytes.byteOffset, bytes.byteLength)], { type: "image/gif" });
}

async function createGifFromImage(url: string, options: GifMakerOptions): Promise<Blob> {
    const img = await loadImage(url);
    try {
        return await encodeFrames(options.width, options.height, options, 1, ctx => {
            ctx.drawImage(img, 0, 0, options.width, options.height);
        });
    } finally {
        cleanupBlobUrl(img);
    }
}

async function createGifFromVideo(url: string, options: GifMakerOptions): Promise<Blob> {
    const video = await loadVideo(url);
    try {
        const { duration } = video;
        const frameCount = Math.max(1, Math.min(
            Math.floor(duration * INTERNAL_FPS),
            MAX_FRAMES
        ));

        const interval = duration / frameCount;
        const delay = Math.round(interval * 1000);
        const delays = new Array(frameCount).fill(delay);

        // seeking throws MEDIA_ERR_DECODE on discord's gif->mp4 transcodes; play through once and sample rendered frames
        const rate = Math.min(16, Math.max(1, duration / 8));
        video.playbackRate = rate;
        let captureTimer: ReturnType<typeof setTimeout> | undefined;
        let cancelled = false;
        let rejectCapture: (err: Error) => void = () => { };
        const captureTimeout = new Promise<never>((_, reject) => { rejectCapture = reject; });
        const captureFail = () => {
            cancelled = true;
            rejectCapture(new Error("Video capture timed out"));
        };
        // encodes can outlast playback, so re-arm the deadline after each sampled frame
        const bumpDeadline = (ms: number) => {
            clearTimeout(captureTimer);
            captureTimer = setTimeout(captureFail, ms);
        };
        bumpDeadline(Math.max(30_000, (duration / rate) * 1000 + 15_000));
        try {
            return await Promise.race([
                (async () => {
                    await video.play();
                    // wait for the first decoded frame so frame 0 isn't blank
                    await waitForMediaTime(video, 0.01, () => cancelled);
                    return encodeFrames(options.width, options.height, options, frameCount, async (ctx, i) => {
                        if (cancelled) throw new Error("Video capture timed out");
                        await waitForMediaTime(video, i * interval, () => cancelled);
                        ctx.drawImage(video, 0, 0, options.width, options.height);
                        bumpDeadline(30_000);
                    }, delays);
                })(),
                captureTimeout,
            ]);
        } finally {
            clearTimeout(captureTimer);
            video.pause();
            video.remove();
        }
    } finally {
        cleanupBlobUrl(video);
    }
}

function hasExt(url: string, ext: string): boolean {
    try {
        return new URL(resolveMediaUrl(url)).pathname.toLowerCase().endsWith(ext);
    } catch {
        return url.toLowerCase().endsWith(ext);
    }
}

export async function createGif(url: string, isVideo: boolean, options: GifMakerOptions): Promise<Blob> {
    if (isVideo) return createGifFromVideo(url, options);
    if (hasExt(url, ".gif") || hasExt(url, ".webp")) {
        try {
            return await createGifFromAnimatedImage(url, options);
        } catch (err) {
            if (!(err instanceof Error) || err.message !== "No animated frames found") {
                throw err;
            }
        }
    }
    return createGifFromImage(url, options);
}

function sniffType(bytes: Uint8Array): string | null {
    // mp4 boxes start with a size then "ftyp"; extension-based routing lies when klipy serves mp4 as .gif
    if (bytes.length >= 12 && bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) return "video/mp4";
    if (bytes.length >= 6 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return "image/gif";
    if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
        && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "image/webp";
    if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
    return null;
}

type DecodedFrame = { duration: number | null; close(): void; } & CanvasImageSource;

interface ImageDecoderInstance {
    tracks: { ready: Promise<void>; selectedTrack?: { frameCount: number; }; };
    decode(options: { frameIndex: number; }): Promise<{ image: DecodedFrame; }>;
    close(): void;
}

function getImageDecoderCtor(): (new (init: { data: Uint8Array; type: string; }) => ImageDecoderInstance) | undefined {
    const ctor: unknown = (globalThis as { ImageDecoder?: unknown; }).ImageDecoder;
    return typeof ctor === "function"
        ? ctor as new (init: { data: Uint8Array; type: string; }) => ImageDecoderInstance
        : undefined;
}

/** Animated GIF or WebP: the browser decoder gives full, already composited frames. */
async function createGifFromDecodableImage(bytes: Uint8Array, type: string, options: GifMakerOptions): Promise<Blob> {
    const Decoder = getImageDecoderCtor();
    if (!Decoder) throw new Error("Unsupported animated image format");
    const decoder = new Decoder({ data: bytes, type });
    try {
        await decoder.tracks.ready;
        const count = Math.min(decoder.tracks.selectedTrack?.frameCount ?? 0, MAX_FRAMES);
        if (count <= 1) throw new Error("No animated frames found");
        const delays: number[] = [];
        // decode one frame at a time inside the draw callback; holding every decoded
        // frame at once can exceed memory on large sources (200 frames = full bitmaps)
        return await encodeFrames(
            options.width, options.height, options, count,
            async (ctx, i) => {
                const frame = (await decoder.decode({ frameIndex: i })).image;
                delays.push(Math.round((frame.duration || 33_333) / 1000)); // VideoFrame.duration is microseconds
                try {
                    ctx.drawImage(frame, 0, 0, options.width, options.height);
                } finally {
                    frame.close();
                }
            },
            delays
        );
    } finally {
        decoder.close();
    }
}

async function createGifFromAnimatedImage(url: string, options: GifMakerOptions): Promise<Blob> {
    const bytes = await fetchFullGifBytes(url);
    const type = sniffType(bytes);
    if (type === "video/mp4") {
        // play the already-downloaded bytes instead of re-downloading
        const blobUrl = URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer], { type: "video/mp4" }));
        try {
            return await createGifFromVideo(blobUrl, options);
        } finally {
            URL.revokeObjectURL(blobUrl);
        }
    }
    if (!type || type === "image/png") throw new Error("No animated frames found");
    return createGifFromDecodableImage(bytes, type, options);
}
