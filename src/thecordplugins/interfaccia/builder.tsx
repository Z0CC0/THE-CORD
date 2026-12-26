/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The builder: an edit mode drawn over the live interface. Every piece gets an outline; grabbing a piece
 * (anywhere on it, or by its tag) and moving it shows where it can go: an edge of the window, next to the
 * chat, before or after another piece, or anywhere else as a floating window where it is let go. The
 * coloured handles on a piece's edges resize it: the thickness of a side piece, its length in a shared strip,
 * every edge and corner of a floating one. Sizes snap to a 4 px step, to the piece's natural size and, for
 * floating windows, to an 8 px grid and to the edges of their container. Every change goes into the layout
 * document and is shown at once through the same engine as a saved layout; nothing is saved before Done.
 */

import { Button } from "@components/Button";
import { showToast, useEffect, useRef, useState } from "@webpack/common";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";

import type { AnchorId } from "./anchors";
import type { SavedLayout } from "./builtins";
import { containerOf, DRAG_START, type Handle, handlesFor, inside, type Rect, rectOf, resizeBy, SIDE_NAMES, snapBox, type Zone, zonesFor } from "./drag";
import {
    cloneLayout, defaultLayout, dockPiece, floatPiece, isSide, type Layout, type Look, MIN_FLOAT,
    PIECE_INFO, type PieceId, type PieceLayout, PIECES, type Side, strips, WINDOW_PIECES
} from "./model";
import { applyLayout, beginEditing, previewDraft, refresh, restoreActive, runtime, setBuilderOpen } from "./runtime";
import { getActiveId, getLayout, saveUserLayout, uniqueName } from "./store";
import { cl } from "./ui";

let source: SavedLayout | null = null;

/** Opens the builder on a saved layout (the one in use when none is named). */
export function openBuilder(id?: string) {
    if (!runtime.running) return;
    const target = id ?? runtime.confirm?.record.id ?? runtime.applied?.id ?? getActiveId();
    // a trial running now ends here: the builder previews its own draft, and Done starts a new trial
    const record = beginEditing(target);
    if (!record) return;
    // Discord's own layout has no document: editing it starts from the arrangement closest to it
    source = record.native ? { ...record, layout: defaultLayout(), native: false } : record;
    refresh("builder opened");
    setBuilderOpen(true);
}

/** Leaves the builder without keeping the draft. */
export function closeBuilder() {
    if (!runtime.builderOpen) return;
    source = null;
    setBuilderOpen(false);
    restoreActive();
}

// ---------------------------------------------------------------- small controls
function Field({ label, children }: { label: string; children: ReactNode; }) {
    return (
        <label className={cl("field")}>
            <span className={cl("field-label")}>{label}</span>
            {children}
        </label>
    );
}

function Choice<T extends string>({ value, options, onChange }: { value: T; options: Array<[T, string]>; onChange(v: T): void; }) {
    return (
        <div className={cl("choice")}>
            {options.map(([id, text]) => (
                <button key={id} type="button" className={cl("chip", { "chip-on": id === value })} onClick={() => onChange(id)}>{text}</button>
            ))}
        </div>
    );
}

function NumberBox({ value, min, max, placeholder, onChange }: { value: number | null; min: number; max: number; placeholder?: string; onChange(v: number | null): void; }) {
    return (
        <input
            className={cl("input", "input-number")}
            type="number"
            min={min}
            max={max}
            placeholder={placeholder}
            value={value ?? ""}
            onChange={e => {
                if (e.currentTarget.value === "") return onChange(null);
                const n = Number(e.currentTarget.value);
                if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, Math.round(n))));
            }}
        />
    );
}

function ColourBox({ value, onChange }: { value: string; onChange(v: string): void; }) {
    return (
        <span className={cl("colour")}>
            <input
                className={cl("colour-swatch")}
                type="color"
                value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
                onChange={e => onChange(e.currentTarget.value)}
            />
            <input
                className={cl("input")}
                type="text"
                spellCheck={false}
                placeholder="Discord's"
                value={value}
                onChange={e => onChange(e.currentTarget.value.replace(/[;{}<>\\\n\r]/g, ""))}
            />
        </span>
    );
}

const SHOW_NAMES = { shown: "Shown", edge: "At the edge", hidden: "Hidden" } as const;

function PieceMenu({ id, piece, change }: { id: PieceId; piece: PieceLayout; change(patch: Partial<PieceLayout> | ((l: Layout) => Layout)): void; }) {
    const info = PIECE_INFO[id];
    const windowPiece = WINDOW_PIECES.includes(id);
    const lengthMode = typeof piece.length === "number" ? "fixed" : piece.length;

    return (
        <div className={cl("menu-body")}>
            {info.shows.length > 1 && (
                <Field label="Visibility">
                    <Choice value={piece.show} options={info.shows.map(s => [s, SHOW_NAMES[s]])} onChange={show => change({ show })} />
                </Field>
            )}
            <Field label="Variant">
                <Choice
                    value={piece.variant}
                    options={Object.entries(info.variants)}
                    onChange={variant => {
                        // a strip belongs on top, a column on the side
                        if (id === "servers" && variant === "strip" && (piece.dock === "left" || piece.dock === "right")) {
                            change(l => dockPiece(l, id, "top", "outer"));
                        } else if (id === "servers" && variant !== "strip" && (piece.dock === "top" || piece.dock === "bottom")) {
                            change(l => {
                                const next = dockPiece(l, id, "left", "outer");
                                next.pieces.servers.variant = variant;
                                return next;
                            });
                        } else {
                            change({ variant });
                        }
                    }}
                />
            </Field>
            {info.docks.length > 1 && (
                <Field label="Place">
                    <Choice
                        value={piece.dock}
                        options={info.docks.map(d => [d, d === "float" ? "Float" : SIDE_NAMES[d as Side]])}
                        onChange={dock => change(l => dock === "float" ? floatPiece(l, id, {}) : dockPiece(l, id, dock as Side, windowPiece ? "inner" : "outer"))}
                    />
                </Field>
            )}
            {id !== "chat" && id !== "header" && id !== "titleBar" && piece.dock !== "float" && (
                <Field label="Size">
                    <NumberBox value={typeof piece.size === "number" ? piece.size : null} min={24} max={1200} placeholder="auto" onChange={v => change({ size: v ?? "auto" })} />
                </Field>
            )}
            {piece.dock === "float" && (
                <Field label="Window">
                    <span className={cl("float-fields")}>
                        <NumberBox value={piece.float.w} min={MIN_FLOAT.w} max={4000} onChange={v => change({ float: { ...piece.float, w: v ?? MIN_FLOAT.w } })} />
                        <span>×</span>
                        <NumberBox value={piece.float.h} min={MIN_FLOAT.h} max={4000} onChange={v => change({ float: { ...piece.float, h: v ?? MIN_FLOAT.h } })} />
                    </span>
                </Field>
            )}
            {windowPiece && isSide(piece.dock) && (
                <Field label="Length">
                    <Choice
                        value={lengthMode}
                        options={[["fill", "Fill"], ["auto", "As needed"], ["fixed", "Fixed"]]}
                        onChange={mode => change({ length: mode === "fixed" ? 240 : mode })}
                    />
                    {typeof piece.length === "number" && (
                        <NumberBox value={piece.length} min={24} max={4000} onChange={v => change({ length: v ?? "auto" })} />
                    )}
                </Field>
            )}
            {(id === "channels" || id === "user" || id === "chat" || id === "members") && (
                <Field label="Label">
                    <input className={cl("input")} type="text" maxLength={40} value={piece.label} onChange={e => change({ label: e.currentTarget.value })} />
                </Field>
            )}
        </div>
    );
}

function LookPanel({ look, change }: { look: Look; change(patch: Partial<Look>): void; }) {
    return (
        <div className={cl("menu-body")}>
            <Field label="Gap"><NumberBox value={look.gap} min={0} max={64} onChange={v => change({ gap: v ?? 0 })} /></Field>
            <Field label="Corner radius"><NumberBox value={look.radius} min={0} max={64} onChange={v => change({ radius: v ?? 0 })} /></Field>
            <Field label="Separate cards">
                <input type="checkbox" checked={look.cards} onChange={e => change({ cards: e.currentTarget.checked })} />
            </Field>
            <Field label="Corners belong to">
                <Choice value={look.corners} options={[["rows", "Top and bottom"], ["columns", "The sides"]]} onChange={corners => change({ corners })} />
            </Field>
            <Field label="Background"><ColourBox value={look.background} onChange={background => change({ background })} /></Field>
            <Field label="Card colour"><ColourBox value={look.surface} onChange={surface => change({ surface })} /></Field>
            <Field label="Menus and pop-ups"><ColourBox value={look.raised} onChange={raised => change({ raised })} /></Field>
            <Field label="Border"><ColourBox value={look.border} onChange={border => change({ border })} /></Field>
            <Field label="Accent"><ColourBox value={look.accent} onChange={accent => change({ accent })} /></Field>
            <Field label="Font">
                <input
                    className={cl("input")}
                    type="text"
                    spellCheck={false}
                    placeholder="Discord's"
                    value={look.font}
                    onChange={e => change({ font: e.currentTarget.value.replace(/[;{}<>\\\n\r]/g, "") })}
                />
            </Field>
            <Field label="Reading column width"><NumberBox value={look.chatWidth} min={320} max={4000} onChange={v => change({ chatWidth: v ?? 860 })} /></Field>
            <Field label="Piece labels">
                <input type="checkbox" checked={look.labels} onChange={e => change({ labels: e.currentTarget.checked })} />
            </Field>
            <Field label="Slide time (ms)"><NumberBox value={look.duration} min={0} max={2000} onChange={v => change({ duration: v ?? 0 })} /></Field>
        </div>
    );
}

// ---------------------------------------------------------------- the builder
type Drag =
    | {
        kind: "move"; id: PieceId; pointerId: number; startX: number; startY: number; x: number; y: number;
        /** the piece's box when it was grabbed: the ghost keeps the pointer where it grabbed it */
        start: Rect; started: boolean; zones: Zone[]; hover: number;
    }
    | {
        kind: "size"; id: PieceId; pointerId: number; handle: Handle; startX: number; startY: number;
        start: Rect; from: Layout; readout: string;
    };

export function Builder() {
    const record = source!;
    const [draft, setDraft] = useState<Layout>(() => cloneLayout(record.layout));
    const [history, setHistory] = useState<Layout[]>([]);
    const [menu, setMenu] = useState<{ id: PieceId; at: "piece" | "panel"; } | null>(null);
    const [drag, setDragState] = useState<Drag | null>(null);
    const [panelLeft, setPanelLeft] = useState(false);
    const [clickThrough, setClickThrough] = useState(false);
    const [name, setName] = useState(() => record.builtin ? uniqueName(`${record.name} copy`) : record.name);
    const [, setTick] = useState(0);
    const draftRef = useRef(draft);
    draftRef.current = draft;
    // pointer events can come faster than renders: the ref is the drag as it is now, the state redraws it
    const dragRef = useRef<Drag | null>(null);
    const setDrag = (next: Drag | null) => {
        dragRef.current = next;
        setDragState(next);
    };
    const frame = useRef(0);
    const pendingSize = useRef<Layout | null>(null);

    // the draft is what the interface shows
    useEffect(() => {
        previewDraft({ ...record, id: record.id, native: false, layout: draft });
        const raf = requestAnimationFrame(() => setTick(t => t + 1));
        return () => cancelAnimationFrame(raf);
    }, [draft]);

    // outlines follow the pieces (the window is resized, Discord redraws, a slide ends)
    useEffect(() => {
        const timer = setInterval(() => { if (!dragRef.current) setTick(t => t + 1); }, 300);
        return () => {
            clearInterval(timer);
            cancelAnimationFrame(frame.current);
        };
    }, []);

    // Escape lets go of a drag and puts everything back as it was before it
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            const { current } = dragRef;
            if (event.key !== "Escape" || !current) return;
            event.preventDefault();
            event.stopPropagation();
            cancelAnimationFrame(frame.current);
            pendingSize.current = null;
            if (current.kind === "size") {
                setDraft(current.from);
                setHistory(h => h.slice(0, -1));
            }
            setDrag(null);
        };
        window.addEventListener("keydown", onKey, true);
        return () => window.removeEventListener("keydown", onKey, true);
    }, []);

    const commit = (next: Layout) => {
        setHistory(h => [...h.slice(-49), draftRef.current]);
        setDraft(next);
    };
    const changePiece = (id: PieceId) => (patch: Partial<PieceLayout> | ((l: Layout) => Layout)) => {
        if (typeof patch === "function") return commit(patch(draftRef.current));
        const next = cloneLayout(draftRef.current);
        Object.assign(next.pieces[id], patch);
        commit(next);
    };
    const changeLook = (patch: Partial<Look>) => {
        const next = cloneLayout(draftRef.current);
        Object.assign(next.look, patch);
        commit(next);
    };
    const undo = () => {
        if (!history.length) return;
        setDraft(history[history.length - 1]);
        setHistory(h => h.slice(0, -1));
    };
    const reset = () => commit(cloneLayout(record.layout));

    const close = () => {
        source = null;
        setBuilderOpen(false);
    };
    const cancel = closeBuilder;
    const save = (asNew: boolean) => {
        const overwrite = !asNew && !record.builtin;
        // the version written over comes back if the new one is not kept
        const replaced = overwrite ? getLayout(record.id) ?? null : null;
        const saved = saveUserLayout({
            id: overwrite ? record.id : undefined,
            name: overwrite ? record.name : uniqueName(name.trim() || "My layout"),
            layout: draftRef.current,
            css: record.css,
        });
        close();
        showToast({ text: "Layout saved", variant: "success", duration: 2500, position: "bottom" });
        applyLayout(saved.id, { replaced, reason: "builder: Done" });
    };

    // ---- grabbing a piece
    const startMove = (id: PieceId) => (event: ReactPointerEvent) => {
        if (id === "chat" || event.button !== 0) return;
        const start = rectOf(id as AnchorId);
        if (!start) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        setDrag({
            kind: "move", id, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY,
            start, started: false, zones: [], hover: -1,
        });
    };
    // ---- grabbing an edge
    const startSize = (id: PieceId, handle: Handle) => (event: ReactPointerEvent) => {
        const start = rectOf(id as AnchorId);
        if (!start || event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        setMenu(null);
        setHistory(h => [...h.slice(-49), draftRef.current]);
        setDrag({ kind: "size", id, pointerId: event.pointerId, handle, startX: event.clientX, startY: event.clientY, start, from: draftRef.current, readout: "" });
    };

    const onMove = (event: ReactPointerEvent) => {
        const d = dragRef.current;
        if (!d || event.pointerId !== d.pointerId) return;
        const { clientX: x, clientY: y } = event;
        if (d.kind === "move") {
            const started = d.started || Math.hypot(x - d.startX, y - d.startY) >= DRAG_START;
            if (!started) return;
            // the zones are measured once, when the piece starts moving
            const zones = d.started ? d.zones : zonesFor(d.id, draftRef.current);
            if (!d.started) setMenu(null);
            setDrag({ ...d, x, y, started, zones, hover: zones.findIndex(z => inside(z, x, y)) });
            return;
        }
        const next = resizeBy(d, x - d.startX, y - d.startY);
        setDrag({ ...d, readout: next.readout });
        // one new stylesheet per frame at most
        pendingSize.current = next.layout;
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => {
            if (pendingSize.current) setDraft(pendingSize.current);
            pendingSize.current = null;
        });
    };
    const onUp = (event: ReactPointerEvent) => {
        const d = dragRef.current;
        if (!d || event.pointerId !== d.pointerId) return;
        if (d.kind === "move" && d.started && d.hover >= 0 && !d.zones[d.hover].stay) {
            commit(d.zones[d.hover].apply(draftRef.current, ghostOf({ ...d, x: event.clientX, y: event.clientY })));
        } else if (d.kind === "size") {
            cancelAnimationFrame(frame.current);
            pendingSize.current = null;
            setDraft(resizeBy(d, event.clientX - d.startX, event.clientY - d.startY).layout);
        }
        setDrag(null);
    };

    /** Where the piece being moved would be if let go now: its own box for a floating piece, its floating size otherwise. */
    const ghostOf = (d: Extract<Drag, { kind: "move"; }>): Rect => {
        const p = draft.pieces[d.id];
        if (p.dock === "float") return { ...d.start, x: d.start.x + d.x - d.startX, y: d.start.y + d.y - d.startY };
        // the pointer stays at the same place of the piece, scaled to the smaller box
        const rx = (d.startX - d.start.x) / d.start.w, ry = Math.min(1, (d.startY - d.start.y) / Math.max(1, d.start.h));
        return { x: d.x - rx * p.float.w, y: d.y - Math.min(ry * p.float.h, 24), w: p.float.w, h: p.float.h };
    };

    const S = strips(draft);
    const hiddenPieces = PIECES.filter(id => !rectOf(id as AnchorId));
    const moving = drag?.kind === "move" && drag.started ? drag : null;
    const sizing = drag?.kind === "size" ? drag : null;

    return (
        <div
            className={cl("builder", { "builder-dragging": !!drag })}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={() => setDrag(null)}
        >
            {PIECES.map(id => {
                const r = rectOf(id as AnchorId);
                if (!r) return null;
                const p = draft.pieces[id];
                const movable = id !== "chat";
                return (
                    <div
                        key={id}
                        className={cl("outline", {
                            "outline-grab": movable && !clickThrough,
                            "outline-drag": drag?.id === id,
                            "outline-float": p.dock === "float",
                        })}
                        style={{ left: r.x, top: r.y, width: r.w, height: r.h }}
                        onPointerDown={movable && !clickThrough ? startMove(id) : undefined}
                    >
                        <div className={cl("tag", { "tag-fixed": !movable })} onPointerDown={movable ? e => { e.stopPropagation(); startMove(id)(e); } : undefined}>
                            <span>{PIECE_INFO[id].name}</span>
                            <button
                                type="button"
                                className={cl("tag-menu")}
                                aria-label="Piece options"
                                onPointerDown={e => e.stopPropagation()}
                                onClick={() => setMenu(m => m?.id === id && m.at === "piece" ? null : { id, at: "piece" })}
                            >
                                ⋯
                            </button>
                        </div>
                        {handlesFor(id, draft).map(h => (
                            <div
                                key={h.edge + h.kind}
                                className={cl("handle", `handle-${h.edge}`, { "handle-length": h.kind === "length" })}
                                title={h.kind === "length" ? "Drag to change the length" : "Drag to resize"}
                                onPointerDown={startSize(id, h)}
                            />
                        ))}
                        {sizing?.id === id && sizing.readout && <span className={cl("readout")}>{sizing.readout}</span>}
                        {menu?.id === id && menu.at === "piece" && (
                            <div className={cl("menu", { "menu-up": r.y + 60 > innerHeight / 2, "menu-end": r.x + 300 > innerWidth })} onPointerDown={e => e.stopPropagation()}>
                                <PieceMenu id={id} piece={p} change={changePiece(id)} />
                            </div>
                        )}
                    </div>
                );
            })}

            {moving && moving.zones.map((z, i) => !z.stay && z.text !== "Float here" && (
                <div key={i} className={cl("zone", { "zone-on": i === moving.hover })} style={{ left: z.x, top: z.y, width: z.w, height: z.h }}>
                    {i === moving.hover && <span className={cl("zone-text")}>{z.text}</span>}
                </div>
            ))}
            {moving && (() => {
                const zone = moving.zones[moving.hover];
                const free = zone?.text === "Float here";
                const ghost = ghostOf(moving);
                const shown = free ? snapBox(ghost, containerOf(moving.id, draft)) : ghost;
                return (
                    <div className={cl("ghost", { "ghost-free": free })} style={{ left: shown.x, top: shown.y, width: shown.w, height: shown.h }}>
                        <span className={cl("zone-text")}>{zone ? zone.text : PIECE_INFO[moving.id].name}</span>
                    </div>
                );
            })()}

            <div className={cl("panel", { "panel-left": panelLeft })} onPointerDown={e => e.stopPropagation()}>
                <div className={cl("panel-head")}>
                    <strong className={cl("panel-title")}>Interface builder</strong>
                    <button type="button" className={cl("chip")} onClick={() => setPanelLeft(v => !v)}>Move panel</button>
                </div>
                <div className={cl("panel-sub")}>
                    <span>Editing:</span> <span className={cl("markup")}>{record.name}</span>
                </div>
                <div className={cl("panel-actions")}>
                    <Button size="small" variant="secondary" disabled={!history.length} onClick={undo}>Undo</Button>
                    <Button size="small" variant="secondary" onClick={reset}>Reset</Button>
                    <Button size="small" variant="secondary" onClick={cancel}>Cancel</Button>
                    <Button size="small" variant="primary" onClick={() => save(false)}>Done</Button>
                </div>
                <div className={cl("panel-saveas")}>
                    <input className={cl("input")} type="text" maxLength={60} value={name} onChange={e => setName(e.currentTarget.value)} />
                    <Button size="small" variant="secondary" onClick={() => save(true)}>Save as</Button>
                </div>
                {record.builtin && <div className={cl("hint")}>Built-in layouts stay as they are: Done saves your changes as a new layout with this name.</div>}
                <label className={cl("toggle")}>
                    <input type="checkbox" checked={clickThrough} onChange={e => setClickThrough(e.currentTarget.checked)} />
                    <span>Click through to Discord (move pieces by their name only)</span>
                </label>

                <div className={cl("panel-scroll")}>
                    <div className={cl("section")}>Pieces</div>
                    {PIECES.map(id => {
                        const open = menu?.id === id && menu.at === "panel";
                        const strip = isSide(draft.pieces[id].dock) && WINDOW_PIECES.includes(id)
                            ? S[draft.pieces[id].dock as Side].find(s => s.pieces.includes(id))
                            : undefined;
                        return (
                            <div key={id} className={cl("piece-row")}>
                                <button type="button" className={cl("piece-name", { "piece-off": hiddenPieces.includes(id) })} onClick={() => setMenu(open ? null : { id, at: "panel" })}>
                                    <span>{PIECE_INFO[id].name}</span>
                                    <span className={cl("piece-state")}>
                                        {draft.pieces[id].show !== "shown" ? SHOW_NAMES[draft.pieces[id].show] : draft.pieces[id].dock === "float" ? "Floating" : strip && strip.pieces.length > 1 ? "Shared strip" : ""}
                                    </span>
                                </button>
                                {open && <PieceMenu id={id} piece={draft.pieces[id]} change={changePiece(id)} />}
                            </div>
                        );
                    })}
                    <div className={cl("section")}>Look</div>
                    <LookPanel look={draft.look} change={changeLook} />
                    <div className={cl("hint")}>Grab a piece and move it: let go on a highlighted zone to dock it, anywhere else to make it a floating window. Drag a coloured edge to resize; Escape cancels a drag. The panic shortcut always brings Discord's own layout back.</div>
                </div>
            </div>
        </div>
    );
}

// ---------------------------------------------------------------- "Keep this layout?"
export function ConfirmBar({ endsAt, onKeep, onRevert }: { endsAt: number; onKeep(): void; onRevert(): void; }) {
    const [left, setLeft] = useState(() => Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
    useEffect(() => {
        const timer = setInterval(() => setLeft(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))), 250);
        return () => clearInterval(timer);
    }, [endsAt]);

    return (
        <div className={cl("confirm")} role="alertdialog" aria-label="Keep this layout?">
            <div className={cl("confirm-text")}>
                <strong>Keep this layout?</strong>
                <span>{`Going back in ${left} s`}</span>
            </div>
            <Button size="small" variant="secondary" onClick={() => onRevert()}>Go back</Button>
            <Button size="small" variant="primary" onClick={onKeep}>Keep</Button>
        </div>
    );
}
