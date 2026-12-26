/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// WhatsApp sticker (WebP, animated or not; PNG, JPEG or GIF work too) to GIF, written for THE CORD on the same
// tools as the GIF maker (../maker/encoder.ts): the browser's ImageDecoder for the frames, gifenc for the GIF.
// Unlike the maker it keeps the transparency: the palette is built with one-bit alpha and every frame clears
// the one before (dispose 2), so a sticker has no black box around it.

import { sleep } from "@utils/misc";
import { applyPalette, GIFEncoder, quantize } from "gifenc";

const MAX_FRAMES = 200;
const MIN_DELAY_MS = 20;

export function sniffImageType(bytes: Uint8Array): string | null {
    if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
        && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "image/webp";
    if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
    if (bytes.length >= 6 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return "image/gif";
    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
    return null;
}

interface Frame {
    duration: number | null;
    displayWidth: number;
    displayHeight: number;
    close(): void;
}

interface Decoder {
    completed?: Promise<void>;
    tracks: { ready: Promise<void>; selectedTrack?: { frameCount: number; }; };
    decode(options: { frameIndex: number; }): Promise<{ image: Frame & CanvasImageSource; }>;
    close(): void;
}

export interface ConvertedSticker {
    blob: Blob;
    width: number;
    height: number;
    frames: number;
}

/** Fits the sticker inside size × size, keeping its shape. */
export async function stickerToGif(bytes: Uint8Array, size: number): Promise<ConvertedSticker> {
    const type = sniffImageType(bytes);
    if (!type) throw new Error("Not an image");

    const Ctor = (globalThis as { ImageDecoder?: new (init: { data: Uint8Array; type: string; }) => Decoder; }).ImageDecoder;
    if (!Ctor) throw new Error("This Discord can't decode images");

    const decoder = new Ctor({ data: bytes, type });
    try {
        await decoder.tracks.ready;
        // the frame count of an animated WebP is final only once the whole file is parsed
        await decoder.completed;
        const count = Math.max(1, Math.min(decoder.tracks.selectedTrack?.frameCount ?? 1, MAX_FRAMES));

        const first = (await decoder.decode({ frameIndex: 0 })).image;
        const scale = Math.min(size / first.displayWidth, size / first.displayHeight, 1);
        const width = Math.max(1, Math.round(first.displayWidth * scale));
        const height = Math.max(1, Math.round(first.displayHeight * scale));
        first.close();

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) throw new Error("No canvas");

        const pixels: Uint8ClampedArray[] = [];
        const delays: number[] = [];
        for (let i = 0; i < count; i++) {
            const frame = (await decoder.decode({ frameIndex: i })).image;
            try {
                ctx.clearRect(0, 0, width, height);
                ctx.drawImage(frame, 0, 0, width, height);
                // VideoFrame.duration is in microseconds
                delays.push(Math.max(MIN_DELAY_MS, Math.round((frame.duration ?? 100_000) / 1000)));
            } finally {
                frame.close();
            }
            pixels.push(ctx.getImageData(0, 0, width, height).data);
            if (i % 20 === 19) await sleep(0);
        }

        // palette from up to 32 evenly spaced frames, alpha kept as on / off
        const frameLen = width * height * 4;
        const sampleCount = Math.min(count, 32);
        const samples = new Uint8ClampedArray(sampleCount * frameLen);
        for (let i = 0; i < sampleCount; i++) samples.set(pixels[Math.floor((i * count) / sampleCount)], i * frameLen);
        const palette = quantize(samples, 256, { format: "rgba4444", oneBitAlpha: true, clearAlpha: true, clearAlphaThreshold: 127 });
        const transparentIndex = palette.findIndex(color => color[3] === 0);

        const gif = GIFEncoder();
        for (let i = 0; i < count; i++) {
            const index = applyPalette(pixels[i], palette, "rgba4444");
            gif.writeFrame(index, width, height, {
                palette: i === 0 ? palette.map(c => [c[0], c[1], c[2]]) : undefined,
                delay: count > 1 ? delays[i] : 0,
                transparent: transparentIndex >= 0,
                transparentIndex: Math.max(0, transparentIndex),
                dispose: 2
            });
            if (i % 20 === 19) await sleep(0);
        }
        gif.finish();

        const out = gif.bytesView();
        return {
            blob: new Blob([new Uint8Array(out.buffer as ArrayBuffer, out.byteOffset, out.byteLength)], { type: "image/gif" }),
            width,
            height,
            frames: count
        };
    } finally {
        decoder.close();
    }
}
