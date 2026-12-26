/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The library's own IndexedDB. Two stores: "items" (one record per item) and "names" (the
 * last name seen for a person, chat or server, so the window can still label what Discord
 * no longer knows). Every index starts with the view and ends with the time, so a page of
 * the window is one cursor walking one index: the store is never read whole.
 */

import { keyAtTime, padId } from "./extract";
import { Item, Page, Position, Query, View, ViewId } from "./types";

const DB_NAME = "TheCordLibreria";
const ITEMS = "items";
const NAMES = "names";

/** index name -> key path. All fields are always present in a record: one missing and the record leaves the index. */
const INDEXES: Record<string, string[]> = {
    v_t: ["v", "t"],
    v_c_t: ["v", "c", "t"],
    v_g_t: ["v", "g", "t"],
    v_a_t: ["v", "a", "t"],
    v_size: ["v", "size"],
};

/** Field of a record -> the index that groups by it. */
const FACET_INDEX = { a: "v_a_t", c: "v_c_t", g: "v_g_t" } as const;
export type FacetField = keyof typeof FACET_INDEX;

/** Sorts after every id and every key suffix: the upper end of a range of text keys. */
const LAST = String.fromCharCode(0xffff);

let opening: Promise<IDBDatabase> | null = null;

function open(): Promise<IDBDatabase> {
    opening ??= new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => {
            const db = request.result;
            const items = db.createObjectStore(ITEMS, { keyPath: "key" });
            for (const [name, path] of Object.entries(INDEXES)) items.createIndex(name, path);
            db.createObjectStore(NAMES);
        };
        request.onsuccess = () => {
            const db = request.result;
            // another window of the client wants to upgrade or delete: let go instead of blocking it
            db.onversionchange = () => closeDb();
            db.onclose = () => { opening = null; };
            resolve(db);
        };
        request.onerror = () => reject(request.error);
        request.onblocked = () => reject(new Error("Library database is blocked by another window"));
    });
    // a failed open must not be remembered: the next call tries again
    opening.catch(() => { opening = null; });
    return opening;
}

export function closeDb() {
    const current = opening;
    opening = null;
    void current?.then(db => db.close()).catch(() => { });
}

function finished(tx: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new DOMException("Transaction aborted", "AbortError"));
    });
}

function result<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/** What a key can hold: an item, or the mark left by "forget this item". */
type Stored = Item & { gone?: 1; };

const messageRange = (messageId: string) => IDBKeyRange.bound(`${padId(messageId)}:`, `${padId(messageId)}:${LAST}`);

// ---------- writing

/** Fields whose change is worth a write. A record seen again unchanged (a channel opened twice) costs one read. */
const COMPARED: (keyof Item)[] = ["url", "px", "src", "k", "title", "name", "size", "a", "del"];

/**
 * One transaction for everything collected since the last flush.
 * @param deleted ids of messages that were deleted: their items are marked, never removed
 * @returns how many records were written
 */
export async function writeBatch(items: Item[], deleted: string[], names: [string, string][]): Promise<number> {
    if (!items.length && !deleted.length && !names.length) return 0;
    const db = await open();
    const tx = db.transaction([ITEMS, NAMES], "readwrite");
    const store = tx.objectStore(ITEMS);
    let written = 0;

    for (const item of items) {
        const lookup = store.get(item.key);
        lookup.onsuccess = () => {
            const old = lookup.result as Stored | undefined;
            if (old) {
                // forgotten by hand: seeing the message again does not bring it back
                if (old.gone) return;
                // an edit or a reload must not bring a deleted item back, nor lose an author a partial update did not carry
                if (old.del) item.del = 1;
                if (!item.a && old.a) item.a = old.a;
                if (COMPARED.every(field => old[field] === item[field])) return;
            }
            store.put(item);
            written++;
        };
    }

    for (const messageId of deleted) {
        const walk = store.openCursor(messageRange(messageId));
        walk.onsuccess = () => {
            const cursor = walk.result;
            if (!cursor) return;
            if (!cursor.value.del && !cursor.value.gone) {
                cursor.update({ ...cursor.value, del: 1 });
                written++;
            }
            cursor.continue();
        };
    }

    const nameStore = tx.objectStore(NAMES);
    for (const [id, name] of names) nameStore.put(name, id);

    await finished(tx);
    return written;
}

/** New addresses for items whose links were renewed. */
export async function updateLinks(changes: Pick<Item, "key" | "url" | "px" | "src">[]): Promise<void> {
    if (!changes.length) return;
    const db = await open();
    const tx = db.transaction(ITEMS, "readwrite");
    const store = tx.objectStore(ITEMS);
    for (const change of changes) {
        const lookup = store.get(change.key);
        lookup.onsuccess = () => {
            const old = lookup.result as Stored | undefined;
            if (!old || old.gone) return;
            const next: Item = { ...old, url: change.url };
            if (change.px) next.px = change.px;
            if (change.src) next.src = change.src;
            store.put(next);
        };
    }
    await finished(tx);
}

// ---------- forgetting

/**
 * The record is not deleted but emptied: what is left has no view, so no index holds it and no
 * query finds it, and the collector, which looks a key up before writing, sees it and leaves
 * the item forgotten when its message is loaded again. "Forget everything" removes these too.
 */
export async function forgetItem(key: string): Promise<void> {
    const db = await open();
    const tx = db.transaction(ITEMS, "readwrite");
    tx.objectStore(ITEMS).put({ key, gone: 1 });
    await finished(tx);
}

export async function forgetChannel(channelId: string): Promise<number> {
    const db = await open();
    const tx = db.transaction(ITEMS, "readwrite");
    const store = tx.objectStore(ITEMS);
    let removed = 0;
    for (const view of Object.values(View)) {
        const walk = store.index("v_c_t").openKeyCursor(IDBKeyRange.bound([view, channelId, -Infinity], [view, channelId, Infinity]));
        walk.onsuccess = () => {
            const cursor = walk.result;
            if (!cursor) return;
            store.delete(cursor.primaryKey);
            removed++;
            cursor.continue();
        };
    }
    await finished(tx);
    return removed;
}

export async function forgetAll(): Promise<void> {
    const db = await open();
    const tx = db.transaction([ITEMS, NAMES], "readwrite");
    tx.objectStore(ITEMS).clear();
    tx.objectStore(NAMES).clear();
    await finished(tx);
}

/**
 * Drops what is over the caps. Keys start with the padded message id, so the store is already in
 * time order: the age cap is one range delete, the count cap is one jump to the first key to keep.
 * @returns how many items are left
 */
export async function prune(maxItems: number, maxAgeDays: number): Promise<number> {
    const db = await open();
    const tx = db.transaction(ITEMS, "readwrite");
    const store = tx.objectStore(ITEMS);
    let left = 0;

    if (maxAgeDays > 0) store.delete(IDBKeyRange.upperBound(keyAtTime(Date.now() - maxAgeDays * 86_400_000), true));

    const counting = store.count();
    counting.onsuccess = () => {
        left = counting.result;
        const excess = maxItems > 0 ? left - maxItems : 0;
        if (excess <= 0) return;
        const walk = store.openKeyCursor();
        let jumped = false;
        walk.onsuccess = () => {
            const cursor = walk.result;
            if (!cursor) return;
            if (!jumped) {
                jumped = true;
                cursor.advance(excess);
                return;
            }
            store.delete(IDBKeyRange.upperBound(cursor.primaryKey, true));
            left -= excess;
        };
    };

    await finished(tx);
    return left;
}

// ---------- reading

interface Plan {
    index: string;
    range: IDBKeyRange;
    /** filters the index does not answer: checked on each record the cursor passes */
    rest: (item: Item) => boolean;
    /** true when the index alone answers the query, so the count is one call */
    exact: boolean;
}

function plan(q: Query): Plan {
    const from = q.from ?? -Infinity;
    const to = q.to ?? Infinity;
    const text = q.text?.trim().toLowerCase();
    const matchesText = (item: Item) => !text
        || `${item.name ?? ""}\n${item.title ?? ""}\n${item.host ?? ""}\n${item.url}`.toLowerCase().includes(text);

    if (q.sort === "size") {
        return {
            index: "v_size",
            range: IDBKeyRange.bound([q.view, -Infinity], [q.view, Infinity]),
            rest: item => (!q.channel || item.c === q.channel)
                && (!q.author || item.a === q.author)
                && (!q.guild || item.g === q.guild)
                && item.t >= from && item.t <= to
                && matchesText(item),
            exact: !q.channel && !q.author && !q.guild && q.from === undefined && q.to === undefined && !text,
        };
    }

    // the narrowest index among the filters that are set; the others are checked on the way
    if (q.channel) {
        return {
            index: "v_c_t",
            range: IDBKeyRange.bound([q.view, q.channel, from], [q.view, q.channel, to]),
            rest: item => (!q.author || item.a === q.author) && matchesText(item),
            exact: !q.author && !text,
        };
    }
    if (q.author) {
        return {
            index: "v_a_t",
            range: IDBKeyRange.bound([q.view, q.author, from], [q.view, q.author, to]),
            rest: item => (!q.guild || item.g === q.guild) && matchesText(item),
            exact: !q.guild && !text,
        };
    }
    if (q.guild) {
        return {
            index: "v_g_t",
            range: IDBKeyRange.bound([q.view, q.guild, from], [q.view, q.guild, to]),
            rest: matchesText,
            exact: !text,
        };
    }
    return {
        index: "v_t",
        range: IDBKeyRange.bound([q.view, from], [q.view, to]),
        rest: matchesText,
        exact: !text,
    };
}

/**
 * One page of results, starting after `after`.
 * @param maxScan records looked at before giving back what was found: a search that matches little
 *                comes back in slices instead of holding the window until the index ends
 * @param cancelled read between records: a query the user already changed stops at once
 */
export async function queryPage(q: Query, limit: number, after?: Position, cancelled?: () => boolean, maxScan = 5000): Promise<Page> {
    const db = await open();
    const { index, range: whole, rest } = plan(q);
    const direction = q.desc ? "prev" : "next";
    const forward = q.desc ? -1 : 1;
    // The next page starts from a range cut at the last record of the page before, not from a jump inside
    // the whole range: measured in Chrome, a jump walking backwards costs as much as reading what it skips.
    const range = !after
        ? whole
        : q.desc
            ? IDBKeyRange.bound(whole.lower, after.key, whole.lowerOpen, false)
            : IDBKeyRange.bound(after.key, whole.upper, false, whole.upperOpen);

    return new Promise<Page>((resolve, reject) => {
        const tx = db.transaction(ITEMS, "readonly");
        const walk = tx.objectStore(ITEMS).index(index).openCursor(range, direction);
        const items: Item[] = [];
        let scanned = 0;

        walk.onerror = () => reject(walk.error);
        walk.onsuccess = () => {
            const cursor = walk.result;
            if (!cursor || cancelled?.()) return resolve({ items, done: true });

            // records that share the index key of the last one (items of one message, files of unknown size):
            // those already given are passed over, one by one
            if (after && indexedDB.cmp(cursor.key, after.key) === 0 && indexedDB.cmp(cursor.primaryKey, after.primaryKey) * forward <= 0) {
                return cursor.continue();
            }

            scanned++;
            const item = cursor.value as Item;
            if (rest(item)) items.push(item);
            if (items.length >= limit || scanned >= maxScan) {
                return resolve({ items, position: { key: cursor.key, primaryKey: cursor.primaryKey }, done: false });
            }
            cursor.continue();
        };
    });
}

/** How many items match, when the index can say so in one call; null when it would take a scan. */
export async function countQuery(q: Query): Promise<number | null> {
    const { index, range, exact } = plan(q);
    if (!exact) return null;
    const db = await open();
    return result(db.transaction(ITEMS, "readonly").objectStore(ITEMS).index(index).count(range));
}

/**
 * The people, chats or servers that have items in a view: the newest item of each, newest first.
 * A key cursor hops forward from one value to the next without reading the records in between,
 * then the newest record of each value is one short read from the end of its own range.
 */
export async function listFacet(view: ViewId, field: FacetField, limit = 2000): Promise<Item[]> {
    const db = await open();
    return new Promise<Item[]>((resolve, reject) => {
        const tx = db.transaction(ITEMS, "readonly");
        const index = tx.objectStore(ITEMS).index(FACET_INDEX[field]);
        const out: Item[] = [];
        let found = 0;

        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
        tx.oncomplete = () => resolve(out.sort((x, y) => y.t - x.t));

        const hop = index.openKeyCursor(IDBKeyRange.bound([view, ""], [view, LAST]));
        hop.onsuccess = () => {
            const cursor = hop.result;
            if (!cursor || found >= limit) return;
            found++;
            const value = (cursor.key as IDBValidKey[])[1];
            const newest = index.openCursor(IDBKeyRange.bound([view, value, -Infinity], [view, value, Infinity]), "prev");
            newest.onsuccess = () => {
                if (newest.result) out.push(newest.result.value as Item);
            };
            // past every time of this value: the first key of the next one
            cursor.continue([view, value, Infinity]);
        };
    });
}

export async function loadNames(): Promise<Map<string, string>> {
    const db = await open();
    const store = db.transaction(NAMES, "readonly").objectStore(NAMES);
    const [keys, values] = await Promise.all([result(store.getAllKeys()), result(store.getAll())]);
    return new Map(keys.map((key, i) => [String(key), String(values[i])]));
}

export interface Stats {
    count: number;
    /**
     * Estimate: mean weight of a sample of records and of their index entries, times the count.
     * For 50,000 test records it said 34 MB; Chrome reported between 30 and 52 MB for the same
     * database, depending on when it last compacted it.
     */
    bytes: number;
}

export async function getStats(): Promise<Stats> {
    const db = await open();
    const store = db.transaction(ITEMS, "readonly").objectStore(ITEMS);
    // counted on an index: the marks left by "forget this item" are in none
    const [count, first] = await Promise.all([result(store.index("v_t").count()), result(store.getAll(null, 300))]);
    const sample = (first as Stored[]).filter(item => !item.gone);
    if (!sample.length) return { count, bytes: 0 };

    let weight = 0;
    for (const item of sample) {
        // the record, plus its key copied into each index next to the indexed fields
        weight += JSON.stringify(item).length;
        for (const path of Object.values(INDEXES)) {
            weight += item.key.length + path.reduce((sum, field) => sum + String(item[field as keyof Item]).length, 0);
        }
    }
    return { count, bytes: Math.round(weight / sample.length * count) };
}
