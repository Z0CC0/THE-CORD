/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The sums of Comprimi: size budget, bitrate, resolution, quality. Pure functions, no imports, so they can be
// run and checked outside Discord.

export const MIB = 1024 * 1024;

/** Used when Discord's own limit cannot be read and the user set none. */
export const FALLBACK_LIMIT = 10 * MIB;

/**
 * The target stays this far under the limit, which is a wall. Video encoders go over the bitrate they are
 * given (4 to 9% measured on ordinary footage with a hardware H.264 encoder, 10% on pure noise), so videos
 * aim that much lower rather than pay for a second encode; an image is measured after every encode, so it
 * only needs a hair.
 */
export const SAFETY_VIDEO = 0.1;
export const SAFETY_IMAGE = 0.02;

/** Short side of the frame, in the order they are tried. The video's own size comes first. */
export const LADDER = [1080, 720, 480, 360];

/**
 * Bits per pixel per frame. Under STEP the next size down looks better. Under FLOOR the picture is mush and
 * the encoder stops following its bitrate (measured: on target at 0.029, 18% over at 0.022), so a copy that
 * would need less is refused before any work is done.
 */
export const BPP_STEP = 0.05;
export const BPP_FLOOR = 0.03;
/** More than this is wasted, and some encoders refuse a bitrate that high for a small frame. */
export const BPP_CAP = 0.35;

// ---- kinds of file

export type Kind = "video" | "image" | "gif" | "other";

const VIDEO_EXT = /\.(?:mp4|m4v|mov|mkv|webm|ts|m2ts|mts)$/i;
const IMAGE_EXT = /\.(?:png|jpe?g|jfif|webp|bmp|avif)$/i;
const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/bmp", "image/avif"];

/** What a file is, from its type and name. A GIF is its own kind: it is never re-encoded. */
export function kindOf(name: string, type: string): Kind {
    const mime = (type || "").toLowerCase();
    if (mime === "image/gif" || /\.gif$/i.test(name)) return "gif";
    if (IMAGE_TYPES.includes(mime)) return "image";
    if (mime.startsWith("video/")) return "video";
    // no type at all (some drags from other programs): the name decides
    if (!mime || mime === "application/octet-stream") {
        if (VIDEO_EXT.test(name)) return "video";
        if (IMAGE_EXT.test(name)) return "image";
    }
    return "other";
}

export const canShrink = (kind: Kind) => kind === "video" || kind === "image";

function ascii(head: Uint8Array, at: number, text: string): boolean {
    if (at + text.length > head.length) return false;
    for (let i = 0; i < text.length; i++) if (head[at + i] !== text.charCodeAt(i)) return false;
    return true;
}

/**
 * Whether an image moves, from its first bytes: APNG (an acTL chunk before the pixels), animated WebP (the
 * animation flag of the VP8X header), AVIF sequence (the avis brand). A canvas would keep one frame only.
 */
export function sniffAnimated(head: Uint8Array): boolean {
    // PNG: 8 bytes of signature, then chunks of length(4) type(4) data crc(4)
    if (head.length >= 16 && head[0] === 0x89 && ascii(head, 1, "PNG")) {
        let at = 8;
        while (at + 8 <= head.length) {
            const length = ((head[at] << 24) | (head[at + 1] << 16) | (head[at + 2] << 8) | head[at + 3]) >>> 0;
            if (ascii(head, at + 4, "acTL")) return true;
            if (ascii(head, at + 4, "IDAT")) return false;
            at += 12 + length;
        }
        return false;
    }
    if (ascii(head, 0, "RIFF") && ascii(head, 8, "WEBP")) {
        return ascii(head, 12, "VP8X") && head.length > 20 && (head[20] & 0x02) !== 0;
    }
    if (ascii(head, 4, "ftyp")) {
        const size = Math.min(head.length, ((head[0] << 24) | (head[1] << 16) | (head[2] << 8) | head[3]) >>> 0);
        for (let at = 8; at + 4 <= size; at += 4) if (ascii(head, at, "avis")) return true;
    }
    return false;
}

// ---- texts

/** Sizes the way Discord writes them: its "10 MB" is 10 × 1024 × 1024 bytes. */
export function formatBytes(bytes: number): string {
    if (bytes >= 1024 * MIB) return `${(bytes / (1024 * MIB)).toFixed(2)} GB`;
    if (bytes >= MIB) {
        const mb = bytes / MIB;
        return `${mb >= 100 ? mb.toFixed(0) : mb.toFixed(1).replace(/\.0$/, "")} MB`;
    }
    if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${Math.round(bytes)} B`;
}

/** 75 -> "1:15", 7200 -> "2:00:00". */
export function formatDuration(seconds: number): string {
    const s = Math.max(0, Math.round(seconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const pad = (n: number) => String(n).padStart(2, "0");
    return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}

/** "clip.mov" + "mp4" -> "clip.mp4". */
export function renamed(name: string, ext: string): string {
    const dot = name.lastIndexOf(".");
    return `${dot > 0 ? name.slice(0, dot) : name}.${ext}`;
}

// ---- budget

/** The size to aim for. `shrink` under 1 is the second try, after a result that came out too big. */
export function budgetBytes(limit: number, safety: number, shrink = 1): number {
    return Math.floor(limit * (1 - safety) * shrink);
}

/** After a result over the limit: how much smaller the next budget is. Never less than a tenth off. */
export function retryShrink(limit: number, actualBytes: number, previousShrink = 1): number {
    return previousShrink * Math.min(0.9, (limit * (1 - SAFETY_VIDEO)) / actualBytes * 0.95);
}

/**
 * What the MP4 itself costs besides sound and picture: the tables that say where every frame and every
 * packet of sound sits. Counted high on purpose (12 bytes a frame, 8 a packet of sound, about 47 a second).
 */
export function containerOverhead(durationSec: number, fps: number, hasAudio: boolean): number {
    return Math.ceil(8192 + durationSec * (fps * 12 + (hasAudio ? 47 * 8 : 0)));
}

// ---- video

export interface VideoSource {
    /** As shown on screen, rotation already applied. */
    width: number;
    height: number;
    durationSec: number;
    /** 0 when unknown. */
    fps: number;
    hasAudio: boolean;
    /** Bitrate of the sound in the file, when known: the copy never gets more than the original had. */
    audioBps?: number | null;
    /**
     * The lowest bitrate the AAC encoder of this computer takes, when there is one (the one of Windows
     * starts at 96 kbps). AAC is the sound every device plays, so the plan pays this much rather than
     * change codec.
     */
    minAudioBps?: number | null;
}

export type QualityLabel = "high" | "good" | "fair" | "low";

export interface VideoPlan {
    ok: true;
    width: number;
    height: number;
    shortSide: number;
    fps: number;
    /** The frame rate was halved to keep the picture sharp. */
    halvedFps: boolean;
    videoBps: number;
    audioBps: number;
    bpp: number;
    quality: QualityLabel;
    budgetBytes: number;
    expectedBytes: number;
}

export interface VideoRefusal {
    ok: false;
    durationSec: number;
    /** What the budget leaves for sound and picture together, bits per second. */
    availableBps: number;
    /** The least a watchable copy takes, bits per second. */
    neededBps: number;
    /** How long a video of this kind could be and still fit. */
    maxSeconds: number;
}

export interface Rung { shortSide: number; width: number; height: number; }

const even = (n: number) => Math.max(2, Math.round(n / 2) * 2);

/** The sizes a video may come out at: its own, then every step of the ladder below it. Never bigger. */
export function rungs(width: number, height: number): Rung[] {
    const short = Math.min(width, height);
    return [short, ...LADDER.filter(side => side < short)].map(side => ({
        shortSide: side,
        width: even(width * side / short),
        height: even(height * side / short)
    }));
}

/**
 * Sound takes a fixed slice, smaller when the whole budget is small, never more than the original had,
 * never less than the encoder accepts.
 */
export function pickAudioBps(totalBps: number, sourceBps?: number | null, minBps?: number | null): number {
    let bps = totalBps >= 1_500_000 ? 128_000 : totalBps >= 600_000 ? 96_000 : totalBps >= 300_000 ? 64_000 : 48_000;
    if (sourceBps && sourceBps > 0) bps = Math.min(bps, Math.max(32_000, Math.ceil(sourceBps / 8000) * 8000));
    return Math.max(bps, minBps ?? 0);
}

export function qualityLabel(bpp: number): QualityLabel {
    return bpp >= 0.1 ? "high" : bpp >= 0.07 ? "good" : bpp >= BPP_STEP ? "fair" : "low";
}

/**
 * From the size allowed and the length of the video: bitrate, size of the frame and frame rate of the copy,
 * or the refusal with its numbers when no watchable copy fits.
 * `maxShortSide` keeps a second try from going back up the ladder.
 */
export function planVideo(src: VideoSource, limit: number, shrink = 1, maxShortSide?: number): VideoPlan | VideoRefusal {
    const duration = Math.max(src.durationSec, 0.1);
    const sourceFps = Math.min(60, Math.max(1, src.fps > 0 ? src.fps : 30));
    const budget = budgetBytes(limit, SAFETY_VIDEO, shrink);

    const share = (fps: number) => {
        const overhead = containerOverhead(duration, fps, src.hasAudio);
        const totalBps = Math.max(0, (budget - overhead) * 8 / duration);
        const audioBps = src.hasAudio ? pickAudioBps(totalBps, src.audioBps, src.minAudioBps) : 0;
        return { overhead, totalBps, audioBps, videoBps: totalBps - audioBps };
    };

    let list = rungs(src.width, src.height);
    if (maxShortSide) {
        const lower = list.filter(r => r.shortSide <= maxShortSide);
        list = lower.length ? lower : list.slice(-1);
    }

    let fps = sourceFps;
    let part = share(fps);
    const bppOf = (r: Rung) => part.videoBps / (r.width * r.height * fps);

    // half the frames leaves twice the bits for each one: tried before giving up resolution
    let halvedFps = false;
    if (sourceFps >= 48 && bppOf(list[0]) < BPP_STEP) {
        fps = sourceFps / 2;
        part = share(fps);
        halvedFps = true;
    }

    const rung = list.find(r => bppOf(r) >= BPP_STEP) ?? list[list.length - 1];
    const bpp = bppOf(rung);

    if (part.videoBps <= 0 || bpp < BPP_FLOOR) {
        const audioBps = src.hasAudio ? pickAudioBps(0, src.audioBps, src.minAudioBps) : 0;
        const neededBps = BPP_FLOOR * rung.width * rung.height * fps + audioBps;
        const tablesBps = (containerOverhead(1, fps, src.hasAudio) - 8192) * 8;
        return {
            ok: false,
            durationSec: src.durationSec,
            availableBps: part.totalBps,
            neededBps,
            maxSeconds: Math.max(0, Math.floor((budget - 8192) * 8 / (neededBps + tablesBps)))
        };
    }

    const videoBps = Math.floor(Math.min(part.videoBps, BPP_CAP * rung.width * rung.height * fps) / 1000) * 1000;
    const finalBpp = videoBps / (rung.width * rung.height * fps);
    return {
        ok: true,
        width: rung.width,
        height: rung.height,
        shortSide: rung.shortSide,
        fps,
        halvedFps,
        videoBps,
        audioBps: part.audioBps,
        bpp: finalBpp,
        quality: qualityLabel(finalBpp),
        budgetBytes: budget,
        expectedBytes: Math.ceil(part.overhead + (videoBps + part.audioBps) * duration / 8)
    };
}

/**
 * The second and last try, after a copy that came out over the limit: a budget lower by as much as the
 * first went over. When it went far over (a quarter or more) the encoder was not following its bitrate at
 * all, which is what happens when a busy picture cannot be squeezed further at that size: then fewer
 * pixels is what helps, so the next size down is forced as well.
 */
export function retryVideo(src: VideoSource, limit: number, first: VideoPlan, actualBytes: number): VideoPlan | VideoRefusal {
    const farOver = actualBytes > first.expectedBytes * 1.25;
    const lower = rungs(src.width, src.height).find(r => r.shortSide < first.shortSide);
    return planVideo(src, limit, retryShrink(limit, actualBytes), farOver && lower ? lower.shortSide : first.shortSide);
}

// ---- images

/** JPEG stays JPEG; everything else becomes WebP, which keeps transparency. */
export function imageTarget(type: string, name: string): { type: "image/jpeg" | "image/webp"; ext: "jpg" | "webp"; } {
    const jpeg = type.toLowerCase() === "image/jpeg" || /\.(?:jpe?g|jfif)$/i.test(name);
    return jpeg ? { type: "image/jpeg", ext: "jpg" } : { type: "image/webp", ext: "webp" };
}

export const QUALITY_MAX = 0.92;
export const QUALITY_MIN = 0.4;

export type QualitySearch<T> =
    | { fits: true; quality: number; result: T; }
    | { fits: false; smallest: number; };

/**
 * The highest quality whose result fits, by binary search: the top first (often enough), then the bottom
 * (when not even that fits the frame must get smaller, and `smallest` says by how much), then in between.
 */
export async function searchQuality<T extends { size: number; }>(
    encode: (quality: number) => Promise<T>,
    budget: number,
    steps = 5
): Promise<QualitySearch<T>> {
    const top = await encode(QUALITY_MAX);
    if (top.size <= budget) return { fits: true, quality: QUALITY_MAX, result: top };

    const bottom = await encode(QUALITY_MIN);
    if (bottom.size > budget) return { fits: false, smallest: bottom.size };

    let lo = QUALITY_MIN, hi = QUALITY_MAX;
    let best = { quality: QUALITY_MIN, result: bottom };
    for (let i = 0; i < steps; i++) {
        const mid = Math.round((lo + hi) * 50) / 100;
        if (mid <= lo || mid >= hi) break;
        const result = await encode(mid);
        if (result.size <= budget) {
            best = { quality: mid, result };
            lo = mid;
        } else {
            hi = mid;
        }
    }
    return { fits: true, ...best };
}

/** The next, smaller scale after the lowest quality did not fit: bytes go about with the number of pixels. */
export function nextScale(scale: number, smallest: number, budget: number): number {
    return scale * Math.min(0.85, Math.sqrt(budget / smallest) * 0.95);
}

/** Longest side a canvas is asked to hold; bigger pictures are decoded straight to this size. */
export const MAX_IMAGE_SIDE = 8192;

/** Size of the frame at a scale, never under one pixel. */
export function scaled(width: number, height: number, scale: number): { width: number; height: number; } {
    return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}
