/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The layout document: what a layout is, its defaults, and the check every document passes before it
 * reaches the engine. Nothing here touches Discord or the page, so it runs outside Discord too.
 */

export const PIECES = ["titleBar", "servers", "channels", "user", "chat", "header", "members"] as const;
export type PieceId = typeof PIECES[number];

export type Dock = "left" | "right" | "top" | "bottom" | "float" | "center";
export type Side = "left" | "right" | "top" | "bottom";
export type Show = "shown" | "edge" | "hidden";

/** Which edge of its container a floating piece keeps its distance from. */
export type FloatEdge = "start" | "end";

export interface FloatBox {
    /** Distance from the left edge, or from the right one when ax is "end". */
    x: number;
    /** Distance from the top edge, or from the bottom one when ay is "end". */
    y: number;
    w: number;
    h: number;
    /** A window dropped near the right or bottom edge stays there when the window is resized (version 2). */
    ax: FloatEdge;
    ay: FloatEdge;
}

export interface PieceLayout {
    /** Where the piece sits. Window pieces dock to a side of the window; header and members to a side of the chat. */
    dock: Dock;
    /** Which strip on that side: 0 is the one touching the window edge. Pieces with the same number share the strip. */
    track: number;
    /** Position inside a shared strip, smallest first. */
    order: number;
    /** Thickness in pixels (width on left/right, height on top/bottom), or "auto" for the piece's own. */
    size: number | "auto";
    /** Extent along a shared strip: pixels, "auto" (what the piece needs) or "fill" (the rest). */
    length: number | "auto" | "fill";
    show: Show;
    variant: string;
    /** Position and size when dock is "float". */
    float: FloatBox;
    /** Small title drawn on top of the piece when the look has labels on. */
    label: string;
}

export interface Look {
    /** Pixels between pieces. */
    gap: number;
    /** Corner radius of the cards. */
    radius: number;
    /** Each piece is a separate rounded card. */
    cards: boolean;
    /** Who owns the window corners: "rows" = top/bottom strips span the whole width, "columns" = side strips span the whole height. */
    corners: "rows" | "columns";
    /** Colours: any CSS colour, "" keeps Discord's. */
    background: string;
    surface: string;
    raised: string;
    border: string;
    accent: string;
    /** Font family, "" keeps Discord's. */
    font: string;
    /** Width of the reading column, used by the chat variant "column". */
    chatWidth: number;
    /** Draw each piece's label. */
    labels: boolean;
    /** Timing of the slide of edge pieces. */
    easing: string;
    duration: number;
}

/** Version 2 added FloatBox.ax/ay. A version 1 document reads as version 2 with both at "start". */
export const LAYOUT_VERSION = 2;

export interface Layout {
    version: 2;
    pieces: Record<PieceId, PieceLayout>;
    look: Look;
}

export interface PieceInfo {
    /** English name, shown in the builder. */
    name: string;
    docks: Dock[];
    shows: Show[];
    /** variant id -> English name; the first one is the default. */
    variants: Record<string, string>;
    /** Lives inside the chat instead of the window. */
    inner: boolean;
}

export const PIECE_INFO: Record<PieceId, PieceInfo> = {
    titleBar: { name: "Title bar", docks: ["top", "bottom"], shows: ["shown", "edge", "hidden"], variants: { normal: "Normal", slim: "Slim" }, inner: false },
    servers: { name: "Server bar", docks: ["left", "right", "top", "bottom", "float"], shows: ["shown", "edge", "hidden"], variants: { vertical: "Vertical", strip: "Horizontal strip", small: "Small icons" }, inner: false },
    channels: { name: "Channel list", docks: ["left", "right", "top", "bottom", "float"], shows: ["shown", "edge", "hidden"], variants: { normal: "Normal", compact: "Compact", icons: "Icons only" }, inner: false },
    user: { name: "User panel", docks: ["left", "right", "top", "bottom", "float"], shows: ["shown", "edge", "hidden"], variants: { normal: "Normal", minimal: "Minimal" }, inner: false },
    chat: { name: "Chat", docks: ["center"], shows: ["shown"], variants: { full: "Full width", column: "Reading column" }, inner: false },
    header: { name: "Chat top bar", docks: ["top", "bottom"], shows: ["shown", "edge", "hidden"], variants: { normal: "Normal", compact: "Compact" }, inner: true },
    members: { name: "Member list", docks: ["right", "left", "float"], shows: ["shown", "edge", "hidden"], variants: { normal: "Normal", avatars: "Avatars only" }, inner: true },
};

/** Pieces that dock to the window, in the order ties are broken. */
export const WINDOW_PIECES: PieceId[] = ["servers", "channels", "user"];

export const SIDES: Side[] = ["left", "right", "top", "bottom"];
export const isSide = (dock: Dock): dock is Side => (SIDES as string[]).includes(dock);

function piece(patch: Partial<PieceLayout> & Pick<PieceLayout, "dock" | "variant">): PieceLayout {
    return {
        track: 0, order: 0, size: "auto", length: "fill", show: "shown",
        float: { x: 80, y: 80, w: 280, h: 420, ax: "start", ay: "start" }, label: "",
        ...patch,
    };
}

/** The arrangement closest to Discord's own: the starting point of every new layout. */
export function defaultLayout(): Layout {
    return {
        version: 2,
        pieces: {
            titleBar: piece({ dock: "top", variant: "normal" }),
            servers: piece({ dock: "left", variant: "vertical", track: 0 }),
            channels: piece({ dock: "left", variant: "normal", track: 1, size: 240 }),
            user: piece({ dock: "left", variant: "normal", track: 1, order: 1, size: 240, length: "auto" }),
            chat: piece({ dock: "center", variant: "full" }),
            header: piece({ dock: "top", variant: "normal" }),
            members: piece({ dock: "right", variant: "normal" }),
        },
        look: {
            gap: 0, radius: 0, cards: false, corners: "rows",
            background: "", surface: "", raised: "", border: "", accent: "",
            font: "", chatWidth: 860, labels: false, easing: "ease", duration: 180,
        },
    };
}

export function cloneLayout(layout: Layout): Layout {
    return JSON.parse(JSON.stringify(layout));
}

// ---------------------------------------------------------------- validation

export interface LayoutError {
    /** 1-based line in the text, 0 when the text has no line for it. */
    line: number;
    message: string;
}

export type ParseResult = { ok: true; layout: Layout; } | { ok: false; errors: LayoutError[]; };

/** A value that goes into a CSS declaration as it is: nothing that could close the declaration or the rule. */
const SAFE_CSS_VALUE = /^[^;{}<>\\\n\r]*$/;

/** path ("pieces.servers.dock") -> line of that key in the text. The text is known to be valid JSON. */
export function lineMap(text: string): Map<string, number> {
    const lines = new Map<string, number>();
    let i = 0;
    let line = 1;

    const skip = () => {
        for (; i < text.length; i++) {
            const ch = text[i];
            if (ch === "\n") line++;
            else if (ch !== " " && ch !== "\t" && ch !== "\r") break;
        }
    };
    const readString = () => {
        const start = ++i;
        for (; i < text.length && text[i] !== "\""; i++) {
            if (text[i] === "\\") i++;
        }
        const raw = text.slice(start, i);
        i++;
        return raw;
    };
    const readValue = (path: string) => {
        skip();
        const ch = text[i];
        if (ch === "{") {
            i++;
            skip();
            while (i < text.length && text[i] !== "}") {
                skip();
                const keyLine = line;
                const key = readString();
                const sub = path ? `${path}.${key}` : key;
                lines.set(sub, keyLine);
                skip();
                i++; // ":"
                readValue(sub);
                skip();
                if (text[i] === ",") i++;
                skip();
            }
            i++;
        } else if (ch === "[") {
            i++;
            skip();
            let n = 0;
            while (i < text.length && text[i] !== "]") {
                readValue(`${path}.${n++}`);
                skip();
                if (text[i] === ",") i++;
                skip();
            }
            i++;
        } else if (ch === "\"") {
            readString();
        } else {
            while (i < text.length && !",}] \t\r\n".includes(text[i])) i++;
        }
    };

    readValue("");
    return lines;
}

function syntaxErrorLine(text: string, error: unknown): number {
    const message = String((error as Error)?.message ?? error);
    const byLine = /line (\d+)/.exec(message);
    if (byLine) return Number(byLine[1]);
    const byPosition = /position (\d+)/.exec(message);
    if (byPosition) return text.slice(0, Number(byPosition[1])).split("\n").length;
    return 0;
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Checks a parsed document and fills in what it leaves out. Either the whole document is good and a complete
 * layout comes back, or the list of what is wrong does: there is no half-accepted layout.
 */
export function checkLayout(value: unknown, lines: Map<string, number> = new Map()): ParseResult {
    const errors: LayoutError[] = [];
    const layout = defaultLayout();

    const fail = (path: string, message: string) => {
        // the closest key that exists in the text
        let at = path;
        while (at && !lines.has(at)) at = at.includes(".") ? at.slice(0, at.lastIndexOf(".")) : "";
        errors.push({ line: at ? lines.get(at)! : (lines.size ? 1 : 0), message });
    };
    const num = (v: unknown, path: string, min: number, max: number): number | null => {
        if (typeof v !== "number" || !Number.isFinite(v)) {
            fail(path, `"${path}" must be a number`);
            return null;
        }
        if (v < min || v > max) {
            fail(path, `"${path}" must be between ${min} and ${max}`);
            return null;
        }
        return v;
    };
    const text = (v: unknown, path: string, max: number): string | null => {
        if (typeof v !== "string") {
            fail(path, `"${path}" must be text in quotes`);
            return null;
        }
        if (v.length > max) {
            fail(path, `"${path}" is too long (at most ${max} characters)`);
            return null;
        }
        return v;
    };
    const cssValue = (v: unknown, path: string): string | null => {
        const s = text(v, path, 200);
        if (s === null) return null;
        if (!SAFE_CSS_VALUE.test(s)) {
            fail(path, `"${path}" cannot contain ; { } < > or a backslash`);
            return null;
        }
        return s.trim();
    };
    const oneOf = <T extends string>(v: unknown, path: string, allowed: readonly T[]): T | null => {
        if (typeof v !== "string" || !(allowed as readonly string[]).includes(v)) {
            fail(path, `"${path}" must be one of: ${allowed.join(", ")}`);
            return null;
        }
        return v as T;
    };

    if (!isObject(value)) {
        return { ok: false, errors: [{ line: 1, message: "A layout is an object: { \"version\": 2, \"pieces\": { ... }, \"look\": { ... } }" }] };
    }

    for (const key of Object.keys(value)) {
        if (!["version", "pieces", "look"].includes(key)) fail(key, `Unknown field "${key}" (a layout has: version, pieces, look)`);
    }
    // version 1 documents (saved before the floating edges existed) are read as they are: every new field has a default
    if ("version" in value && value.version !== 1 && value.version !== 2) fail("version", "\"version\" must be 1 or 2");

    // ---- pieces
    if ("pieces" in value) {
        if (!isObject(value.pieces)) {
            fail("pieces", "\"pieces\" must be an object with one entry per piece");
        } else {
            for (const [id, raw] of Object.entries(value.pieces)) {
                const path = `pieces.${id}`;
                if (!(PIECES as readonly string[]).includes(id)) {
                    fail(path, `Unknown piece "${id}" (the pieces are: ${PIECES.join(", ")})`);
                    continue;
                }
                if (!isObject(raw)) {
                    fail(path, `"${path}" must be an object`);
                    continue;
                }
                const info = PIECE_INFO[id as PieceId];
                const target = layout.pieces[id as PieceId];

                for (const [key, v] of Object.entries(raw)) {
                    const p = `${path}.${key}`;
                    switch (key) {
                        case "dock": {
                            const dock = oneOf(v, p, info.docks);
                            if (dock) target.dock = dock;
                            break;
                        }
                        case "show": {
                            const show = oneOf(v, p, info.shows);
                            if (show) target.show = show;
                            break;
                        }
                        case "variant": {
                            const variant = oneOf(v, p, Object.keys(info.variants));
                            if (variant) target.variant = variant;
                            break;
                        }
                        case "track":
                        case "order": {
                            const n = num(v, p, 0, 20);
                            if (n !== null) target[key] = Math.round(n);
                            break;
                        }
                        case "size":
                            if (v === "auto") target.size = "auto";
                            else {
                                const n = num(v, p, 24, 1200);
                                if (n !== null) target.size = Math.round(n);
                            }
                            break;
                        case "length":
                            if (v === "auto" || v === "fill") target.length = v;
                            else {
                                const n = num(v, p, 24, 4000);
                                if (n !== null) target.length = Math.round(n);
                            }
                            break;
                        case "label": {
                            const s = text(v, p, 40);
                            if (s !== null) target.label = s;
                            break;
                        }
                        case "float":
                            if (!isObject(v)) {
                                fail(p, `"${p}" must be an object: { "x": 80, "y": 80, "w": 280, "h": 420, "ax": "start", "ay": "start" }`);
                                break;
                            }
                            for (const [fk, fv] of Object.entries(v)) {
                                const fp = `${p}.${fk}`;
                                if (fk === "x" || fk === "y") {
                                    const n = num(fv, fp, 0, 10000);
                                    if (n !== null) target.float[fk] = Math.round(n);
                                } else if (fk === "w" || fk === "h") {
                                    const n = num(fv, fp, 48, 4000);
                                    if (n !== null) target.float[fk] = Math.round(n);
                                } else if (fk === "ax" || fk === "ay") {
                                    const edge = oneOf(fv, fp, ["start", "end"] as const);
                                    if (edge) target.float[fk] = edge;
                                } else {
                                    fail(fp, `Unknown field "${fk}" in "${p}" (it has: x, y, w, h, ax, ay)`);
                                }
                            }
                            break;
                        default:
                            fail(p, `Unknown field "${key}" in "${path}" (a piece has: dock, track, order, size, length, show, variant, float, label)`);
                    }
                }
            }
        }
    }

    // ---- look
    if ("look" in value) {
        if (!isObject(value.look)) {
            fail("look", "\"look\" must be an object");
        } else {
            const { look } = layout;
            for (const [key, v] of Object.entries(value.look)) {
                const p = `look.${key}`;
                switch (key) {
                    case "gap": { const n = num(v, p, 0, 64); if (n !== null) look.gap = Math.round(n); break; }
                    case "radius": { const n = num(v, p, 0, 64); if (n !== null) look.radius = Math.round(n); break; }
                    case "chatWidth": { const n = num(v, p, 320, 4000); if (n !== null) look.chatWidth = Math.round(n); break; }
                    case "duration": { const n = num(v, p, 0, 2000); if (n !== null) look.duration = Math.round(n); break; }
                    case "cards":
                    case "labels":
                        if (typeof v !== "boolean") fail(p, `"${p}" must be true or false`);
                        else look[key] = v;
                        break;
                    case "corners": { const s = oneOf(v, p, ["rows", "columns"] as const); if (s) look.corners = s; break; }
                    case "background":
                    case "surface":
                    case "raised":
                    case "border":
                    case "accent":
                    case "font":
                    case "easing": {
                        const s = cssValue(v, p);
                        if (s !== null) look[key] = s;
                        break;
                    }
                    default:
                        fail(p, `Unknown field "${key}" in "look"`);
                }
            }
            if (!look.easing) look.easing = "ease";
        }
    }

    if (errors.length) return { ok: false, errors: errors.sort((a, b) => a.line - b.line) };
    normalizeTracks(layout);
    return { ok: true, layout };
}

/** Text -> layout, with the line of everything that is wrong. */
export function parseLayout(source: string): ParseResult {
    let value: unknown;
    try {
        value = JSON.parse(source);
    } catch (error) {
        const line = syntaxErrorLine(source, error);
        return { ok: false, errors: [{ line, message: `This is not valid JSON: ${String((error as Error)?.message ?? error)}` }] };
    }
    return checkLayout(value, lineMap(source));
}

export function layoutToText(layout: Layout): string {
    return JSON.stringify(layout, null, 4);
}

// ---------------------------------------------------------------- strips

export interface Strip {
    side: Side;
    track: number;
    /** Pieces in the strip, in order. */
    pieces: PieceId[];
}

/** The strips of window pieces that take room in the grid (shown and docked to a side), outermost first. */
export function strips(layout: Layout): Record<Side, Strip[]> {
    const out: Record<Side, Strip[]> = { left: [], right: [], top: [], bottom: [] };
    for (const id of WINDOW_PIECES) {
        const p = layout.pieces[id];
        if (p.show !== "shown" || !isSide(p.dock)) continue;
        let strip = out[p.dock].find(s => s.track === p.track);
        if (!strip) out[p.dock].push(strip = { side: p.dock, track: p.track, pieces: [] });
        strip.pieces.push(id);
    }
    for (const side of SIDES) {
        out[side].sort((a, b) => a.track - b.track);
        for (const strip of out[side]) strip.pieces.sort((a, b) => layout.pieces[a].order - layout.pieces[b].order);
    }
    return out;
}

/** Renumbers tracks and orders so they count 0, 1, 2 with no holes. Changes the layout in place. */
export function normalizeTracks(layout: Layout): Layout {
    for (const side of SIDES) {
        const mine = WINDOW_PIECES.filter(id => layout.pieces[id].dock === side);
        const tracks = [...new Set(mine.map(id => layout.pieces[id].track))].sort((a, b) => a - b);
        for (const id of mine) layout.pieces[id].track = tracks.indexOf(layout.pieces[id].track);
        for (let t = 0; t < tracks.length; t++) {
            mine.filter(id => layout.pieces[id].track === t)
                .sort((a, b) => layout.pieces[a].order - layout.pieces[b].order)
                .forEach((id, i) => { layout.pieces[id].order = i; });
        }
    }
    return layout;
}

// ---------------------------------------------------------------- edits the builder makes

/** Docks a window piece to a side as a strip of its own: "outer" touches the window edge, "inner" touches the chat. */
export function dockPiece(layout: Layout, id: PieceId, side: Side, where: "outer" | "inner"): Layout {
    const next = cloneLayout(layout);
    const p = next.pieces[id];
    const info = PIECE_INFO[id];
    if (!info.docks.includes(side)) return next;

    p.dock = side;
    p.show = "shown";
    if (info.inner || id === "titleBar") return next;

    const others = WINDOW_PIECES.filter(o => o !== id && next.pieces[o].dock === side);
    if (where === "outer") {
        for (const o of others) next.pieces[o].track += 1;
        p.track = 0;
    } else {
        p.track = others.reduce((max, o) => Math.max(max, next.pieces[o].track + 1), 0);
    }
    p.order = 0;
    p.length = "fill";
    // a width that made sense standing up does not lying down, and the other way round
    const wasVertical = layout.pieces[id].dock === "left" || layout.pieces[id].dock === "right";
    const isVertical = side === "left" || side === "right";
    if (wasVertical !== isVertical) p.size = "auto";
    if (id === "servers") {
        if (!isVertical) p.variant = "strip";
        else if (p.variant === "strip") p.variant = "vertical";
    }
    return normalizeTracks(next);
}

/** Puts a window piece in the same strip as another one, before or after it. */
export function stackPiece(layout: Layout, id: PieceId, target: PieceId, where: "before" | "after"): Layout {
    const next = cloneLayout(layout);
    const p = next.pieces[id];
    const t = next.pieces[target];
    if (id === target || !isSide(t.dock) || !WINDOW_PIECES.includes(id) || !WINDOW_PIECES.includes(target)) return next;

    p.dock = t.dock;
    p.track = t.track;
    p.show = "shown";
    p.size = t.size;

    const mates = WINDOW_PIECES
        .filter(o => o !== id && next.pieces[o].dock === t.dock && next.pieces[o].track === t.track)
        .sort((a, b) => next.pieces[a].order - next.pieces[b].order);
    mates.splice(mates.indexOf(target) + (where === "after" ? 1 : 0), 0, id);
    mates.forEach((o, i) => { next.pieces[o].order = i; });

    // one piece takes the rest of the strip, the newcomer takes what it needs
    if (mates.some(o => o !== id && next.pieces[o].length === "fill")) p.length = id === "user" ? "auto" : 200;
    return normalizeTracks(next);
}

/** Lets a piece float at a place of its container. */
export function floatPiece(layout: Layout, id: PieceId, box: Partial<FloatBox>): Layout {
    const next = cloneLayout(layout);
    const p = next.pieces[id];
    if (!PIECE_INFO[id].docks.includes("float")) return next;
    p.dock = "float";
    p.show = "shown";
    p.float = {
        x: Math.min(10000, Math.max(0, Math.round(box.x ?? p.float.x))),
        y: Math.min(10000, Math.max(0, Math.round(box.y ?? p.float.y))),
        w: Math.min(4000, Math.max(MIN_FLOAT.w, Math.round(box.w ?? p.float.w))),
        h: Math.min(4000, Math.max(MIN_FLOAT.h, Math.round(box.h ?? p.float.h))),
        ax: box.ax ?? p.float.ax,
        ay: box.ay ?? p.float.ay,
    };
    return normalizeTracks(next);
}

// ---------------------------------------------------------------- sizes the builder's handles respect

/** Smallest thickness a docked piece can be dragged to: below it its content no longer fits. */
export const MIN_THICKNESS: Record<PieceId, number> = {
    titleBar: 24, servers: 48, channels: 56, user: 48, chat: 0, header: 32, members: 56,
};
/** Smallest floating window. */
export const MIN_FLOAT = { w: 160, h: 120 };
/** Smallest length of a piece in a shared strip. */
export const MIN_LENGTH = 48;

/** Sets the thickness of a docked window piece and of the pieces sharing its strip (a strip is as thick as its thickest piece). */
export function resizeStrip(layout: Layout, id: PieceId, size: number): Layout {
    const next = cloneLayout(layout);
    const p = next.pieces[id];
    const value = Math.min(1200, Math.max(MIN_THICKNESS[id], Math.round(size)));
    const mates = WINDOW_PIECES.includes(id) && isSide(p.dock)
        ? WINDOW_PIECES.filter(o => next.pieces[o].dock === p.dock && next.pieces[o].track === p.track && next.pieces[o].show === "shown")
        : [id];
    for (const mate of mates) next.pieces[mate].size = value;
    if (!mates.includes(id)) p.size = value;
    return next;
}

/** Sets the length of a piece inside a shared strip (the piece that fills keeps filling). */
export function resizeLength(layout: Layout, id: PieceId, length: number): Layout {
    const next = cloneLayout(layout);
    next.pieces[id].length = Math.min(4000, Math.max(MIN_LENGTH, Math.round(length)));
    return next;
}
