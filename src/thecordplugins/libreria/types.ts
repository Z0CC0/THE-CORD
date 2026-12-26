/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export type Kind = "image" | "video" | "gif" | "audio" | "file" | "link";

/** The three tabs of the window. Stored in every record: it leads every index. */
export const View = { MEDIA: 0, LINKS: 1, FILES: 2 } as const;
export type ViewId = typeof View[keyof typeof View];

export const viewOf = (kind: Kind): ViewId =>
    kind === "link" ? View.LINKS : kind === "file" || kind === "audio" ? View.FILES : View.MEDIA;

/**
 * One record per item, not per message. Field names are short on purpose: IndexedDB writes them
 * again in every record, and there can be fifty thousand of them.
 */
export interface Item {
    /** Message id padded to 20 digits, ":", then the attachment id or a hash of the link. Sorts by time. */
    key: string;
    /** message id */
    m: string;
    /** channel id */
    c: string;
    /** server id, "@me" for direct messages and groups */
    g: string;
    /** author id, "" when unknown */
    a: string;
    /** time of the message, milliseconds */
    t: number;
    v: ViewId;
    k: Kind;
    /** The item itself: the file on Discord's CDN, the image or video of an embed, the link. */
    url: string;
    /** Media proxy address of a still image. Left out when it is the CDN address with the proxy's host. */
    px?: string;
    /** Media proxy address of a playable video (GIF embeds, video embeds). */
    src?: string;
    /** file name */
    name?: string;
    /** bytes, 0 when unknown (0 rather than missing: a record without it would fall out of the size index) */
    size: number;
    w?: number;
    h?: number;
    /** content type */
    ct?: string;
    /** links and embeds: host without "www." */
    host?: string;
    /** links and embeds: the embed's title */
    title?: string;
    /** the message was deleted */
    del?: 1;
    /** came inside a forwarded message */
    fwd?: 1;
    /** marked as spoiler */
    sp?: 1;
}

export interface Query {
    view: ViewId;
    author?: string;
    channel?: string;
    guild?: string;
    /** time range, milliseconds, both ends included */
    from?: number;
    to?: number;
    /** searched in file name, link, title and host */
    text?: string;
    sort: "date" | "size";
    desc: boolean;
}

/** Where a page ended, to start the next one from there. */
export interface Position {
    key: IDBValidKey;
    primaryKey: IDBValidKey;
}

export interface Page {
    items: Item[];
    position?: Position;
    done: boolean;
}
