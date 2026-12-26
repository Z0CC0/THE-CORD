/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// WhatsApp stickers into a GIF folder, written for THE CORD: convert (./convert.ts), send once in a channel
// you pick (./upload.ts), add to the folder with the message and attachment ids, so the expired links are
// renewed like those of any GIF saved from a chat (../collections/refreshUrl.ts). A sticker already imported
// (same bytes) is skipped, even in a later run, so nothing is sent twice.

import { DataStore } from "@api/index";
import { sleep } from "@utils/misc";

import { addManyToCollection, ensureCollection, refreshCacheCollection } from "../collections/collectionManager";
import { uuidv4 } from "../collections/url";
import { settings } from "../settings";
import type { Gif } from "../types";
import { stickerToGif } from "./convert";
import { describeError, FILES_PER_MESSAGE, GAP_BETWEEN_MESSAGES_MS, isExplicitRefusal, sendFiles, UploadFile } from "./upload";

const SEEN_KEY = "gifs-imported-stickers";

export interface ImportReport {
    added: number;
    skipped: number;
    failed: string[];
}

export type Progress = (text: string) => void;

async function hashOf(bytes: Uint8Array<ArrayBuffer>) {
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}

export async function importStickers(files: File[], channelId: string, folder: string, size: number, progress: Progress): Promise<ImportReport> {
    const report: ImportReport = { added: 0, skipped: 0, failed: [] };
    const seen = new Set(await DataStore.get<string[]>(SEEN_KEY) ?? []);
    const ready: Array<UploadFile & { hash: string; width: number; height: number; }> = [];

    for (let i = 0; i < files.length; i++) {
        progress(`Converting ${i + 1} of ${files.length}`);
        const file = files[i];
        try {
            const bytes = new Uint8Array(await file.arrayBuffer());
            const hash = await hashOf(bytes);
            if (seen.has(hash) || ready.some(r => r.hash === hash)) {
                report.skipped++;
                continue;
            }
            const gif = await stickerToGif(bytes, size);
            ready.push({ name: `sticker_${hash.slice(0, 10)}.gif`, blob: gif.blob, hash, width: gif.width, height: gif.height });
        } catch (e: any) {
            report.failed.push(`${file.name}: ${describeError(e)}`);
        }
    }
    if (!ready.length) return report;

    await refreshCacheCollection();
    const fullName = `${settings.store.collectionPrefix}${folder}`;
    await ensureCollection(fullName);

    type Ready = typeof ready[number];

    /** Sends one message and files its GIFs into the folder. */
    async function send(batch: Ready[]) {
        const sent = await sendFiles(channelId, batch);
        const gifs: Gif[] = sent.attachments.map((attachment, i) => ({
            id: uuidv4(settings.store.itemPrefix),
            src: attachment.proxy_url,
            url: attachment.url,
            width: attachment.width ?? batch[i].width,
            height: attachment.height ?? batch[i].height,
            channelId,
            messageId: sent.messageId,
            attachmentId: attachment.id
        }));
        report.added += await addManyToCollection(fullName, gifs);
        for (const item of batch) seen.add(item.hash);
        await DataStore.set(SEEN_KEY, [...seen]);
    }

    const messages = Math.ceil(ready.length / FILES_PER_MESSAGE);
    for (let m = 0; m < messages; m++) {
        if (m > 0) await sleep(GAP_BETWEEN_MESSAGES_MS);
        progress(`Sending ${m + 1} of ${messages}`);
        const batch = ready.slice(m * FILES_PER_MESSAGE, (m + 1) * FILES_PER_MESSAGE);
        try {
            await send(batch);
        } catch (e: any) {
            if (isExplicitRefusal(e)) {
                // one flagged sticker refuses the whole message: send them one by one, skip only the flagged ones
                for (const item of batch) {
                    await sleep(GAP_BETWEEN_MESSAGES_MS);
                    try {
                        await send([item]);
                    } catch (single: any) {
                        report.failed.push(`${item.name}: ${isExplicitRefusal(single) ? "blocked by Discord's explicit content filter" : describeError(single)}`);
                    }
                }
                continue;
            }
            for (const item of batch) report.failed.push(`${item.name}: ${describeError(e)}`);
            // any other refusal will happen again: stop instead of trying every batch
            for (const item of ready.slice((m + 1) * FILES_PER_MESSAGE)) report.failed.push(`${item.name}: not sent`);
            break;
        }
    }
    return report;
}
