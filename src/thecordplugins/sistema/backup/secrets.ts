/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Plugin options can hold credentials for other services. They are found two ways: a list of
 * the ones we know, and the option's name (any text option whose name says key, token, session,
 * password and so on), so a plugin added later is covered without touching this file. A name
 * that only looks like a credential costs little: that one text is left out of the backup and
 * the copy on the PC is kept at restore.
 *
 * Only the engine's settings object is looked at. Discord's token lives elsewhere (Discord's own
 * storage) and nothing here reads it.
 *
 * Pure: no engine, Electron or Node imports (the test script loads it on its own).
 */

/** Credentials we know by name: [plugin, option]. Chat: src/thecordplugins/chat/settings.ts. */
const KNOWN: [string, string][] = [
    ["Chat", "deeplApiKey"],
    ["Chat", "kagiSession"]
];

const SECRET_NAME = /api[-_]?key|access[-_]?key|private[-_]?key|secret|token|passw|passphrase|session|cookie|credential|bearer|auth(?!or)|webhook/i;
const UNSAFE_SEGMENTS = new Set(["__proto__", "constructor", "prototype"]);
const MAX_DEPTH = 6;

type Dict = Record<string, any>;

function isDict(value: unknown): value is Dict {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isSecretName(name: string): boolean {
    return SECRET_NAME.test(name);
}

/** Paths (as segments, starting with "plugins") of the non-empty text options that hold credentials. */
export function findSecretPaths(settings: unknown): string[][] {
    const found: string[][] = [];
    if (!isDict(settings) || !isDict(settings.plugins)) return found;

    function walk(node: Dict, path: string[], pluginName: string) {
        for (const [key, value] of Object.entries(node)) {
            if (UNSAFE_SEGMENTS.has(key)) continue;
            if (typeof value === "string") {
                const known = path.length === 2 && KNOWN.some(([p, o]) => p === pluginName && o === key);
                if (value !== "" && (known || isSecretName(key))) found.push([...path, key]);
            } else if (isDict(value) && path.length < MAX_DEPTH) {
                walk(value, [...path, key], pluginName);
            }
        }
    }

    for (const [pluginName, options] of Object.entries(settings.plugins)) {
        if (UNSAFE_SEGMENTS.has(pluginName) || !isDict(options)) continue;
        walk(options, ["plugins", pluginName], pluginName);
    }
    return found;
}

function getAt(root: unknown, path: string[]): unknown {
    let node: unknown = root;
    for (const segment of path) {
        if (!isDict(node) || !Object.prototype.hasOwnProperty.call(node, segment)) return undefined;
        node = node[segment];
    }
    return node;
}

function isSafePath(path: unknown): path is string[] {
    return Array.isArray(path)
        && path.length >= 3 && path.length <= MAX_DEPTH + 1
        && path[0] === "plugins"
        && path.every(segment => typeof segment === "string" && segment.length <= 200 && !UNSAFE_SEGMENTS.has(segment));
}

/** A copy of the settings without the credentials, and the paths that were taken out. */
export function stripSecrets<T>(settings: T): { settings: T; omitted: string[][]; } {
    const copy = JSON.parse(JSON.stringify(settings)) as T;
    const omitted = findSecretPaths(copy);
    for (const path of omitted) {
        const parent = getAt(copy, path.slice(0, -1));
        if (isDict(parent)) delete parent[path[path.length - 1]];
    }
    return { settings: copy, omitted };
}

/**
 * Before a restore replaces the settings: the credentials already on this PC are written into
 * the incoming settings wherever the backup has none. `omitted` is the manifest's list; the
 * settings on the PC are scanned too, for credentials the backup never knew.
 * A plugin the backup does not mention at all keeps its whole entry from the PC, so its
 * credential does not arrive alone with the plugin switched off.
 * Changes `incoming`. Returns how many credentials were kept.
 */
export function keepLocalSecrets(incoming: unknown, local: unknown, omitted: unknown): number {
    if (!isDict(incoming) || !isDict(local) || !isDict(local.plugins)) return 0;
    if (!isDict(incoming.plugins)) incoming.plugins = {};

    const paths = new Map<string, string[]>();
    for (const path of Array.isArray(omitted) ? omitted : []) if (isSafePath(path)) paths.set(JSON.stringify(path), path);
    for (const path of findSecretPaths(local)) if (isSafePath(path)) paths.set(JSON.stringify(path), path);

    let kept = 0;
    for (const path of paths.values()) {
        const mine = getAt(local, path);
        if (typeof mine !== "string" || mine === "") continue;
        const theirs = getAt(incoming, path);
        if (typeof theirs === "string" && theirs !== "") continue;

        const pluginName = path[1];
        if (!isDict(incoming.plugins[pluginName])) {
            incoming.plugins[pluginName] = JSON.parse(JSON.stringify(local.plugins[pluginName]));
            kept++;
            continue;
        }

        let node: Dict = incoming;
        for (const segment of path.slice(0, -1)) {
            if (!isDict(node[segment])) node[segment] = {};
            node = node[segment];
        }
        node[path[path.length - 1]] = mine;
        kept++;
    }
    return kept;
}
