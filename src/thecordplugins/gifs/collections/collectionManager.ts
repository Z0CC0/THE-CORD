/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifCollections plugin
// (src/equicordplugins/gifCollections/utils/collectionManager.ts, GPL-3.0-or-later).
// Added: ensureCollection, addManyToCollection (used by the farming module).

import { DataStore } from "@api/index";
import { showToast } from "@webpack/common";

import { settings } from "../settings";
import { Collection, Gif } from "../types";
import { logger } from "./misc";
import { cleanUrl, getFormat } from "./url";

export const DATA_COLLECTION_NAME = "gif-collections-collections";

export let cache_collections: Collection[] = [];

export const getCollections = async (): Promise<Collection[]> => (await DataStore.get<Collection[]>(DATA_COLLECTION_NAME)) ?? [];

/** THE CORD: true when the folders could not be read; saving then would replace them all with what is in memory. */
let loadFailed = false;

async function saveCollections(collections: Collection[]) {
    if (loadFailed) {
        showToast({ text: "Your GIF folders could not be read, so nothing was saved. Restart Discord.", variant: "critical", duration: 6000, position: "bottom" });
        return;
    }
    cache_collections = collections;
    await DataStore.set(DATA_COLLECTION_NAME, collections);
}

/** THE CORD: import and "delete all" go through here too, so the copy in memory never lags behind the store. */
export async function replaceCollections(collections: Collection[]) {
    loadFailed = false;
    await saveCollections(collections);
}

export const refreshCacheCollection = async (): Promise<void> => {
    try {
        cache_collections = await getCollections();
        loadFailed = false;
    } catch (e) {
        loadFailed = true;
        logger.error("Could not read the GIF folders", e);
    }
};

function coverOf(gifs: Gif[]) {
    return gifs.length ? gifs[gifs.length - 1].src : settings.store.defaultEmptyCollectionImage;
}

function refreshMeta(collection: Collection) {
    const cover = coverOf(collection.gifs);
    collection.src = cover;
    collection.format = getFormat(cover);
    collection.lastUpdated = Date.now();
}

export async function createCollection(name: string, gifs: Gif[]): Promise<void> {
    const fullName = `${settings.store.collectionPrefix}${name}`;

    if (cache_collections.some(c => c.name === fullName)) {
        showToast({ text: "That folder already exists", variant: "critical", duration: 3000, position: "bottom" });
        return;
    }

    await ensureCollection(fullName, gifs);
}

/** Creates the collection (full name, prefix included) if missing. Never shows a toast. */
export async function ensureCollection(fullName: string, gifs: Gif[] = []): Promise<Collection> {
    const existing = cache_collections.find(c => c.name === fullName);
    if (existing) return existing;

    const collections = [...cache_collections];
    const cover = coverOf(gifs);
    const collection: Collection = {
        name: fullName,
        src: cover,
        format: getFormat(cover),
        type: "Category",
        gifs: gifs.map(g => ({ ...g, addedAt: g.addedAt ?? Date.now() })),
        createdAt: Date.now(),
        lastUpdated: Date.now(),
    };
    collections.push(collection);
    await saveCollections(collections);
    return collection;
}

export async function addToCollection(name: string, gif: Gif): Promise<void> {
    const collections = [...cache_collections];
    const collection = collections.find(c => c.name === name);
    if (!collection) return void logger.warn("Collection not found");

    if (settings.store.preventDuplicates && collection.gifs.some(g => cleanUrl(g.url) === cleanUrl(gif.url))) {
        showToast({ text: "This GIF is already in the folder", variant: "critical", duration: 3000, position: "bottom" });
        return;
    }

    collection.gifs = [...collection.gifs, { ...gif, addedAt: Date.now() }];
    refreshMeta(collection);

    await saveCollections(collections);
}

/**
 * Adds many GIFs at once, skipping the ones already present (by URL).
 * Returns how many were actually added.
 */
export async function addManyToCollection(name: string, gifs: Gif[]): Promise<number> {
    const collections = [...cache_collections];
    const collection = collections.find(c => c.name === name);
    if (!collection) {
        logger.warn("Collection not found", name);
        return 0;
    }

    const known = new Set(collection.gifs.map(g => cleanUrl(g.url)));
    const fresh: Gif[] = [];
    for (const gif of gifs) {
        const key = cleanUrl(gif.url);
        if (known.has(key)) continue;
        known.add(key);
        fresh.push({ ...gif, addedAt: gif.addedAt ?? Date.now() });
    }
    if (!fresh.length) return 0;

    collection.gifs = [...collection.gifs, ...fresh];
    refreshMeta(collection);

    await saveCollections(collections);
    return fresh.length;
}

export async function renameCollection(oldName: string, newName: string): Promise<void> {
    // THE CORD: two folders with one name could not be told apart, and deleting one deleted both
    const fullName = `${settings.store.collectionPrefix}${newName}`;
    if (oldName !== fullName && cache_collections.some(c => c.name === fullName)) {
        showToast({ text: "That folder already exists", variant: "critical", duration: 3000, position: "bottom" });
        return;
    }
    const collections = [...cache_collections];
    const collection = collections.find(c => c.name === oldName);
    if (!collection) return void logger.warn("Collection not found");

    collection.name = `${settings.store.collectionPrefix}${newName}`;
    collection.lastUpdated = Date.now();

    await saveCollections(collections);
}

export async function removeFromCollection(id: string): Promise<void> {
    const collections = [...cache_collections];
    const collection = collections.find(c => c.gifs.some(g => g.id === id));
    if (!collection) return void logger.warn("Collection not found");

    collection.gifs = collection.gifs.filter(g => g.id !== id);
    refreshMeta(collection);

    await saveCollections(collections);
}

export async function deleteCollection(name: string): Promise<void> {
    await saveCollections(cache_collections.filter(c => c.name !== name));
}

export async function moveGifToCollection(gifId: string, fromName: string, toName: string): Promise<void> {
    const collections = [...cache_collections];
    const from = collections.find(c => c.name === fromName);
    const to = collections.find(c => c.name === toName);
    if (!from || !to) return void logger.warn("Collection not found");

    const gifIndex = from.gifs.findIndex(g => g.id === gifId);
    if (gifIndex === -1) return void logger.warn("Gif not found");

    const gif = { ...from.gifs[gifIndex], addedAt: Date.now() };
    from.gifs = from.gifs.filter((_, i) => i !== gifIndex);
    to.gifs = [...to.gifs, gif];

    refreshMeta(from);
    refreshMeta(to);

    await saveCollections(collections);
}

export async function updateGif(gifId: string, updatedGif: Gif): Promise<void> {
    const collections = [...cache_collections];
    const collection = collections.find(c => c.gifs.some(g => g.id === gifId));
    if (!collection) return void logger.warn("Collection not found");

    const gifIndex = collection.gifs.findIndex(g => g.id === gifId);
    if (gifIndex === -1) return void logger.warn("Gif not found");

    collection.gifs = collection.gifs.map((g, i) => i === gifIndex ? updatedGif : g);
    collection.lastUpdated = Date.now();

    await saveCollections(collections);
}

/** THE CORD: many GIFs in one save; updateGif rewrites the whole store for each one. */
export async function updateGifs(updatedGifs: Gif[]): Promise<void> {
    const byId = new Map(updatedGifs.map(g => [g.id, g]));
    const collections = [...cache_collections];
    for (const collection of collections) {
        if (!collection.gifs.some(g => byId.has(g.id))) continue;
        collection.gifs = collection.gifs.map(g => byId.get(g.id) ?? g);
        collection.lastUpdated = Date.now();
    }
    await saveCollections(collections);
}

export function getItemCollectionNameFromId(id: string): string | undefined {
    return cache_collections.find(c => c.gifs.some(g => g.id === id))?.name;
}

export function getGifById(id: string): Gif | undefined {
    return cache_collections.flatMap(c => c.gifs).find(g => g.id === id);
}
