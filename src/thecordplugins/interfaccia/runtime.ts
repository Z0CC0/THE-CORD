/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * What happens in the page: resolve the anchors, write the stylesheet, put the class on <html>, and take it
 * all away again. The page is changed in four places only, all undone by clear():
 *   the class on <html> and three <style> elements in <head> (the layout, the user's CSS, the measured lengths).
 *
 * Why it stays on: Discord renders <html> through a React head manager that writes the whole class and style
 * attributes whenever it updates (a title change, a theme change, navigation), which takes our class away.
 * A MutationObserver puts it back before the next frame is painted, and nothing of ours lives in the style
 * attribute. Selectors that matched once are kept while their element is away for a moment (Discord swapping
 * views), so the stylesheet does not change when the page does: views that need Discord's own arrangement are
 * told apart inside the stylesheet (engine.ts).
 */

import { showToast } from "@webpack/common";

import { ANCHOR_IDS, type AnchorHit, type AnchorId, ANCHORS, INNER, resolveAnchors, type ResolvedSelectors, toSelectors } from "./anchors";
import { DISCORD_ID, type SavedLayout } from "./builtins";
import { buildCss, ROOT_CLASS } from "./engine";
import { type PieceId } from "./model";
import { getActiveId, getLayout, logger, notify, restoreSaved, setActive, wasKept } from "./store";

const STYLE_ID = "tc-interfaccia-css";
const USER_STYLE_ID = "tc-interfaccia-user-css";
const LENGTH_STYLE_ID = "tc-interfaccia-len";

/** Anchors a window layout cannot do without. */
const REQUIRED: AnchorId[] = ["base", "content", "sidebar", "titleBar", "servers", "channels", "user", "chat"];
const SHELL: AnchorId[] = ["base", "content", "sidebar", "servers", "channels", "user", "chat"];

const WATCH_MS = 1500;
/** Checks in a row an anchor has to be missing before it counts as lost. */
const LOST_AFTER = 2;

export interface ConfirmState {
    /** The layout on trial. */
    record: SavedLayout;
    endsAt: number;
    /** The saved version this trial wrote over, put back if the trial is not kept. */
    replaced: SavedLayout | null;
}

interface Runtime {
    running: boolean;
    /** What is applied right now (a saved layout, or the builder's draft). */
    applied: SavedLayout | null;
    hits: Record<AnchorId, AnchorHit> | null;
    skipped: PieceId[];
    shell: boolean;
    confirm: ConfirmState | null;
    builderOpen: boolean;
    /** False until Discord's window is on screen: nothing is written before, so the layout arrives in one step. */
    ready: boolean;
}

export const runtime: Runtime = {
    running: false, applied: null, hits: null, skipped: [], shell: false, confirm: null, builderOpen: false, ready: false,
};

// ---------------------------------------------------------------- history, for the console
export interface HistoryEntry {
    time: string;
    event: "applied" | "cleared" | "reverted" | "kept" | "anchor lost" | "anchor back" | "class restored" | "style restored" | "selectors changed" | "waiting" | "ready";
    reason: string;
    /** How many times in a row the same thing happened (a head manager rewriting <html> on every title change). */
    count: number;
}

const HISTORY_MAX = 200;
const history: HistoryEntry[] = [];

export function note(event: HistoryEntry["event"], reason: string) {
    const last = history[history.length - 1];
    const now = new Date();
    if (last && last.event === event && last.reason === reason && now.getTime() - Date.parse(last.time) < 60_000) {
        last.count++;
        last.time = now.toISOString();
        return;
    }
    history.push({ time: now.toISOString(), event, reason, count: 1 });
    if (history.length > HISTORY_MAX) history.splice(0, history.length - HISTORY_MAX);
}

/** Vencord.Plugins.plugins.Interfaccia.history(): what the layout did and why, oldest first. */
export function getHistory(): HistoryEntry[] {
    const copy = history.map(h => ({ ...h }));
    console.table(copy);
    return copy;
}

// ---------------------------------------------------------------- state of the page
let lastCss = "";
let lastUserCss: string | null = null;
let lastLengths = "";
/** anchor -> the selector that matched last: kept while the element is away for a moment */
let sticky: Partial<Record<AnchorId, string>> = {};
const misses: Partial<Record<AnchorId, number>> = {};
const lengths: Partial<Record<PieceId, number>> = {};
let measured: Array<{ id: PieceId; element: Element; observer: ResizeObserver; }> = [];
let measureIds: PieceId[] = [];
let watchTimer: ReturnType<typeof setInterval> | undefined;
let confirmTimer: ReturnType<typeof setTimeout> | undefined;
let soonTimer: ReturnType<typeof setTimeout> | undefined;
let pageObserver: MutationObserver | null = null;
let ticks = 0;
let startedAt = 0;
let toastShown = false;
let confirmSeconds = 15;

export function setConfirmSeconds(seconds: number) {
    confirmSeconds = Math.min(120, Math.max(5, Math.round(seconds) || 15));
}

/** True while a layout of ours should be on the page. */
const wanted = () => runtime.running && runtime.ready && !!runtime.applied && !runtime.applied.native;

// ---------------------------------------------------------------- the page
function styleElement(id: string): HTMLStyleElement {
    let style = document.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
        style = document.createElement("style");
        style.id = id;
        document.head.append(style);
    }
    return style;
}

function stopMeasuring() {
    for (const m of measured) m.observer.disconnect();
    measured = [];
}

/** Gives Discord back untouched. */
function clear(reason: string) {
    const had = document.documentElement.classList.contains(ROOT_CLASS) || !!document.getElementById(STYLE_ID);
    document.documentElement.classList.remove(ROOT_CLASS);
    for (const id of [STYLE_ID, USER_STYLE_ID, LENGTH_STYLE_ID]) document.getElementById(id)?.remove();
    stopMeasuring();
    lastCss = "";
    lastUserCss = null;
    lastLengths = "";
    if (had) note("cleared", reason);
}

function writeLengths() {
    const decls = measureIds.filter(id => lengths[id]).map(id => `--tci-len-${id}:${lengths[id]}px`);
    const text = decls.length ? `html.${ROOT_CLASS}{${decls.join(";")}}` : "";
    if (text === lastLengths && document.getElementById(LENGTH_STYLE_ID)) return;
    lastLengths = text;
    styleElement(LENGTH_STYLE_ID).textContent = text;
}

/** A piece that takes "what it needs" in a shared strip: the page tells the stylesheet how much that is. */
function syncMeasuring() {
    const record = runtime.applied;
    const want = record && !record.native ? measureIds : [];
    // already watching the right elements
    const current = want.map(id => runtime.hits?.[id as AnchorId]?.element ?? null);
    if (measured.length === want.length && measured.every((m, i) => m.id === want[i] && m.element === current[i] && m.element.isConnected)) return;

    stopMeasuring();
    for (let i = 0; i < want.length; i++) {
        const id = want[i];
        const element = current[i] as HTMLElement | null;
        if (!element?.isConnected) continue;
        const observer = new ResizeObserver(() => {
            const dock = runtime.applied?.layout.pieces[id].dock;
            const vertical = dock === "left" || dock === "right";
            const length = Math.round(vertical ? element.offsetHeight : element.offsetWidth);
            // a piece taken out of the page for a moment measures 0: keep the last real length
            if (length > 0 && lengths[id] !== length) {
                lengths[id] = length;
                writeLengths();
            }
        });
        observer.observe(element);
        measured.push({ id, element, observer });
    }
}

/** Resolves the anchors and keeps the selectors that matched; records what was lost and what came back. */
function resolve(reason: string) {
    runtime.hits = resolveAnchors(document);
    for (const id of ANCHOR_IDS) {
        const hit = runtime.hits[id];
        if (hit.found) {
            if ((misses[id] ?? 0) >= LOST_AFTER && REQUIRED.includes(id)) note("anchor back", `${id} (${reason})`);
            misses[id] = 0;
            sticky[id] = hit.selector!;
        } else if (REQUIRED.includes(id) && sticky[id]) {
            misses[id] = (misses[id] ?? 0) + 1;
            if (misses[id] === LOST_AFTER) note("anchor lost", `${id}: ${hit.problem} (${reason})`);
        }
    }
}

/** The selectors the stylesheet is written with: the live match, or the last one while the element is away. */
function selectors(): ResolvedSelectors {
    const live = toSelectors(runtime.hits!);
    const out = {} as ResolvedSelectors;
    for (const id of ANCHOR_IDS) out[id] = runtime.hits![id].found ? live[id] : (sticky[id] ?? live[id]);
    return out;
}

/** Writes the stylesheet for what is applied, from the anchors already resolved. */
function render(reason: string) {
    if (!runtime.running || !runtime.hits) return;
    const record = runtime.applied;

    const quiet = reason === "watch";
    if (!record || record.native || !runtime.ready) {
        const had = !!lastCss;
        clear(reason);
        runtime.skipped = [];
        runtime.shell = true;
        measureIds = [];
        if (had || !quiet) notify();
        return;
    }

    const built = buildCss(record.layout, selectors());
    const changed = built.css !== lastCss || built.shell !== runtime.shell || built.skipped.join() !== runtime.skipped.join();
    runtime.skipped = built.skipped;
    runtime.shell = built.shell;
    measureIds = built.measure;

    const fresh = !document.documentElement.classList.contains(ROOT_CLASS);
    if (built.css !== lastCss || !document.getElementById(STYLE_ID)) {
        styleElement(STYLE_ID).textContent = built.css;
        if (lastCss && built.css !== lastCss && reason === "watch") note("selectors changed", "a piece of Discord matched another selector");
        lastCss = built.css;
    }
    if (record.css !== lastUserCss || !document.getElementById(USER_STYLE_ID)) {
        styleElement(USER_STYLE_ID).textContent = record.css;
        lastUserCss = record.css;
    }
    writeLengths();
    document.documentElement.classList.add(ROOT_CLASS);
    if (fresh) note("applied", `${record.id} (${reason})`);

    syncMeasuring();
    // the slow check runs every second and a half: the interface only hears about what changed
    if (changed || !quiet) notify();
}

/** Resolves the anchors again and rewrites the stylesheet for what is applied. Safe to call at any time. */
export function refresh(reason = "asked") {
    if (!runtime.running) return;
    resolve(reason);
    render(reason);
}

/** Navigation and resizing: look at the page again a moment later, once Discord has drawn it. */
export function refreshSoon(reason = "navigation", delay = 300) {
    if (!runtime.running) return;
    clearTimeout(soonTimer);
    soonTimer = setTimeout(() => watch(reason), delay);
}

// ---------------------------------------------------------------- watching
/** Discord's head manager rewrote <html>, or something took our styles out: put them back before the next frame. */
function onPageMutation(records: MutationRecord[]) {
    if (!wanted()) return;
    let classGone = false;
    let styleGone = false;
    for (const r of records) {
        if (r.type === "attributes" && r.target === document.documentElement) classGone ||= !document.documentElement.classList.contains(ROOT_CLASS);
        if (r.type === "childList") for (const n of r.removedNodes) styleGone ||= n instanceof HTMLStyleElement && [STYLE_ID, USER_STYLE_ID, LENGTH_STYLE_ID].includes(n.id);
    }
    if (classGone) {
        document.documentElement.classList.add(ROOT_CLASS);
        note("class restored", "the page rewrote the class attribute of <html>");
    }
    if (styleGone) {
        note("style restored", "a style element of the layout was taken out of <head>");
        render("style restored");
    }
}

function startObserving() {
    pageObserver?.disconnect();
    pageObserver = new MutationObserver(onPageMutation);
    pageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    pageObserver.observe(document.head, { childList: true });
}

/** True once Discord's interface is on screen: before that nothing can be found and nothing is wrong. */
function appIsUp(): boolean {
    return !!document.querySelector("#app-mount nav, #app-mount main");
}

/**
 * The cheap check that runs all the time: are the elements we know still in the page? Only when one is not
 * are the anchors looked up again, and every so often anyway for the pieces that come and go (members, chat).
 */
function watch(reason = "watch") {
    if (!runtime.running) return;
    ticks++;
    const { hits } = runtime;
    const stale = !hits || REQUIRED.some(id => !hits[id].found || !hits[id].element?.isConnected);
    if (stale || ticks % 5 === 0 || reason !== "watch") resolve(reason);

    if (!runtime.ready) {
        const complete = SHELL.every(id => runtime.hits![id].found);
        // a Discord whose window is up but whose pieces are not all found gets what is safe, after a while
        if (complete || (appIsUp() && Date.now() - startedAt > 8000) || Date.now() - startedAt > 60_000) {
            runtime.ready = true;
            note("ready", complete ? "every piece of the window was found" : "not every piece was found: only what is safe is applied");
            if (appIsUp()) reportMissing();
        } else {
            return;
        }
    }
    render(reason);
}

function reportMissing() {
    if (toastShown || !runtime.applied || runtime.applied.native) return;
    const missing = missingAnchors();
    if (!missing.length) return;
    toastShown = true;
    logger.warn("Anchors not found:", missing.map(m => `${m.id} (${m.problem})`).join(", "));
    showToast({
        text: `After a Discord update these pieces could not be found: ${missing.map(m => m.label).join(", ")}`,
        variant: "critical",
        duration: 9000,
        position: "bottom",
    });
}

// ---------------------------------------------------------------- anchors that cannot be found
export function missingAnchors(): AnchorHit[] {
    if (!runtime.hits) return [];
    // a piece away for a moment while Discord swaps views is not missing
    return REQUIRED.map(id => runtime.hits![id]).filter(hit => !hit.found && !sticky[hit.id]);
}

// ---------------------------------------------------------------- applying
function applyRecord(record: SavedLayout | null, reason: string) {
    const before = runtime.applied;
    runtime.applied = record;
    if (before && record && before.id !== record.id && document.documentElement.classList.contains(ROOT_CLASS) && !record.native) {
        note("applied", `${record.id} (${reason})`);
    }
    if (!runtime.hits) resolve(reason);
    render(reason);
}

function endConfirm() {
    clearTimeout(confirmTimer);
    confirmTimer = undefined;
    runtime.confirm = null;
}

/** Ends a trial without keeping it: the saved version it wrote over comes back (unless it is the one named). */
function abandonTrial(keepReplacedOf?: string): ConfirmState | null {
    const pending = runtime.confirm;
    if (!pending) return null;
    endConfirm();
    if (pending.replaced && pending.replaced.id !== keepReplacedOf) restoreSaved(pending.replaced);
    return pending;
}

/**
 * Switches to a saved layout. Unless the user already kept this exact version, it is on trial: it goes
 * back by itself when the countdown ends, and it becomes the active one only when the user keeps it.
 * @param replaced the saved version of the same layout this one has just been written over, if any
 */
export function applyLayout(id: string, options: { trial?: boolean; replaced?: SavedLayout | null; reason?: string; } = {}) {
    if (!runtime.running) return;
    const pending = runtime.confirm;
    // the oldest version wins: going back from two edits in a row goes back to before the first one
    const replaced = pending?.replaced?.id === id ? pending.replaced : (options.replaced ?? null);
    abandonTrial(id);

    const record = getLayout(id);
    if (!record) return;
    applyRecord(record, options.reason ?? "applied");

    const trial = options.trial ?? !wasKept(record);
    if (!trial || record.native) {
        setActive(record.id, record);
        return;
    }
    runtime.confirm = { record, replaced, endsAt: Date.now() + confirmSeconds * 1000 };
    confirmTimer = setTimeout(() => revertLayout("the countdown ended"), confirmSeconds * 1000);
    notify();
}

export function keepLayout() {
    const pending = runtime.confirm;
    if (!pending) return;
    endConfirm();
    setActive(pending.record.id, pending.record);
    note("kept", pending.record.id);
}

/** Back to the layout in use before the trial: the active one only changes when a trial is kept. */
export function revertLayout(reason = "Go back") {
    const pending = abandonTrial();
    if (!pending) return;
    note("reverted", `${pending.record.id} -> ${getActiveId()} (${reason})`);
    applyRecord(getLayout(getActiveId()) ?? getLayout(DISCORD_ID) ?? null, "reverted");
    notify();
}

/** The builder shows its draft without saving anything. Only the stylesheet is rewritten, nothing is looked up. */
export function previewDraft(record: SavedLayout) {
    if (!runtime.running) return;
    runtime.applied = record;
    render("builder");
}

/** Back to what is saved as active (leaving the builder without keeping the draft). */
export function restoreActive() {
    abandonTrial();
    applyRecord(getLayout(getActiveId()) ?? null, "builder closed");
}

/**
 * The builder opens on a layout: a trial running at that moment ends, and when it is the same layout, the
 * builder starts from the version on trial (the saved one goes back to what it was until Done).
 */
export function beginEditing(id: string): SavedLayout | undefined {
    const pending = runtime.confirm;
    abandonTrial();
    return pending?.record.id === id ? pending.record : getLayout(id);
}

/** The way out that always works: Discord's own layout, at once, whatever is open. */
export function panic() {
    abandonTrial();
    runtime.builderOpen = false;
    applyRecord(getLayout(DISCORD_ID) ?? null, "panic");
    // nothing of ours stays in the page, even if Discord's own layout could not be read
    clear("panic");
    setActive(DISCORD_ID, null);
    showToast({ text: "Back to Discord's own layout", variant: "success", duration: 3000, position: "bottom" });
}

export function setBuilderOpen(open: boolean) {
    runtime.builderOpen = open;
    notify();
}

// ---------------------------------------------------------------- wheel on a lying server bar
function onWheel(event: WheelEvent) {
    const record = runtime.applied;
    if (!record || record.native || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const { dock, variant, show } = record.layout.pieces.servers;
    const lying = dock === "top" || dock === "bottom" || (dock === "float" && variant === "strip");
    if (!lying || show === "hidden") return;

    const bar = runtime.hits?.servers.element;
    if (!bar || !(event.target instanceof Node) || !bar.contains(event.target)) return;
    const scroller = bar.querySelector<HTMLElement>(INNER.guildScroller);
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;
    // a mouse wheel only scrolls up and down: here "down" means "further along the strip"
    scroller.scrollLeft += event.deltaY;
    event.preventDefault();
}

// ---------------------------------------------------------------- life cycle
export function startRuntime() {
    runtime.running = true;
    runtime.ready = false;
    toastShown = false;
    ticks = 0;
    startedAt = Date.now();
    sticky = {};
    for (const id of ANCHOR_IDS) delete misses[id];
    note("waiting", "start: waiting for Discord's window");
    document.addEventListener("wheel", onWheel, { passive: false, capture: true });
    startObserving();
    runtime.applied = getLayout(getActiveId()) ?? null;
    watch("start");
    clearInterval(watchTimer);
    // fast while Discord is still loading, then the slow check
    let fast = 0;
    const tick = () => {
        if (!runtime.running) return;
        watch();
        if (!runtime.ready && ++fast < 120) {
            clearInterval(watchTimer);
            watchTimer = setTimeout(tick, 500) as unknown as ReturnType<typeof setInterval>;
        } else {
            clearInterval(watchTimer);
            watchTimer = setInterval(watch, WATCH_MS);
        }
    };
    watchTimer = setTimeout(tick, 500) as unknown as ReturnType<typeof setInterval>;
}

export function stopRuntime() {
    runtime.running = false;
    clearInterval(watchTimer);
    clearTimeout(watchTimer);
    clearTimeout(soonTimer);
    pageObserver?.disconnect();
    pageObserver = null;
    endConfirm();
    document.removeEventListener("wheel", onWheel, { capture: true });
    clear("plugin stopped");
    runtime.applied = null;
    runtime.hits = null;
    runtime.ready = false;
    runtime.builderOpen = false;
    notify();
}

// ---------------------------------------------------------------- for the console
export interface CheckRow {
    found: boolean;
    selector: string | null;
    /** 0 = the most reliable candidate matched. */
    candidate: number;
    problem: string;
    box: { x: number; y: number; width: number; height: number; } | null;
}

/** Vencord.Plugins.plugins.Interfaccia.check(): per anchor, which selector matched and where the element is. */
export function check(): Record<AnchorId, CheckRow> {
    const hits = resolveAnchors(document);
    const out = {} as Record<AnchorId, CheckRow>;
    for (const hit of Object.values(hits)) {
        const rect = hit.element?.getBoundingClientRect();
        out[hit.id] = {
            found: hit.found,
            selector: hit.selector,
            candidate: hit.candidate,
            problem: hit.found ? "" : `${hit.problem}${hit.optional ? " (optional: may simply not be on this page)" : ""}`,
            box: rect ? { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) } : null,
        };
    }
    console.table(Object.fromEntries(Object.entries(out).map(([id, row]) => [id, {
        found: row.found, candidate: row.candidate, of: ANCHORS[id as AnchorId].candidates.length,
        box: row.box ? `${row.box.x},${row.box.y} ${row.box.width}x${row.box.height}` : "", problem: row.problem,
    }])));
    return out;
}
