/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The saved layouts. Two DataStore keys:
 *   interfaccia-layouts  the user's own layouts
 *   interfaccia-state    which one is active, the keybinds of the built-in ones, which ones were kept
 */

import * as DataStore from "@api/DataStore";
import { Logger } from "@utils/Logger";
import { useEffect, useReducer } from "@webpack/common";

import { BUILTINS, DISCORD_ID, findBuiltin, type SavedLayout } from "./builtins";
import { checkLayout, cloneLayout, type Layout, type LayoutError } from "./model";

export const logger = new Logger("Interfaccia");

const LAYOUTS_KEY = "interfaccia-layouts";
const STATE_KEY = "interfaccia-state";
const MAX_CSS = 200_000;

interface Persisted {
    /** Id of the layout in use. It changes only once a layout has been kept. */
    active: string;
    /** Keybinds of the built-in layouts, which cannot be saved into them. */
    keybinds: Record<string, string>;
    /** layout id -> fingerprint of the version the user chose to keep. */
    kept: Record<string, string>;
}

let userLayouts: SavedLayout[] = [];
let persisted: Persisted = { active: DISCORD_ID, keybinds: {}, kept: {} };
let loaded = false;

// ---------------------------------------------------------------- change notice for the interface
const listeners = new Set<() => void>();
export function notify() {
    for (const listener of [...listeners]) listener();
}
export function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}
/** Re-renders the component whenever the layouts or the runtime state change. */
export function useStore() {
    const [, bump] = useReducer((n: number) => n + 1, 0);
    useEffect(() => subscribe(bump), []);
}

// ---------------------------------------------------------------- loading and saving
function sanitize(raw: unknown): SavedLayout | null {
    if (typeof raw !== "object" || raw === null) return null;
    const r = raw as Record<string, unknown>;
    const checked = checkLayout(r.layout);
    if (!checked.ok || typeof r.id !== "string" || !r.id) return null;
    return {
        id: r.id,
        name: typeof r.name === "string" && r.name.trim() ? r.name.trim().slice(0, 60) : "Layout",
        keybind: typeof r.keybind === "string" ? r.keybind : "",
        layout: checked.layout,
        css: typeof r.css === "string" ? r.css.slice(0, MAX_CSS) : "",
    };
}

export async function loadStore() {
    try {
        const [layouts, state] = await DataStore.getMany([LAYOUTS_KEY, STATE_KEY]);
        if (state && typeof state === "object") {
            persisted = {
                active: typeof state.active === "string" ? state.active : DISCORD_ID,
                keybinds: { ...state.keybinds },
                kept: { ...state.kept },
            };
        }
        userLayouts = [];
        let migrated = false;
        for (const raw of Array.isArray(layouts) ? layouts : []) {
            const record = sanitize(raw);
            if (!record || findBuiltin(record.id)) continue;
            userLayouts.push(record);
            // a document saved by an older version reads back with new defaults, so its fingerprint changes:
            // a version the user kept stays kept
            const old = persisted.kept[record.id];
            if (old && old !== fingerprint(record) && old === fingerprint({ layout: raw.layout, css: typeof raw.css === "string" ? raw.css : "" })) {
                persisted.kept[record.id] = fingerprint(record);
                migrated = true;
            }
            if (raw?.layout?.version !== record.layout.version) migrated = true;
        }
        // written back once in the current version, so the next start reads exactly what is kept
        if (migrated) {
            void saveLayouts();
            void saveState();
        }
    } catch (error) {
        logger.error("Could not read the saved layouts", error);
    }
    if (!getLayout(persisted.active)) persisted.active = DISCORD_ID;
    loaded = true;
    notify();
}

const saveLayouts = () => DataStore.set(LAYOUTS_KEY, userLayouts).catch(e => logger.error("Could not save the layouts", e));
const saveState = () => DataStore.set(STATE_KEY, persisted).catch(e => logger.error("Could not save the state", e));

export const isLoaded = () => loaded;

// ---------------------------------------------------------------- reading
export function allLayouts(): SavedLayout[] {
    return [
        ...BUILTINS.map(b => ({ ...b, keybind: persisted.keybinds[b.id] ?? "" })),
        ...userLayouts,
    ];
}

export function getLayout(id: string): SavedLayout | undefined {
    return allLayouts().find(l => l.id === id);
}

export const getActiveId = () => persisted.active;

/** Changes with every edit of the layout or of its CSS. */
export function fingerprint(record: Pick<SavedLayout, "layout" | "css">): string {
    const text = JSON.stringify(record.layout) + "\u0000" + record.css;
    let hash = 5381;
    for (let i = 0; i < text.length; i++) hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
    return `${text.length}:${hash}`;
}

/**
 * True when the user already kept this exact version once. A built-in layout cannot be edited by the user:
 * once kept it stays kept when an update of the plugin changes it.
 */
export function wasKept(record: SavedLayout): boolean {
    if (record.native) return true;
    if (record.builtin) return record.id in persisted.kept;
    return persisted.kept[record.id] === fingerprint(record);
}

export function uniqueName(base: string): string {
    const names = new Set(allLayouts().map(l => l.name.toLowerCase()));
    if (!names.has(base.toLowerCase())) return base;
    for (let n = 2; ; n++) {
        const candidate = `${base} ${n}`;
        if (!names.has(candidate.toLowerCase())) return candidate;
    }
}

// ---------------------------------------------------------------- writing
export function setActive(id: string, keep: SavedLayout | null) {
    persisted.active = id;
    if (keep) persisted.kept[keep.id] = fingerprint(keep);
    void saveState();
    notify();
}

const newId = () => `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** Adds a layout of the user's, or replaces the one with the same id. Built-in ones are never replaced. */
export function saveUserLayout(input: { id?: string; name: string; layout: Layout; css: string; keybind?: string; }): SavedLayout {
    const existing = input.id ? userLayouts.find(l => l.id === input.id) : undefined;
    const record: SavedLayout = {
        id: existing?.id ?? newId(),
        name: input.name.trim().slice(0, 60) || "Layout",
        keybind: input.keybind ?? existing?.keybind ?? "",
        layout: cloneLayout(input.layout),
        css: input.css.slice(0, MAX_CSS),
    };
    userLayouts = existing ? userLayouts.map(l => l.id === record.id ? record : l) : [...userLayouts, record];
    void saveLayouts();
    notify();
    return record;
}

/** Puts back a saved version that a trial wrote over and the user did not keep. */
export function restoreSaved(record: SavedLayout) {
    if (record.builtin || !userLayouts.some(l => l.id === record.id)) return;
    userLayouts = userLayouts.map(l => l.id === record.id ? { ...record, layout: cloneLayout(record.layout) } : l);
    void saveLayouts();
    notify();
}

export function duplicateLayout(id: string): SavedLayout | null {
    const source = getLayout(id);
    if (!source) return null;
    return saveUserLayout({ name: uniqueName(`${source.name} copy`), layout: source.layout, css: source.css });
}

export function renameLayout(id: string, name: string) {
    const record = userLayouts.find(l => l.id === id);
    if (!record || !name.trim()) return;
    record.name = name.trim().slice(0, 60);
    void saveLayouts();
    notify();
}

export function deleteLayout(id: string) {
    if (!userLayouts.some(l => l.id === id)) return;
    userLayouts = userLayouts.filter(l => l.id !== id);
    delete persisted.kept[id];
    if (persisted.active === id) persisted.active = DISCORD_ID;
    void saveLayouts();
    void saveState();
    notify();
}

export function setKeybind(id: string, combo: string) {
    // one combination, one layout
    for (const l of userLayouts) if (combo && l.keybind === combo) l.keybind = "";
    for (const key of Object.keys(persisted.keybinds)) if (combo && persisted.keybinds[key] === combo) delete persisted.keybinds[key];

    const mine = userLayouts.find(l => l.id === id);
    if (mine) mine.keybind = combo;
    else if (findBuiltin(id)) {
        if (combo) persisted.keybinds[id] = combo;
        else delete persisted.keybinds[id];
    }
    void saveLayouts();
    void saveState();
    notify();
}

// ---------------------------------------------------------------- files
export function exportText(record: SavedLayout): string {
    return JSON.stringify({ interfaccia: record.layout.version, name: record.name, layout: record.layout, css: record.css }, null, 4);
}

/** A file made by Export, or a bare layout document. */
export function importText(text: string): { ok: true; record: SavedLayout; } | { ok: false; errors: LayoutError[]; } {
    let value: unknown;
    try {
        value = JSON.parse(text);
    } catch (error) {
        return { ok: false, errors: [{ line: 0, message: `This is not valid JSON: ${String((error as Error)?.message ?? error)}` }] };
    }
    const wrapped = typeof value === "object" && value !== null && "layout" in value;
    const file = (wrapped ? value : { layout: value }) as Record<string, unknown>;
    const checked = checkLayout(file.layout);
    if (!checked.ok) return checked;
    const name = typeof file.name === "string" && file.name.trim() ? file.name.trim() : "Imported layout";
    return { ok: true, record: saveUserLayout({ name: uniqueName(name), layout: checked.layout, css: typeof file.css === "string" ? file.css : "" }) };
}
