/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// A GIF in a folder needs a link, so the converted stickers are sent once, as a message in a channel you
// pick. Discord's own upload in three steps, written for THE CORD: ask for upload slots, put the bytes there,
// send the message that points at them. Up to 10 files per message, Discord's limit.

import { sleep } from "@utils/misc";
import { Constants, RestAPI } from "@webpack/common";

export const FILES_PER_MESSAGE = 10;
/** Messages in a channel are limited to about 5 in 5 seconds: the 4th batch sent back to back got refused. */
export const GAP_BETWEEN_MESSAGES_MS = 1500;
const MAX_RETRIES = 5;

/**
 * Discord's explicit media filter refuses the whole message when one file is flagged (400, code 20009,
 * "Explicit content cannot be sent to the desired recipient(s)"), seen on 2026-11-03 with WhatsApp stickers.
 */
export function isExplicitRefusal(e: any): boolean {
    return e?.status === 400 && (e?.body?.code === 20009 || /explicit|espliciti/i.test(e?.body?.message ?? ""));
}

/** RestAPI rejects with the response itself: a readable line instead of [object Object]. */
export function describeError(e: any): string {
    if (e instanceof Error) return e.message;
    const status = e?.status ? `HTTP ${e.status}` : "";
    const message = e?.body?.message ?? e?.text ?? "";
    return [status, message].filter(Boolean).join(": ") || String(e);
}

/** Runs a request again when Discord answers 429, waiting as long as it asks. */
async function withRetry<T>(request: () => Promise<T>): Promise<T> {
    for (let attempt = 0; ; attempt++) {
        try {
            return await request();
        } catch (e: any) {
            if (e?.status !== 429 || attempt >= MAX_RETRIES) throw e;
            const wait = Number(e.body?.retry_after ?? e.headers?.["retry-after"]);
            await sleep((wait > 0 ? wait : 2 ** attempt) * 1000 + 250);
        }
    }
}

export interface UploadFile {
    name: string;
    blob: Blob;
}

export interface UploadedAttachment {
    id: string;
    filename: string;
    url: string;
    proxy_url: string;
    width?: number;
    height?: number;
}

/** Sends one message with up to 10 files; returns the message id and its attachments, in order. */
export async function sendFiles(channelId: string, files: UploadFile[]): Promise<{ messageId: string; attachments: UploadedAttachment[]; }> {
    if (!files.length || files.length > FILES_PER_MESSAGE) throw new Error("1 to 10 files per message");

    const slots = await withRetry(() => RestAPI.post({
        url: `/channels/${channelId}/attachments`,
        body: { files: files.map((file, i) => ({ id: String(i), filename: file.name, file_size: file.blob.size })) }
    }));
    const targets: Array<{ id: number | string; upload_url: string; upload_filename: string; }> = slots.body?.attachments ?? [];
    if (targets.length !== files.length) throw new Error("Discord gave no upload slots");

    for (const target of targets) {
        const file = files[Number(target.id)];
        const put = await fetch(target.upload_url, { method: "PUT", body: file.blob });
        if (!put.ok) throw new Error(`Upload failed (HTTP ${put.status})`);
    }

    const message = await withRetry(() => RestAPI.post({
        url: Constants.Endpoints.MESSAGES(channelId),
        body: {
            content: "",
            attachments: targets.map(target => ({
                id: String(target.id),
                filename: files[Number(target.id)].name,
                uploaded_filename: target.upload_filename
            }))
        }
    }));

    const attachments: UploadedAttachment[] = message.body?.attachments ?? [];
    if (attachments.length !== files.length) throw new Error("The message came back without its files");
    return { messageId: message.body.id, attachments };
}
