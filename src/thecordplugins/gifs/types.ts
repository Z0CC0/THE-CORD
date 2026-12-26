/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Data model adapted from Equicord's GifCollections plugin
// (src/equicordplugins/gifCollections/types.ts, GPL-3.0-or-later).

export enum Format { IMAGE = 1, VIDEO = 2 }

export interface Category {
    type: "Trending" | "Category";
    name: string;
    src: string;
    format: Format;
    gifs?: Gif[];
    createdAt?: number;
    lastUpdated?: number;
}

export interface Gif {
    id: string;
    src: string;
    url: string;
    height: number;
    width: number;
    addedAt?: number;
    channelId?: string;
    messageId?: string;
    attachmentId?: string;
}

type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };

export type Collection = WithRequired<Category, "gifs">;

export interface GifPickerInstance {
    props: {
        query: string;
        resultItems: { id: string; format: Format; src: string; url: string; width: number; height: number; }[];
        trendingCategories: Category[];
        favorites: Category[];
        item: { name?: string; id?: string; src?: string; url?: string; height?: number; width?: number; };
    };
    forceUpdate: () => void;
}
