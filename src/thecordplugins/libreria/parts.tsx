/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/* The building blocks of the window: the windowed grid, the filter picker, the icons. */

import { classes } from "@utils/misc";
import { useEffect, useLayoutEffect, useRef, useState } from "@webpack/common";
import type { ReactNode } from "react";

import { cl, MARKUP } from "./misc";
import { Label } from "./names";
import { Kind } from "./types";

// ---------- windowed grid and list

/** Rows drawn above and below what is visible, so a scroll does not show a blank strip. */
const OVERSCAN = 2;

interface WindowedProps {
    count: number;
    /** smallest width of a column; 0 for a list (one column) */
    minColumn: number;
    /** height of a list row; a grid's rows are as tall as its columns are wide */
    rowHeight: number;
    gap: number;
    /** @param size width of a cell in pixels */
    render(index: number, size: number): ReactNode;
    /** called while the last drawn row is near the end of what is loaded */
    onNearEnd(): void;
    /** the scroll goes back to the top when this changes */
    resetKey: unknown;
    children?: ReactNode;
}

/**
 * Only the rows on screen are in the page: fifty thousand items are fifty thousand numbers
 * here, not fifty thousand elements. Rows have one height, so the visible ones follow from
 * the scroll position alone.
 */
export function Windowed({ count, minColumn, rowHeight, gap, render, onNearEnd, resetKey, children }: WindowedProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [box, setBox] = useState({ width: 0, height: 0 });
    const [top, setTop] = useState(0);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const measure = () => setBox(old => old.width === el.clientWidth && old.height === el.clientHeight
            ? old
            : { width: el.clientWidth, height: el.clientHeight });
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useLayoutEffect(() => {
        if (ref.current) ref.current.scrollTop = 0;
        setTop(0);
    }, [resetKey]);

    const columns = minColumn ? Math.max(1, Math.floor((box.width + gap) / (minColumn + gap))) : 1;
    const size = Math.max(1, Math.floor((box.width - gap * (columns - 1)) / columns));
    const step = (minColumn ? size : rowHeight) + gap;
    const rows = Math.ceil(count / columns);
    const first = Math.max(0, Math.floor(top / step) - OVERSCAN);
    const last = Math.min(rows, Math.ceil((top + box.height) / step) + OVERSCAN);

    useEffect(() => {
        if (box.height && last >= rows - OVERSCAN) onNearEnd();
    }, [last, rows, box.height, onNearEnd]);

    const cells: ReactNode[] = [];
    if (box.width) {
        for (let index = first * columns; index < Math.min(count, last * columns); index++) cells.push(render(index, size));
    }

    return (
        <div
            ref={ref}
            className={cl("scroller")}
            // the state changes only when the scroll crosses a row: nothing is redrawn in between
            onScroll={e => {
                const next = e.currentTarget.scrollTop;
                setTop(old => Math.floor(old / step) === Math.floor(next / step) ? old : next);
            }}
        >
            <div className={cl("canvas")} style={{ height: Math.max(0, rows * step - gap) }}>
                <div
                    className={cl("cells")}
                    style={{
                        top: first * step,
                        gridTemplateColumns: `repeat(${columns}, ${size}px)`,
                        gridAutoRows: `${minColumn ? size : rowHeight}px`,
                        gap,
                    }}
                >
                    {cells}
                </div>
            </div>
            {children}
        </div>
    );
}

// ---------- filter picker

export interface Option extends Label {
    id: string;
    /** second line of the option: where the chat is */
    hint?: Label;
}

interface PickerProps {
    /** shown when nothing is chosen */
    placeholder: string;
    options: Option[];
    selected?: Option;
    onChange(id: string | undefined): void;
}

/** Options drawn at once: past this the list asks to type. Servers with thousands of members stay light. */
const SHOWN = 80;

const LabelText = ({ label }: { label: Label; }) => label.fixed ? <span>{label.text}</span> : <span className={MARKUP}>{label.text}</span>;

/**
 * A searchable dropdown of the plugin's own rather than Discord's select: names of people and
 * chats must carry the markup class that keeps the Lingua plugin from translating them, and
 * Discord's select draws its options where no class can be set.
 */
export function Picker({ placeholder, options, selected, onChange }: PickerProps) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onDown = (event: MouseEvent) => {
            if (!ref.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", onDown, true);
        return () => document.removeEventListener("mousedown", onDown, true);
    }, [open]);

    const needle = search.trim().toLowerCase();
    const found = needle ? options.filter(o => o.text.toLowerCase().includes(needle) || o.hint?.text.toLowerCase().includes(needle)) : options;

    const choose = (id: string | undefined) => {
        onChange(id);
        setOpen(false);
        setSearch("");
    };

    return (
        <div className={cl("picker")} ref={ref}>
            <button className={classes(cl("chip"), selected && cl("chip-on"))} onClick={() => setOpen(v => !v)}>
                {selected ? <LabelText label={selected} /> : placeholder}
            </button>
            {selected && <button className={cl("chip-clear")} aria-label="Clear" onClick={() => choose(undefined)}>×</button>}
            {open && (
                <div className={cl("pop")}>
                    <input
                        className={cl("input")}
                        value={search}
                        onChange={e => setSearch(e.currentTarget.value)}
                        placeholder="Search"
                        autoFocus
                        // Escape closes the list, not the whole window
                        onKeyDown={e => {
                            if (e.key !== "Escape") return;
                            e.stopPropagation();
                            e.nativeEvent.stopImmediatePropagation();
                            setOpen(false);
                        }}
                    />
                    <div className={cl("pop-list")}>
                        {found.slice(0, SHOWN).map(option => (
                            <button
                                key={option.id}
                                className={classes(cl("option"), option.id === selected?.id && cl("option-on"))}
                                onClick={() => choose(option.id)}
                            >
                                <LabelText label={option} />
                                {option.hint && <span className={cl("option-hint")}><LabelText label={option.hint} /></span>}
                            </button>
                        ))}
                        {found.length > SHOWN && <div className={cl("pop-note")}>Type to narrow the list</div>}
                        {!found.length && <div className={cl("pop-note")}>Nothing found</div>}
                    </div>
                </div>
            )}
        </div>
    );
}

// ---------- icons

const ICON_PATHS: Record<Kind, string> = {
    image: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 13.5 4.5-5 3.5 4 2.5-3L19 17.5V6H5v11.5ZM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
    gif: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm1.5 6v4h3v-2.2H8.3v.9h-.6v-1.4h1.8V10h-3Zm4.5 0v4h1.3v-4H11Zm2.5 0v4h1.3v-1.3h1.5v-1.1h-1.5v-.5h1.9V10h-3.2Z",
    video: "M4 5h11a2 2 0 0 1 2 2v2.6l3.4-2.3a.8.8 0 0 1 1.2.7v8a.8.8 0 0 1-1.2.7L17 14.4V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
    audio: "M9 4.5v9.2a3.2 3.2 0 1 0 2 3V8.4l7-1.7v5a3.2 3.2 0 1 0 2 3V3L9 4.5Z",
    file: "M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.8V9h5.2L13 3.8ZM8 13v1.6h8V13H8Zm0 3.4V18h6v-1.6H8Z",
    link: "M10.6 13.4a1 1 0 0 1 0 1.4 1 1 0 0 1-1.4 0 5 5 0 0 1 0-7l3.5-3.6a5 5 0 0 1 7.1 7.1l-1.5 1.5a7 7 0 0 0-.4-2.4l.5-.5a3 3 0 0 0-4.3-4.3L10.6 9a3 3 0 0 0 0 4.3Zm2.8-4.2a1 1 0 0 1 1.4 0 5 5 0 0 1 0 7l-3.5 3.6a5 5 0 0 1-7.1-7.1l1.5-1.5c0 .8.1 1.6.4 2.4l-.5.5a3 3 0 0 0 4.3 4.3l3.5-3.6a3 3 0 0 0 0-4.2 1 1 0 0 1 0-1.4Z",
};

export function KindIcon({ kind, size = 24 }: { kind: Kind; size?: number; }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" fillRule="evenodd" d={ICON_PATHS[kind]} />
        </svg>
    );
}

/** The title bar button: a stack of pictures. Discord's header icon passes size and colour props, not needed here. */
export function LibraryIcon() {
    return (
        <svg width={20} height={20} viewBox="0 0 24 24" aria-hidden="true">
            <path
                fill="currentColor"
                fillRule="evenodd"
                d="M7 3h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 11.2 3.4-3.7 2.6 3 2-2.3 4 4.3V5H7v9.2ZM10 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM3 7.5v10A2.5 2.5 0 0 0 5.5 20H18v2H5.5A4.5 4.5 0 0 1 1 17.5v-10h2Z"
            />
        </svg>
    );
}
