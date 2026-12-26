/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * DataStore values are stored by IndexedDB with the structured clone algorithm, so they can
 * hold what JSON cannot: Blob, File, ArrayBuffer, typed arrays, Map, Set, Date, RegExp, BigInt,
 * undefined, NaN. encodeValue turns a value into a JSON tree where each of those is an object
 * tagged with "$tc", plus a list of binary parts (written as separate files); decodeValue
 * gives the value back.
 *
 * Not kept: two references to the same object come back as two objects, and typed arrays
 * that shared one buffer come back with a buffer each. A value that refers to itself, or holds
 * something that is neither plain data nor one of the types above, is refused with an error:
 * the caller leaves that key out and says so.
 *
 * Pure: no engine, Electron or Node imports (the test script loads it on its own).
 */

const TAG = "$tc";
/** Binary parts up to this size stay in the JSON as base64 instead of becoming a file each. */
export const INLINE_BYTES = 2048;
const MAX_DEPTH = 200;

export type Tree = null | boolean | number | string | Tree[] | { [key: string]: Tree; };

export interface Encoded {
    tree: Tree;
    binaries: Uint8Array[];
}

export class UnsupportedValueError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "UnsupportedValueError";
    }
}

const VIEW_KINDS = [
    "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array",
    "Float16Array", "Float32Array", "Float64Array", "BigInt64Array", "BigUint64Array", "DataView"
] as const;

function isBlob(value: unknown): value is Blob {
    return typeof Blob !== "undefined" && value instanceof Blob;
}

function isFile(value: unknown): value is File {
    return typeof File !== "undefined" && value instanceof File;
}

function isPlainObject(value: object): boolean {
    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
}

function toBase64(bytes: Uint8Array): string {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000)
        binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
}

function fromBase64(text: string): Uint8Array {
    const binary = atob(text);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

/** Bytes held in Blobs and buffers, without reading them: enough to skip a large key early. */
export function binaryBytes(value: unknown, depth = 0, seen = new Set<object>()): number {
    if (value === null || typeof value !== "object" || depth > MAX_DEPTH || seen.has(value)) return 0;
    seen.add(value);
    if (isBlob(value)) return value.size;
    if (value instanceof ArrayBuffer) return value.byteLength;
    if (ArrayBuffer.isView(value)) return value.byteLength;
    if (value instanceof Date || value instanceof RegExp) return 0;

    let total = 0;
    if (value instanceof Map) {
        for (const [k, v] of value) total += binaryBytes(k, depth + 1, seen) + binaryBytes(v, depth + 1, seen);
    } else if (value instanceof Set || Array.isArray(value)) {
        for (const v of value) total += binaryBytes(v, depth + 1, seen);
    } else {
        for (const v of Object.values(value)) total += binaryBytes(v, depth + 1, seen);
    }
    return total;
}

function plainFrom(entries: [string, unknown][]): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    // defineProperty, not assignment: a key named __proto__ must stay a plain key
    for (const [k, v] of entries)
        Object.defineProperty(out, k, { value: v, enumerable: true, writable: true, configurable: true });
    return out;
}

export async function encodeValue(value: unknown, inlineBytes = INLINE_BYTES): Promise<Encoded> {
    const binaries: Uint8Array[] = [];
    // the objects we are inside of right now: meeting one again means the value refers to itself
    const open = new Set<object>();

    function binary(bytes: Uint8Array): { [key: string]: Tree; } {
        if (bytes.byteLength <= inlineBytes) return { b64: toBase64(bytes) };
        binaries.push(bytes);
        return { bin: binaries.length - 1 };
    }

    async function walk(v: unknown, depth: number): Promise<Tree> {
        if (v === null) return null;
        switch (typeof v) {
            case "string":
            case "boolean":
                return v;
            case "number":
                if (Number.isNaN(v)) return { [TAG]: "number", v: "NaN" };
                if (v === Infinity) return { [TAG]: "number", v: "Infinity" };
                if (v === -Infinity) return { [TAG]: "number", v: "-Infinity" };
                if (Object.is(v, -0)) return { [TAG]: "number", v: "-0" };
                return v;
            case "undefined":
                return { [TAG]: "undefined" };
            case "bigint":
                return { [TAG]: "bigint", v: v.toString() };
            case "function":
            case "symbol":
                throw new UnsupportedValueError(`A ${typeof v} cannot be saved`);
        }

        const obj = v as object;
        if (depth > MAX_DEPTH) throw new UnsupportedValueError("The value is nested too deeply");
        if (open.has(obj)) throw new UnsupportedValueError("The value refers to itself");

        if (obj instanceof Date) {
            const time = obj.getTime();
            return { [TAG]: "Date", v: Number.isNaN(time) ? null : time };
        }
        if (obj instanceof RegExp) return { [TAG]: "RegExp", source: obj.source, flags: obj.flags };
        if (isFile(obj)) {
            const bytes = new Uint8Array(await obj.arrayBuffer());
            return { [TAG]: "File", name: obj.name, type: obj.type, lastModified: obj.lastModified, ...binary(bytes) };
        }
        if (isBlob(obj)) {
            const bytes = new Uint8Array(await obj.arrayBuffer());
            return { [TAG]: "Blob", type: obj.type, ...binary(bytes) };
        }
        if (obj instanceof ArrayBuffer) return { [TAG]: "ArrayBuffer", ...binary(new Uint8Array(obj.slice(0))) };
        if (ArrayBuffer.isView(obj)) {
            const kind = obj.constructor.name;
            if (!(VIEW_KINDS as readonly string[]).includes(kind))
                throw new UnsupportedValueError(`A ${kind} cannot be saved`);
            // only the bytes the view shows, copied: the buffer behind it may be larger or shared
            const bytes = new Uint8Array(obj.buffer, obj.byteOffset, obj.byteLength).slice();
            return { [TAG]: "View", kind, ...binary(bytes) };
        }
        if (obj instanceof Error)
            return { [TAG]: "Error", name: obj.name, message: obj.message, stack: obj.stack ?? null };

        open.add(obj);
        try {
            if (obj instanceof Map) {
                const entries: Tree[] = [];
                for (const [k, item] of obj) entries.push([await walk(k, depth + 1), await walk(item, depth + 1)]);
                return { [TAG]: "Map", v: entries };
            }
            if (obj instanceof Set) {
                const items: Tree[] = [];
                for (const item of obj) items.push(await walk(item, depth + 1));
                return { [TAG]: "Set", v: items };
            }
            if (Array.isArray(obj)) {
                const items: Tree[] = [];
                // by index, so the holes of a sparse array are visited too (they become undefined)
                for (let i = 0; i < obj.length; i++) items.push(await walk(obj[i], depth + 1));
                return items;
            }
            if (!isPlainObject(obj))
                throw new UnsupportedValueError(`A ${obj.constructor?.name ?? "non-plain object"} cannot be saved`);

            const entries: [string, Tree][] = [];
            for (const [k, item] of Object.entries(obj)) entries.push([k, await walk(item, depth + 1)]);
            const out = plainFrom(entries) as { [key: string]: Tree; };
            // a plain object that happens to use our tag name as a key is wrapped, so it is not read as a tag
            return Object.prototype.hasOwnProperty.call(out, TAG) ? { [TAG]: "Object", v: out } : out;
        } finally {
            open.delete(obj);
        }
    }

    return { tree: await walk(value, 0), binaries };
}

export function decodeValue(tree: unknown, binaries: readonly Uint8Array[]): unknown {
    function bytesOf(node: Record<string, unknown>): Uint8Array {
        if (typeof node.b64 === "string") return fromBase64(node.b64);
        if (typeof node.bin === "number" && Number.isInteger(node.bin) && node.bin >= 0 && node.bin < binaries.length)
            return binaries[node.bin];
        throw new Error("A binary part of the value is missing");
    }

    /** A buffer of its own, starting at 0: what a typed array of any element size needs. */
    function bufferOf(node: Record<string, unknown>): ArrayBuffer {
        const bytes = bytesOf(node);
        const copy = new Uint8Array(bytes.byteLength);
        copy.set(bytes);
        return copy.buffer;
    }

    function walk(v: unknown, depth: number): unknown {
        if (v === null || typeof v !== "object") return v;
        if (depth > MAX_DEPTH) throw new Error("The value is nested too deeply");
        if (Array.isArray(v)) return v.map(item => walk(item, depth + 1));

        const node = v as Record<string, unknown>;
        if (!Object.prototype.hasOwnProperty.call(node, TAG))
            return plainFrom(Object.entries(node).map(([k, item]) => [k, walk(item, depth + 1)]));

        switch (node[TAG]) {
            case "undefined":
                return undefined;
            case "number":
                switch (node.v) {
                    case "NaN": return NaN;
                    case "Infinity": return Infinity;
                    case "-Infinity": return -Infinity;
                    case "-0": return -0;
                }
                break;
            case "bigint":
                if (typeof node.v === "string" && /^-?\d+$/.test(node.v)) return BigInt(node.v);
                break;
            case "Date":
                return new Date(typeof node.v === "number" ? node.v : NaN);
            case "RegExp":
                if (typeof node.source === "string" && typeof node.flags === "string")
                    return new RegExp(node.source, node.flags);
                break;
            case "Map":
                if (Array.isArray(node.v))
                    return new Map(node.v.map(entry => {
                        if (!Array.isArray(entry) || entry.length !== 2) throw new Error("Damaged Map entry");
                        return [walk(entry[0], depth + 1), walk(entry[1], depth + 1)] as [unknown, unknown];
                    }));
                break;
            case "Set":
                if (Array.isArray(node.v)) return new Set(node.v.map(item => walk(item, depth + 1)));
                break;
            case "Object":
                if (node.v !== null && typeof node.v === "object" && !Array.isArray(node.v))
                    return plainFrom(Object.entries(node.v).map(([k, item]) => [k, walk(item, depth + 1)]));
                break;
            case "ArrayBuffer":
                return bufferOf(node);
            case "View": {
                const kind = VIEW_KINDS.find(k => k === node.kind);
                const ctor = kind && (globalThis as Record<string, any>)[kind];
                if (!ctor) break;
                return new ctor(bufferOf(node));
            }
            case "Blob":
                return new Blob([bufferOf(node)], { type: typeof node.type === "string" ? node.type : "" });
            case "File":
                return new File([bufferOf(node)], typeof node.name === "string" ? node.name : "file", {
                    type: typeof node.type === "string" ? node.type : "",
                    lastModified: typeof node.lastModified === "number" ? node.lastModified : undefined
                });
            case "Error": {
                const error = new Error(typeof node.message === "string" ? node.message : "");
                if (typeof node.name === "string") error.name = node.name;
                if (typeof node.stack === "string") error.stack = node.stack;
                return error;
            }
        }
        throw new Error(`Unknown or damaged value of type "${String(node[TAG])}"`);
    }

    return walk(tree, 0);
}
