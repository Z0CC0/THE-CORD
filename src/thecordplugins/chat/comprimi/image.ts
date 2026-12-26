/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Images: drawn on a canvas and encoded again, the quality found by binary search, the frame made smaller
// only when the lowest quality still does not fit.

import { budgetBytes, imageTarget, MAX_IMAGE_SIDE, nextScale, renamed, SAFETY_IMAGE, scaled, searchQuality, sniffAnimated } from "./maths";

/** An error whose message is shown to the user as it is (and translated by Lingua). */
export class ComprimiError extends Error { }

export interface ImageResult {
    file: File;
    width: number;
    height: number;
    /** 0-100 */
    quality: number;
}

/** Whether the picture moves. Only its first bytes are read. */
export async function isAnimatedImage(file: File): Promise<boolean> {
    return sniffAnimated(new Uint8Array(await file.slice(0, 65536).arrayBuffer()));
}

function encode(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
    return new Promise((resolve, reject) => {
        canvas.toBlob(blob => blob ? resolve(blob) : reject(new ComprimiError("This image cannot be encoded here")), type, quality);
    });
}

export async function compressImage(file: File, limit: number, signal: AbortSignal, onProgress: (progress: number) => void): Promise<ImageResult> {
    const target = imageTarget(file.type, file.name);
    const budget = budgetBytes(limit, SAFETY_IMAGE);

    let bitmap: ImageBitmap;
    try {
        // the browser reads the file itself, once; the EXIF rotation is applied
        bitmap = await createImageBitmap(file);
        const longest = Math.max(bitmap.width, bitmap.height);
        if (longest > MAX_IMAGE_SIDE) {
            const size = scaled(bitmap.width, bitmap.height, MAX_IMAGE_SIDE / longest);
            bitmap.close();
            bitmap = await createImageBitmap(file, { resizeWidth: size.width, resizeHeight: size.height, resizeQuality: "high" });
        }
    } catch {
        throw new ComprimiError("This image cannot be read here");
    }

    const canvas = document.createElement("canvas");
    try {
        let scale = 1;
        let encodes = 0;
        for (let round = 0; round < 6; round++) {
            signal.throwIfAborted();
            const size = scaled(bitmap.width, bitmap.height, scale);
            canvas.width = size.width;
            canvas.height = size.height;
            const ctx = canvas.getContext("2d");
            if (!ctx) throw new ComprimiError("This image cannot be encoded here");
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(bitmap, 0, 0, size.width, size.height);

            const found = await searchQuality(async quality => {
                signal.throwIfAborted();
                const blob = await encode(canvas, target.type, quality);
                // a search takes seven encodes at most; later rounds stay near the end
                onProgress(Math.min(0.95, ++encodes / 8));
                return blob;
            }, budget);

            if (found.fits) {
                return {
                    file: new File([found.result], renamed(file.name, target.ext), { type: target.type }),
                    width: size.width,
                    height: size.height,
                    quality: Math.round(found.quality * 100)
                };
            }
            scale = nextScale(scale, found.smallest, budget);
        }
        throw new ComprimiError("This image could not be brought under the limit");
    } finally {
        bitmap.close();
        // gives the pixels back at once instead of at the next garbage collection
        canvas.width = canvas.height = 0;
    }
}
