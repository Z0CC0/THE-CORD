/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The geometry of the builder, without React: where a grabbed piece can be dropped and what the layout
 * becomes there, which edges of a piece can be dragged, and the sizes a drag gives (snapped and clamped).
 * Everything reads the boxes of the live interface through the anchors the runtime resolved.
 */

import type { AnchorId } from "./anchors";
import { naturalSize } from "./engine";
import {
    cloneLayout, dockPiece, type FloatBox, floatPiece, isSide, type Layout, MIN_FLOAT, MIN_LENGTH, MIN_THICKNESS,
    type PieceId, type PieceLayout, resizeLength, resizeStrip, type Side, stackPiece, strips, WINDOW_PIECES
} from "./model";
import { runtime } from "./runtime";

export interface Rect { x: number; y: number; w: number; h: number; }
export interface Zone extends Rect {
    text: string;
    /** The layout after the drop; the ghost is the piece's box where it was let go. */
    apply(layout: Layout, ghost: Rect): Layout;
    /** Letting go here leaves things as they are. */
    stay?: boolean;
}

export type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
export interface Handle { edge: Edge; kind: "thickness" | "length" | "float"; }

const EDGE = 40;
/** Pixels the pointer has to travel before a press on a piece becomes a drag (a click stays a click). */
export const DRAG_START = 5;
export const SIDE_NAMES: Record<Side, string> = { left: "Left", right: "Right", top: "Top", bottom: "Bottom" };

// ---------------------------------------------------------------- geometry
export function rectOf(id: AnchorId): Rect | null {
    const element = runtime.hits?.[id]?.element;
    if (!element?.isConnected) return null;
    const r = element.getBoundingClientRect();
    return r.width > 1 && r.height > 1 ? { x: r.x, y: r.y, w: r.width, h: r.height } : null;
}

export const inside = (r: Rect, x: number, y: number) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), Math.max(min, max));
const snapTo = (n: number, step: number) => Math.round(n / step) * step;

/** What a floating piece is placed in: the window below the title bar for window pieces, the chat row for the members. */
export function containerOf(id: PieceId, layout: Layout): Rect {
    if (id === "members") return rectOf("chatRow") ?? rectOf("chat") ?? { x: 0, y: 0, w: innerWidth, h: innerHeight };
    const base = rectOf("base") ?? { x: 0, y: 0, w: innerWidth, h: innerHeight };
    const half = layout.look.gap / 2;
    const bar = layout.pieces.titleBar.show === "shown" ? rectOf("titleBar") : null;
    let top = base.y + half, bottom = base.y + base.h - half;
    if (bar && layout.pieces.titleBar.dock === "top") top = Math.max(top, bar.y + bar.h);
    if (bar && layout.pieces.titleBar.dock === "bottom") bottom = Math.min(bottom, bar.y);
    return { x: base.x + half, y: top, w: base.w - half * 2, h: Math.max(0, bottom - top) };
}

/** A box on screen -> the float box of the model, measured from the edges it is closest to (or the ones given). */
export function toFloat(box: Rect, c: Rect, keep?: Pick<FloatBox, "ax" | "ay">): FloatBox {
    const ax = keep?.ax ?? (box.x + box.w / 2 > c.x + c.w / 2 ? "end" : "start");
    const ay = keep?.ay ?? (box.y + box.h / 2 > c.y + c.h / 2 ? "end" : "start");
    return {
        x: Math.round(ax === "end" ? c.x + c.w - box.x - box.w : box.x - c.x),
        y: Math.round(ay === "end" ? c.y + c.h - box.y - box.h : box.y - c.y),
        w: Math.round(box.w), h: Math.round(box.h), ax, ay,
    };
}

/** Within this distance of an edge of its container a floating window sticks to it. */
const STICK = 12;

/** A floating box being moved: its size kept, its place snapped to an 8 px grid inside its container, and onto the container's edges when close. */
export function snapBox(box: Rect, c: Rect): Rect {
    const w = clamp(box.w, MIN_FLOAT.w, c.w), h = clamp(box.h, MIN_FLOAT.h, c.h);
    let x = clamp(c.x + snapTo(box.x - c.x, 8), c.x, c.x + c.w - w);
    let y = clamp(c.y + snapTo(box.y - c.y, 8), c.y, c.y + c.h - h);
    if (x - c.x < STICK) x = c.x;
    if (c.x + c.w - (x + w) < STICK) x = c.x + c.w - w;
    if (y - c.y < STICK) y = c.y;
    if (c.y + c.h - (y + h) < STICK) y = c.y + c.h - h;
    return { x, y, w, h };
}

/**
 * A floating box being resized by some of its edges: the edges dragged move (8 px grid, stuck to the container's
 * edges when close, never past them, never making the window smaller than its minimum), the others stay put.
 */
export function snapEdges(start: Rect, edge: Edge, dx: number, dy: number, c: Rect): Rect {
    let left = start.x, right = start.x + start.w, top = start.y, bottom = start.y + start.h;
    const gridX = (v: number) => { const s = c.x + snapTo(v - c.x, 8); return s - c.x < STICK ? c.x : c.x + c.w - s < STICK ? c.x + c.w : s; };
    const gridY = (v: number) => { const s = c.y + snapTo(v - c.y, 8); return s - c.y < STICK ? c.y : c.y + c.h - s < STICK ? c.y + c.h : s; };
    if (edge.includes("w")) left = clamp(gridX(start.x + dx), c.x, right - MIN_FLOAT.w);
    if (edge.includes("e")) right = clamp(gridX(start.x + start.w + dx), left + MIN_FLOAT.w, c.x + c.w);
    if (edge.includes("n")) top = clamp(gridY(start.y + dy), c.y, bottom - MIN_FLOAT.h);
    if (edge.includes("s")) bottom = clamp(gridY(start.y + start.h + dy), top + MIN_FLOAT.h, c.y + c.h);
    return { x: left, y: top, w: Math.max(MIN_FLOAT.w, right - left), h: Math.max(MIN_FLOAT.h, bottom - top) };
}

/** The places a piece can be dropped, most specific first; the last one takes whatever is left. */
export function zonesFor(id: PieceId, layout: Layout): Zone[] {
    const W = innerWidth, H = innerHeight;
    const chat = rectOf("chat") ?? { x: W * 0.3, y: H * 0.1, w: W * 0.5, h: H * 0.8 };
    const own = rectOf(id as AnchorId);
    const zones: Zone[] = [];
    const stay = (r: Rect | null) => { if (r) zones.push({ ...r, text: "Here", stay: true, apply: l => l }); };

    if (id === "titleBar") {
        zones.push({ x: 0, y: 0, w: W, h: H / 2, text: "Top", apply: l => dockPiece(l, id, "top", "outer") });
        zones.push({ x: 0, y: H / 2, w: W, h: H / 2, text: "Bottom", apply: l => dockPiece(l, id, "bottom", "outer") });
        return zones;
    }
    if (id === "header") {
        const box = rectOf("chatBox") ?? chat;
        zones.push({ x: box.x, y: box.y, w: box.w, h: box.h / 2, text: "Top", apply: l => dockPiece(l, id, "top", "outer") });
        zones.push({ x: box.x, y: box.y + box.h / 2, w: box.w, h: box.h / 2, text: "Bottom", apply: l => dockPiece(l, id, "bottom", "outer") });
        return zones;
    }
    if (id === "members") {
        const row = containerOf(id, layout);
        zones.push({ x: row.x, y: row.y, w: EDGE * 2, h: row.h, text: "Left", apply: l => dockPiece(l, id, "left", "outer") });
        zones.push({ x: row.x + row.w - EDGE * 2, y: row.y, w: EDGE * 2, h: row.h, text: "Right", apply: l => dockPiece(l, id, "right", "outer") });
        if (layout.pieces.members.dock !== "float") stay(own);
        zones.push({ ...row, text: "Float here", apply: (l, g) => floatPiece(l, id, toFloat(snapBox(g, row), row)) });
        return zones;
    }
    if (!WINDOW_PIECES.includes(id)) return zones;

    // its own place first: a press that wanders a little does not move anything
    if (isSide(layout.pieces[id].dock) && layout.pieces[id].show === "shown") stay(own);
    // share the strip of another piece
    for (const other of WINDOW_PIECES) {
        const p = layout.pieces[other];
        const r = rectOf(other as AnchorId);
        if (other === id || !r || p.show !== "shown" || !isSide(p.dock)) continue;
        const vertical = p.dock === "left" || p.dock === "right";
        const first: Rect = vertical ? { ...r, h: r.h / 2 } : { ...r, w: r.w / 2 };
        const second: Rect = vertical ? { ...r, y: r.y + r.h / 2, h: r.h / 2 } : { ...r, x: r.x + r.w / 2, w: r.w / 2 };
        zones.push({ ...first, text: vertical ? "Above" : "Before", apply: l => stackPiece(l, id, other, "before") });
        zones.push({ ...second, text: vertical ? "Below" : "After", apply: l => stackPiece(l, id, other, "after") });
    }
    // a strip of its own at the edge of the window
    const outer: Record<Side, Rect> = {
        left: { x: 0, y: 0, w: EDGE, h: H }, right: { x: W - EDGE, y: 0, w: EDGE, h: H },
        top: { x: 0, y: 0, w: W, h: EDGE }, bottom: { x: 0, y: H - EDGE, w: W, h: EDGE },
    };
    // a strip of its own right next to the chat
    const inner: Record<Side, Rect> = {
        left: { x: chat.x, y: chat.y, w: EDGE, h: chat.h }, right: { x: chat.x + chat.w - EDGE, y: chat.y, w: EDGE, h: chat.h },
        top: { x: chat.x, y: chat.y, w: chat.w, h: EDGE }, bottom: { x: chat.x, y: chat.y + chat.h - EDGE, w: chat.w, h: EDGE },
    };
    for (const side of ["left", "right", "top", "bottom"] as Side[]) {
        zones.push({ ...outer[side], text: `Window edge: ${SIDE_NAMES[side]}`, apply: l => dockPiece(l, id, side, "outer") });
    }
    for (const side of ["left", "right", "top", "bottom"] as Side[]) {
        zones.push({ ...inner[side], text: `Next to the chat: ${SIDE_NAMES[side]}`, apply: l => dockPiece(l, id, side, "inner") });
    }
    const c = containerOf(id, layout);
    zones.push({ x: 0, y: 0, w: W, h: H, text: "Float here", apply: (l, g) => floatPiece(l, id, toFloat(snapBox(g, c), c)) });
    return zones;
}

/** Which edges of a piece can be dragged, and what they change. */
export function handlesFor(id: PieceId, layout: Layout): Handle[] {
    const p = layout.pieces[id];
    if (p.show !== "shown" || id === "chat" || id === "header" || id === "titleBar") return [];
    if (p.dock === "float") return (["n", "s", "e", "w", "ne", "nw", "se", "sw"] as Edge[]).map(edge => ({ edge, kind: "float" }));
    if (!isSide(p.dock)) return [];
    const inward: Record<Side, Edge> = { left: "e", right: "w", top: "s", bottom: "n" };
    const out: Handle[] = [{ edge: inward[p.dock], kind: "thickness" }];
    if (!WINDOW_PIECES.includes(id)) return out;

    const strip = strips(layout)[p.dock].find(s => s.pieces.includes(id));
    if (strip && strip.pieces.length > 1) {
        let fill = strip.pieces.findIndex(o => layout.pieces[o].length === "fill");
        if (fill < 0) fill = strip.pieces.length - 1;
        const index = strip.pieces.indexOf(id);
        const vertical = p.dock === "left" || p.dock === "right";
        if (index !== fill) out.push({ edge: index < fill ? (vertical ? "s" : "e") : (vertical ? "n" : "w"), kind: "length" });
    }
    return out;
}

/** A thickness from a drag: 4 px steps, pulled onto the piece's natural size when close to it. */
export function snapThickness(id: PieceId, p: PieceLayout, value: number, vertical: boolean): number {
    // Discord's server bar is 72 px wide with its own icon sizes
    const natural = id === "servers" && vertical ? 72 : naturalSize(id, p, vertical);
    if (natural && Math.abs(value - natural) <= 10) return natural;
    return Math.max(MIN_THICKNESS[id], snapTo(value, 4));
}

/** A resize drag in progress: which piece, by which handle, from which box and which layout. */
export interface ResizeDrag { id: PieceId; handle: Handle; start: Rect; from: Layout; }

/** The layout a resize drag gives when the pointer has travelled dx, dy since the press, and what to show while it does. */
export function resizeBy(d: ResizeDrag, dx: number, dy: number): { layout: Layout; readout: string; } {
    const p = d.from.pieces[d.id];
    const { edge, kind } = d.handle;
    if (kind === "float") {
        const c = containerOf(d.id, d.from);
        const snapped = snapEdges(d.start, edge, dx, dy, c);
        return {
            layout: floatPiece(d.from, d.id, toFloat(snapped, c, p.float)),
            readout: `${Math.round(snapped.w)} × ${Math.round(snapped.h)}`,
        };
    }
    const along = edge === "e" ? dx : edge === "w" ? -dx : edge === "s" ? dy : -dy;
    const vertical = p.dock === "left" || p.dock === "right";
    if (kind === "thickness") {
        const max = (vertical ? innerWidth : innerHeight) * 0.5;
        // a window piece's strip is its box plus half a gap on each side (its margins): that is what "size" measures
        const margins = WINDOW_PIECES.includes(d.id) ? d.from.look.gap : 0;
        const value = Math.min(max, snapThickness(d.id, p, (vertical ? d.start.w : d.start.h) + margins + along, vertical));
        const layout = WINDOW_PIECES.includes(d.id) ? resizeStrip(d.from, d.id, value) : (() => {
            const next = cloneLayout(d.from);
            next.pieces[d.id].size = Math.max(MIN_THICKNESS[d.id], Math.round(value));
            return next;
        })();
        return { layout, readout: `${Math.round(value)} px` };
    }
    // length in a shared strip: never more than leaves the other pieces some room
    const strip = containerOf(d.id, d.from);
    const room = (vertical ? strip.h : strip.w) - 120;
    const value = clamp(snapTo((vertical ? d.start.h : d.start.w) + along, 4), MIN_LENGTH, room);
    return { layout: resizeLength(d.from, d.id, value), readout: `${Math.round(value)} px` };
}
