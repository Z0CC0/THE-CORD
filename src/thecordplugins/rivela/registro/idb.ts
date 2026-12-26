/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Promises over plain IndexedDB, only the calls Testcord's MessageLoggerTestcord makes
 * through the `idb` package (openDB, transaction().store / .done, get, put, delete, count,
 * getAll, openCursor + cursor.continue(), index(), countFromIndex, clear). Written for
 * this port in the shape of `idb`'s API so db.ts stays as Testcord wrote it; no code of
 * `idb` is copied. One difference: a write that throws at once (DataCloneError) comes
 * back as a rejected promise, which is what db.ts's putRecord retry expects.
 */

type Key = IDBValidKey | IDBKeyRange;

function request<T>(req: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        const done = () => { req.removeEventListener("success", ok); req.removeEventListener("error", fail); };
        const ok = () => { done(); resolve(req.result); };
        const fail = () => { done(); reject(req.error); };
        req.addEventListener("success", ok);
        req.addEventListener("error", fail);
    });
}

/** Runs a store call; one that throws right away becomes a rejected promise. */
function call<T>(fn: () => IDBRequest<T>): Promise<T> {
    try {
        return request(fn());
    } catch (error) {
        return Promise.reject(error);
    }
}

export class Cursor<T> {
    constructor(private req: IDBRequest<IDBCursorWithValue | null>, private cursor: IDBCursorWithValue) { }

    get value(): T {
        return this.cursor.value;
    }

    continue(): Promise<Cursor<T> | null> {
        this.cursor.continue();
        return openedCursor<T>(this.req);
    }
}

function openedCursor<T>(req: IDBRequest<IDBCursorWithValue | null>): Promise<Cursor<T> | null> {
    return request(req).then(cursor => cursor ? new Cursor<T>(req, cursor) : null);
}

export class Index<T> {
    constructor(private index: IDBIndex) { }

    count(key?: Key) {
        return call(() => this.index.count(key));
    }

    getAll(key?: Key): Promise<T[]> {
        return call(() => this.index.getAll(key));
    }

    openCursor(range?: Key | null, direction?: IDBCursorDirection) {
        try {
            return openedCursor<T>(this.index.openCursor(range, direction));
        } catch (error) {
            return Promise.reject(error);
        }
    }
}

export class Store<T> {
    constructor(private store: IDBObjectStore) { }

    get(key: IDBValidKey): Promise<T | undefined> {
        return call(() => this.store.get(key));
    }

    getAll(): Promise<T[]> {
        return call(() => this.store.getAll());
    }

    put(value: unknown, key?: IDBValidKey): Promise<IDBValidKey> {
        return call(() => this.store.put(value, key));
    }

    delete(key: Key): Promise<undefined> {
        return call(() => this.store.delete(key));
    }

    count(key?: Key) {
        return call(() => this.store.count(key));
    }

    clear(): Promise<undefined> {
        return call(() => this.store.clear());
    }

    openCursor(range?: Key | null, direction?: IDBCursorDirection) {
        try {
            return openedCursor<T>(this.store.openCursor(range, direction));
        } catch (error) {
            return Promise.reject(error);
        }
    }

    index(name: string) {
        return new Index<T>(this.store.index(name));
    }

    createIndex(name: string, keyPath: string | string[]) {
        return this.store.createIndex(name, keyPath);
    }
}

export class Transaction<T> {
    /** Resolves when the transaction commits, rejects when it fails or is aborted. */
    readonly done: Promise<void>;

    constructor(private tx: IDBTransaction, private name: string) {
        this.done = new Promise((resolve, reject) => {
            tx.addEventListener("complete", () => resolve());
            tx.addEventListener("error", () => reject(tx.error));
            tx.addEventListener("abort", () => reject(tx.error ?? new DOMException("AbortError", "AbortError")));
        });
        // nobody awaits done on every path: an aborted read must not surface as an unhandled rejection
        this.done.catch(() => { });
    }

    get store() {
        return new Store<T>(this.tx.objectStore(this.name));
    }

    objectStore(name: string) {
        return new Store<T>(this.tx.objectStore(name));
    }
}

export class Database<T> {
    constructor(private db: IDBDatabase) { }

    transaction(name: string, mode: IDBTransactionMode = "readonly") {
        return new Transaction<T>(this.db.transaction(name, mode), name);
    }

    get(name: string, key: IDBValidKey) {
        return this.transaction(name).store.get(key);
    }

    getAll(name: string) {
        return this.transaction(name).store.getAll();
    }

    count(name: string) {
        return this.transaction(name).store.count();
    }

    countFromIndex(name: string, index: string, key?: Key) {
        return this.transaction(name).store.index(index).count(key);
    }

    clear(name: string) {
        return this.transaction(name, "readwrite").store.clear();
    }

    createObjectStore(name: string, options?: IDBObjectStoreParameters) {
        return new Store<T>(this.db.createObjectStore(name, options));
    }

    close() {
        this.db.close();
    }
}

export function openDB<T>(name: string, version: number, { upgrade }: { upgrade?(database: Database<T>): void; } = {}): Promise<Database<T>> {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(name, version);
        req.addEventListener("upgradeneeded", () => upgrade?.(new Database<T>(req.result)));
        req.addEventListener("success", () => resolve(new Database<T>(req.result)));
        req.addEventListener("error", () => reject(req.error));
    });
}
