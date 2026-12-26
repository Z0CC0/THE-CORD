/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Layout -> CSS. Every rule sits under one class on <html>: take the class away and Discord is back as
 * it was. Nothing in the page is moved: the window is Discord's own grid with new tracks, and the two
 * wrappers between the grid and the pieces are dissolved with display:contents.
 *
 * The stylesheet does not depend on what the page shows at the moment it is written. Every view that needs
 * Discord's own arrangement (a call in full screen, the sidebar put away, a page without a channel list)
 * is told apart by a selector on Discord's own state, and a window too narrow for the layout gets a version
 * of it with the side pieces at the edges, by a media query. So navigation never asks for a new stylesheet,
 * and a piece missing for a moment only leaves its rules asleep.
 *
 * A piece whose anchor was never found gets no rule. The window grid needs all of its anchors: with one
 * missing the window stays in Discord's own arrangement and only what is still safe (colours, the inside
 * of the chat) is applied.
 */

import { INNER, type ResolvedSelectors, VIEW } from "./anchors";
import { cloneLayout, isSide, type Layout, type PieceId, type PieceLayout, type Side, type Strip, strips } from "./model";

export const ROOT_CLASS = "tc-interfaccia-on";
const ROOT = `html.${ROOT_CLASS}`;

/** Thickness of a piece that says "auto": [as a column, as a row]. null = whatever its content needs. */
const NATURAL: Record<string, [number | null, number | null]> = {
    servers: [null, null],
    channels: [240, 220],
    "channels/icons": [56, 56],
    user: [240, null],
    "members/avatars": [64, null],
};

/**
 * Stacking order inside the app frame. Discord's chat top bar sits at 100 and its notice slot and the
 * channel list's drag handle at 101, all in the same stacking context as the pieces: anything that slides
 * or floats over the window has to be above them, and stays far below Discord's layers (popouts, menus,
 * modals and tooltips live outside the app frame at 1000 and more).
 */
export const Z = { float: 160, membersFloat: 150, edge: 180, membersEdge: 170, headerEdge: 120, titleEdge: 190 } as const;

/** What a piece waiting at an edge shows of itself, so the pointer can find it. */
const PEEK = 8;

/** Room the chat keeps at the least: below it the side pieces of a layout go to the edges. */
export const MIN_CHAT = 420;

/** Discord's own font stack, kept behind the layout's font. Taken from Discord's --font-primary. */
const DISCORD_FONTS = "\"gg sans\", \"Noto Sans\", \"Helvetica Neue\", Helvetica, Arial, sans-serif";

/** Discord's colour tokens that carry the accent (all present in its 2026-11-21 stylesheet). */
const ACCENT_TOKENS = [
    "--brand-500", "--brand-360", "--background-brand", "--text-brand", "--icon-brand",
    "--control-brand-foreground", "--control-brand-foreground-new", "--control-primary-background-default",
    "--input-border-active", "--tabs-indicator-default", "--switch-background-selected-default",
    "--checkbox-background-selected-default", "--radio-background-selected-default", "--slider-indicator-background",
    "--progressbar-indicator-background", "--badge-primary-background", "--badge-primary-border",
    "--interactive-accent-background-hover", "--interactive-accent-background-selected", "--reaction-border-reacted-default",
];
const ACCENT_HOVER_TOKENS = [
    "--control-primary-background-hover", "--switch-background-selected-hover", "--checkbox-background-selected-hover",
    "--radio-background-selected-hover", "--control-primary-background-active", "--interactive-accent-background-active",
];

export interface BuildResult {
    css: string;
    /** Pieces left without rules because their anchor is missing. */
    skipped: PieceId[];
    /** False when the window stays in Discord's own arrangement. */
    shell: boolean;
    /** Pieces whose length the page has to measure (written as --tci-len-<piece> by the runtime). */
    measure: PieceId[];
    /** Window widths at which the layout changes: below it the members go to the edge of the chat. */
    breakpoints: number[];
}

const px = (n: number) => `${n}px`;
const cssString = (s: string) => `"${s.replace(/[\\"]/g, "\\$&").replace(/[\n\r]/g, " ")}"`;

export function naturalSize(id: PieceId, p: PieceLayout, vertical: boolean): number | null {
    const entry = NATURAL[`${id}/${p.variant}`] ?? NATURAL[id];
    return entry ? entry[vertical ? 0 : 1] : null;
}

function thickness(id: PieceId, p: PieceLayout, vertical: boolean): number | null {
    return typeof p.size === "number" ? p.size : naturalSize(id, p, vertical);
}

/** A rough width of a docked piece, for the narrow-window breakpoints only. */
function roughWidth(id: PieceId, p: PieceLayout): number {
    return thickness(id, p, true) ?? (id === "servers" ? 72 : 240);
}

// ---------------------------------------------------------------- narrow windows

interface Range { min: number | null; max: number | null; layout: Layout; }

/**
 * The layout as it is, and the version of it a window too narrow for it gets: the members, docked beside
 * the chat, go to the edge of the chat instead, one pointer move away. Discord's window cannot be narrower
 * than about 940 px, so one step is enough for the built-in layouts.
 */
function ranges(layout: Layout): { list: Range[]; breakpoints: number[]; } {
    const P = layout.pieces;
    const sideIds = (["servers", "channels", "user"] as PieceId[]).filter(id => P[id].show === "shown" && (P[id].dock === "left" || P[id].dock === "right"));
    // the widest piece of each strip
    const widths = new Map<string, number>();
    for (const id of sideIds) {
        const key = `${P[id].dock}/${P[id].track}`;
        widths.set(key, Math.max(widths.get(key) ?? 0, roughWidth(id, P[id])));
    }
    const sides = [...widths.values()].reduce((a, b) => a + b, 0) + layout.look.gap * (widths.size + 2);
    const membersDocked = P.members.show === "shown" && P.members.dock !== "float";
    if (!membersDocked) return { list: [{ min: null, max: null, layout }], breakpoints: [] };

    const breakpoint = Math.round(sides + roughWidth("members", P.members) + MIN_CHAT);
    const narrow = cloneLayout(layout);
    narrow.pieces.members.show = "edge";
    return {
        list: [{ min: breakpoint, max: null, layout }, { min: null, max: breakpoint, layout: narrow }],
        breakpoints: [breakpoint],
    };
}

// ---------------------------------------------------------------- the stylesheet

/**
 * @param anchors anchor -> selector; null for an anchor that was never found.
 */
export function buildCss(layout: Layout, anchors: ResolvedSelectors): BuildResult {
    const skipped: PieceId[] = [];
    const measure: PieceId[] = [];
    const { look: L, pieces: P } = layout;

    // ---------------------------------------------------------------- colours and font (every view)
    const rootVars: string[] = [];
    if (L.accent) {
        for (const token of ACCENT_TOKENS) rootVars.push(`${token}:${L.accent}!important`);
        for (const token of ACCENT_HOVER_TOKENS) rootVars.push(`${token}:color-mix(in srgb,${L.accent} 82%,black)!important`);
    }
    if (L.surface) {
        for (const token of ["--background-base-lowest", "--background-base-lower", "--background-base-low"]) rootVars.push(`${token}:${L.surface}!important`);
    }
    if (L.raised) {
        for (const token of ["--background-surface-high", "--background-surface-higher", "--background-surface-highest"]) rootVars.push(`${token}:${L.raised}!important`);
    }
    if (L.background) rootVars.push(`--app-frame-background:${L.background}!important`);
    if (L.font) rootVars.push(`--font-primary:${L.font},${DISCORD_FONTS}!important`);
    if (P.titleBar.variant === "slim") rootVars.push("--custom-app-top-bar-height:24px!important");
    if (P.servers.variant === "small") {
        // set where Discord computes the bar's width from them
        rootVars.push("--guildbar-avatar-size:32px!important", "--guildbar-folder-size:40px!important", "--custom-guild-list-padding:8px!important");
    }

    const shellAnchors = ["base", "content", "sidebar", "servers", "channels", "user", "chat"] as const;
    const shell = shellAnchors.every(id => anchors[id]);
    for (const id of ["servers", "channels", "user", "chat"] as const) if (!anchors[id]) skipped.push(id);
    if (!anchors.titleBar) skipped.push("titleBar");
    if (!anchors.chatBox) skipped.push("header", "members");
    else {
        if (!anchors.header) skipped.push("header");
        if (!anchors.members || !anchors.chatRow) skipped.push("members");
    }

    const { list, breakpoints } = ranges(layout);
    const blocks: string[] = [];
    for (const range of list) {
        const body = [
            ...(shell ? shellCss(range.layout, anchors, measure) : []),
            ...chatCss(range.layout, anchors, shell),
        ];
        if (!body.length) continue;
        const query = [range.min !== null && `(${px(range.min)} <= width)`, range.max !== null && `(width < ${px(range.max)})`].filter(Boolean).join(" and ");
        blocks.push(query ? `@media ${query}{\n${body.join("\n")}\n}` : body.join("\n"));
    }

    const head = rootVars.length ? `${ROOT}{${rootVars.join(";")}}` : "";
    const css = [head, ...blocks].filter(Boolean).join("\n");
    return { css, skipped: [...new Set(skipped)], shell, measure: [...new Set(measure)], breakpoints: shell ? breakpoints : [] };
}

/** Rule writer: every selector of a list goes under the root class and, when given, under a scope. */
function writer(out: string[]) {
    return (selector: string, decls: Array<string | false | null | undefined>) => {
        const body = decls.filter(Boolean).join(";");
        if (body) out.push(`${ROOT} ${selector}{${body}}`);
    };
}

function cardOf(L: Layout["look"]): string[] {
    return L.cards ? [
        `border-radius:${px(L.radius)}!important`,
        "overflow:hidden!important",
        "box-sizing:border-box!important",
        `border:${L.border ? `1px solid ${L.border}` : "none"}!important`,
        L.surface && `background:${L.surface}!important`,
    ].filter(Boolean) as string[] : [];
}

function labelOf(layout: Layout, rule: ReturnType<typeof writer>) {
    return (selector: string, id: PieceId) => {
        const { look: L, pieces: P } = layout;
        if (!L.labels || !P[id].label) return;
        rule(`${selector}::before`, [
            `content:${cssString(P[id].label)}`, "display:block", "flex:0 0 auto", "padding:10px 14px 4px",
            `color:${L.accent || "var(--text-brand)"}`, "font:700 11px/1.3 var(--font-primary)",
            "letter-spacing:.06em", "text-transform:uppercase", "pointer-events:none",
        ]);
    };
}

// ---------------------------------------------------------------- the window
function shellCss(layout: Layout, anchors: ResolvedSelectors, measure: PieceId[]): string[] {
    const out: string[] = [];
    const P = layout.pieces;
    const base = anchors.base!;
    const notFull = `:not(${VIEW.fullscreen}):not(:has(> ${VIEW.sidebarHidden}))`;

    // a page without a channel list gets the same layout without it, so its column does not stay empty
    const channelsShown = P.channels.show !== "hidden";
    const views: Array<{ scope: string; layout: Layout; }> = [];
    if (channelsShown) {
        const noList = cloneLayout(layout);
        const N = noList.pieces;
        N.channels.show = "hidden";
        // left alone in the channels' strip the user panel would stretch over the whole height: like Discord, it goes under the server bar
        const shared = N.user.show === "shown" && N.user.dock === N.channels.dock && N.user.track === N.channels.track && isSide(N.user.dock);
        if (shared && N.servers.show === "shown" && isSide(N.servers.dock)) {
            Object.assign(N.user, { dock: N.servers.dock, track: N.servers.track, order: 99, length: "auto", size: "auto" });
        }
        views.push({ scope: `${base}${notFull}:not(:has(> ${VIEW.listHidden}))`, layout });
        views.push({ scope: `${base}${notFull}:has(> ${VIEW.listHidden})`, layout: noList });
    } else {
        views.push({ scope: `${base}${notFull}`, layout });
    }
    for (const view of views) out.push(...windowRules(view.layout, anchors, view.scope, measure));
    return out;
}

function windowRules(layout: Layout, anchors: ResolvedSelectors, scope: string, measure: PieceId[]): string[] {
    const out: string[] = [];
    const raw = writer(out);
    /** a rule for something inside the app frame, only while the frame is in a view the layout is for */
    const rule = (selector: string, decls: Array<string | false | null | undefined>) => raw(`${scope} ${selector}`, decls);
    const { look: L, pieces: P } = layout;
    const half = L.gap / 2;
    const slide = `transition:transform ${L.duration}ms ${L.easing},opacity ${L.duration}ms ${L.easing}`;
    const floatRadius = px(L.cards ? L.radius : 8);
    const card = () => cardOf(L);
    const label = labelOf(layout, (s, d) => rule(s, d));

    const S = strips(layout);
    const titleKnown = !!anchors.titleBar;
    // an unknown title bar keeps its row on top: Discord's own rule puts it in the area named titleBar
    const titleRow = !titleKnown || P.titleBar.show === "shown";
    const titleBottom = titleKnown && P.titleBar.dock === "bottom";

    const stripSize = (strip: Strip): string => {
        const vertical = strip.side === "left" || strip.side === "right";
        const sizes = strip.pieces.map(id => thickness(id, P[id], vertical));
        // a server bar lying down has no height of its own worth trusting: it gets the width it has standing up
        if (!vertical && strip.pieces.includes("servers") && P.servers.size === "auto") {
            const others = sizes.filter((s, i) => strip.pieces[i] !== "servers");
            if (others.every(s => s !== null)) return `max(var(--custom-guild-list-width), ${px(Math.max(0, ...(others as number[])))})`;
            return "auto";
        }
        return sizes.some(s => s === null) ? "auto" : px(Math.max(...(sizes as number[])));
    };

    // columns: left strips from the edge inwards, the chat, right strips from the chat outwards
    const cols = [...S.left.map(stripSize), "minmax(0,1fr)", ...[...S.right].reverse().map(stripSize)];
    const centreCol = S.left.length + 1;
    const colOf = (strip: Strip) => strip.side === "left"
        ? S.left.indexOf(strip) + 1
        : cols.length - S.right.indexOf(strip);

    // rows: [title bar] notice [top strips] chat [bottom strips] [title bar]
    // The chat's cell is named "page" and the notice row "notice", as in Discord's own grid: whatever Discord
    // puts in the frame besides the known pieces finds its own area.
    const rows: string[] = [];
    const areas: string[] = [];
    const pushRow = (size: string, area: string | ((col: number) => string)) => {
        rows.push(size);
        areas.push(`"${cols.map((_, i) => typeof area === "string" ? area : area(i + 1)).join(" ")}"`);
        return rows.length;
    };
    if (titleRow && !titleBottom) pushRow("var(--custom-app-top-bar-height)", "titleBar");
    const noticeRow = pushRow("min-content", "notice");
    const topRows = S.top.map(strip => pushRow(stripSize(strip), "."));
    const midRow = pushRow("minmax(0,1fr)", col => col === centreCol ? "page" : ".");
    const bottomRows = [...S.bottom].reverse().map(strip => pushRow(stripSize(strip), ".")).reverse();
    if (titleRow && titleBottom) pushRow("var(--custom-app-top-bar-height)", "titleBar");

    const bandStart = noticeRow + 1;
    const bandEnd = (bottomRows.length ? Math.max(...bottomRows) : midRow) + 1;
    const rowOf = (strip: Strip) => strip.side === "top" ? topRows[S.top.indexOf(strip)] : bottomRows[S.bottom.indexOf(strip)];

    const areaOf = (strip: Strip): string => {
        if (strip.side === "left" || strip.side === "right") {
            const col = colOf(strip);
            return L.corners === "columns"
                ? `${bandStart}/${col}/${bandEnd}/${col + 1}`
                : `${midRow}/${col}/${midRow + 1}/${col + 1}`;
        }
        const row = rowOf(strip);
        return L.corners === "columns"
            ? `${row}/${centreCol}/${row + 1}/${centreCol + 1}`
            : `${row}/1/${row + 1}/-1`;
    };

    raw(scope, [
        "display:grid!important",
        `grid-template-columns:${cols.join(" ")}!important`,
        `grid-template-rows:${rows.join(" ")}!important`,
        `grid-template-areas:${areas.join(" ")}!important`,
        "gap:0!important",
        `padding:${px(half)}!important`,
        "box-sizing:border-box!important",
        L.background && `background:${L.background}!important`,
    ]);
    // the two wrappers dissolve: their children become items of the grid above
    rule(`:is(${anchors.content}, ${anchors.sidebar})`, ["display:contents!important", "--custom-app-panels-height:0px!important"]);
    // the user panel no longer floats over the lists: they need no room for it
    rule(`:is(${anchors.servers}, ${anchors.channels})`, ["--custom-app-panels-height:0px!important"]);
    // anything unknown in the dissolved sidebar goes to the notice row instead of a random cell
    rule(`${anchors.sidebar} > :not(${anchors.servers}):not(${anchors.channels}):not(${anchors.user})`, ["grid-area:notice!important"]);
    rule(`${anchors.sidebar}::after`, ["display:none!important"]);
    rule(`${anchors.sidebar} > ${INNER.sidebarHandle}`, ["display:none!important"]);

    const resetBox = [
        "position:relative!important", "inset:auto!important", "width:auto!important", "height:auto!important",
        "min-width:0!important", "min-height:0!important", "max-width:none!important", "max-height:none!important",
        "box-sizing:border-box!important", "transform:none",
    ];

    // ---- the chat
    // a piece waiting at an edge shows an 8 px sliver there: the chat leaves it that room, so the sliver covers nothing
    const peekRoom = (side: Side) => (["servers", "channels", "user"] as PieceId[]).some(id => P[id].show === "edge" && P[id].dock === side) ? half + PEEK : half;
    rule(anchors.chat!, [
        `grid-area:${midRow}/${centreCol}/${midRow + 1}/${centreCol + 1}!important`,
        `margin:${px(peekRoom("top"))} ${px(peekRoom("right"))} ${px(peekRoom("bottom"))} ${px(peekRoom("left"))}!important`,
        "min-width:0!important", "min-height:0!important", "width:auto!important", "height:auto!important",
    ]);

    // ---- pieces docked in strips
    for (const side of ["left", "right", "top", "bottom"] as Side[]) {
        for (const strip of S[side]) {
            const vertical = side === "left" || side === "right";
            const list = strip.pieces;
            // exactly one piece takes the rest: the first that asks, or the last one when nobody does
            let fill = list.findIndex(id => P[id].length === "fill");
            if (fill < 0) fill = list.length - 1;

            const lengthOf = (id: PieceId, index: number): string | null => {
                if (index === fill) return null;
                const { length } = P[id];
                if (typeof length === "number") return px(length);
                measure.push(id);
                return `var(--tci-len-${id},56px)`;
            };
            const sum = (from: number, to: number) => {
                const parts = [px(half)];
                for (let i = from; i < to; i++) {
                    const length = lengthOf(list[i], i);
                    if (length) parts.push(length, px(L.gap));
                }
                return parts.length === 1 ? parts[0] : `calc(${parts.join(" + ")})`;
            };

            list.forEach((id, index) => {
                const p = P[id];
                const selector = anchors[id]!;
                const before = index <= fill ? sum(0, index) : px(half);
                const after = index >= fill ? sum(index + 1, list.length) : px(half);
                const own = lengthOf(id, index);
                const numeric = typeof p.length === "number" && index !== fill;
                const align = index === fill ? "stretch" : index < fill ? "start" : "end";

                const margin = vertical
                    ? `${before} ${px(half)} ${after} ${px(half)}`
                    : `${px(half)} ${after} ${px(half)} ${before}`;

                rule(selector, [
                    `grid-area:${areaOf(strip)}!important`,
                    ...resetBox,
                    `margin:${margin}!important`,
                    vertical ? `align-self:${align}!important` : `justify-self:${align}!important`,
                    vertical ? "justify-self:stretch!important" : "align-self:stretch!important",
                    numeric && own && (vertical ? `height:${own}!important` : `width:${own}!important`),
                    // a piece that takes what it needs never takes more than its strip
                    !numeric && index !== fill && (vertical ? "max-height:calc(100% - 48px)!important" : "max-width:calc(100% - 96px)!important"),
                    !numeric && index !== fill && (vertical ? "overflow-y:auto!important" : "overflow-x:auto!important"),
                    // the bar keeps Discord's own width: the strip is as wide as the bar, not as its content (nor as a piece sharing it)
                    list.includes("servers") && vertical && P.servers.size === "auto" && typeof p.size !== "number" && "width:var(--custom-guild-list-width)!important",
                    ...card(),
                ]);
            });
        }
    }

    // ---- pieces that slide in from an edge, and floating ones
    const band = `${bandStart}/1/${bandEnd}/-1`;
    for (const side of ["left", "right", "top", "bottom"] as Side[]) {
        const group = (["servers", "channels", "user"] as PieceId[])
            .filter(id => P[id].show === "edge" && P[id].dock === side)
            .sort((a, b) => P[a].track - P[b].track || P[a].order - P[b].order);
        const vertical = side === "left" || side === "right";
        let offset = 0;
        const selectors = group.map(id => anchors[id]!);
        // :has() cannot sit inside :has(): the group opens together only when no selector uses it
        const together = group.length > 1 && !selectors.some(s => s.includes(":has("));

        for (const id of group) {
            const p = P[id];
            const selector = anchors[id]!;
            const size = thickness(id, p, vertical);
            const sizeCss = size !== null ? px(size) : id === "servers" && vertical ? "var(--custom-guild-list-width)" : "auto";
            const numeric = typeof p.length === "number";
            const away = side === "left" || side === "top" ? "-100% - " : "100% + ";
            const peek = side === "left" || side === "top" ? " + 8px" : " - 8px";

            rule(selector, [
                "position:absolute!important", `grid-area:${band}!important`, `z-index:${Z.edge}!important`, "margin:0!important",
                "min-width:0!important", "min-height:0!important", "max-width:none!important", "box-sizing:border-box!important",
                ...(vertical
                    ? [
                        `${side}:${px(offset)}!important`, `${side === "left" ? "right" : "left"}:auto!important`,
                        `top:${px(half)}!important`, numeric ? `bottom:auto!important;height:${px(p.length as number)}!important` : `bottom:${px(half)}!important;height:auto!important`,
                        `width:${sizeCss}!important`,
                        `transform:translateX(calc(${away}${px(offset)}${peek}))`,
                    ]
                    : [
                        `${side}:${px(offset)}!important`, `${side === "top" ? "bottom" : "top"}:auto!important`,
                        `left:${px(half)}!important`, numeric ? `right:auto!important;width:${px(p.length as number)}!important` : `right:${px(half)}!important;width:auto!important`,
                        `height:${sizeCss}!important`, "max-height:70%!important",
                        `transform:translateY(calc(${away}${px(offset)}${peek}))`,
                    ]),
                // the peeking edge is what the pointer finds: it must not look like nothing
                "opacity:.35", slide,
                `border-radius:${floatRadius}!important`, "overflow:hidden!important", "box-shadow:var(--shadow-high)",
                `background:${L.surface || "var(--background-base-lower)"}!important`,
                L.border && `border:1px solid ${L.border}!important`,
            ]);
            const open = together
                ? `${scope}:has(:is(${selectors.join(", ")}):is(:hover, :focus-within)) ${selector}`
                : `${scope} ${selector}:is(:hover, :focus-within)`;
            raw(open, ["transform:none", "opacity:1"]);
            offset += (size ?? 72) + L.gap;
        }
    }

    for (const id of ["servers", "channels", "user"] as PieceId[]) {
        const p = P[id];
        const selector = anchors[id]!;
        if (p.show === "hidden") {
            rule(selector, ["display:none!important"]);
        } else if (p.dock === "float" && p.show === "shown") {
            rule(selector, [
                "position:absolute!important", `grid-area:${band}!important`, `z-index:${Z.float}!important`, "margin:0!important",
                ...floatBox(p),
                "min-width:0!important", "min-height:0!important", "max-width:100%!important", "max-height:100%!important",
                "box-sizing:border-box!important", "transform:none",
                `border-radius:${floatRadius}!important`, "overflow:hidden!important", "box-shadow:var(--shadow-high)",
                `background:${L.surface || "var(--background-base-lower)"}!important`,
                L.border && `border:1px solid ${L.border}!important`,
            ]);
        }
    }

    // ---- what each window piece needs besides its place
    // the bar lies down whenever it is docked on top or at the bottom; "strip" asks for it when floating too
    const lying = (P.servers.dock === "top" || P.servers.dock === "bottom" || (P.servers.dock === "float" && P.servers.variant === "strip")) && P.servers.show !== "hidden";
    rule(anchors.servers!, ["-webkit-mask:none!important", "mask:none!important"]);
    if (lying) {
        // the list lies down: Discord's column becomes a row that scrolls sideways
        rule(`${anchors.servers} ${INNER.guildTree}`, ["flex-direction:row!important", "height:100%", "align-items:center"]);
        rule(`${anchors.servers} ${INNER.guildScroller}`, [
            "display:flex!important", "flex-direction:row!important", "align-items:center", "flex:1 1 auto",
            "overflow-x:auto!important", "overflow-y:hidden!important", "padding:0 8px!important", "scrollbar-width:none",
        ]);
        rule(`${anchors.servers} ${INNER.guildGroups}`, ["display:flex!important", "flex-direction:row!important", "align-items:center", "height:auto!important"]);
        rule(`${anchors.servers} ${INNER.guildSeparator}`, ["width:1px!important", "height:32px!important", "margin:0 4px"]);
    } else if (typeof P.servers.size === "number" && P.servers.dock !== "float") {
        raw(scope, [`--custom-guild-list-width:${px(P.servers.size)}!important`]);
    }

    const channelsWidth = thickness("channels", P.channels, true);
    if ((P.channels.dock === "left" || P.channels.dock === "right") && channelsWidth !== null) {
        raw(scope, [`--custom-guild-sidebar-width:calc(${px(channelsWidth)} + var(--custom-guild-list-width))!important`]);
    }
    rule(anchors.channels!, [L.cards ? null : "border-top:none!important"]);
    if (P.channels.variant === "compact") {
        rule(anchors.channels!, ["--channels-name-line-height:18px"]);
        rule(`${anchors.channels} ${INNER.channelLink}`, ["padding-block:1px!important"]);
        rule(`${anchors.channels} ${INNER.channelName}`, ["font-size:13px!important"]);
    } else if (P.channels.variant === "icons") {
        rule(`${anchors.channels} ${INNER.channelLink} :is(${INNER.channelName}, ${INNER.channelExtras})`, ["display:none!important"]);
        rule(`${anchors.channels} ${INNER.channelLink}`, ["align-items:center", "padding-inline:0!important"]);
        rule(`${anchors.channels} ${INNER.channelWrapper}`, ["margin-inline:4px!important"]);
        rule(`${anchors.channels} :is(header, h2, h3)`, ["font-size:0!important"]);
    }

    if (P.user.variant === "minimal") rule(`${anchors.user} ${INNER.userName}`, ["display:none!important"]);

    label(anchors.channels!, "channels");
    label(anchors.user!, "user");

    // ---- the title bar
    if (titleKnown) {
        const bar = anchors.titleBar!;
        if (P.titleBar.show === "hidden") {
            rule(bar, ["display:none!important"]);
        } else if (P.titleBar.show === "edge") {
            const bottom = P.titleBar.dock === "bottom";
            rule(bar, [
                "position:absolute!important", "grid-area:1/1/-1/-1!important", "left:0!important", "right:0!important",
                bottom ? "bottom:0!important;top:auto!important" : "top:0!important;bottom:auto!important",
                `z-index:${Z.titleEdge}!important`, "background:var(--background-base-lowest)",
                `transform:translateY(calc(${bottom ? "100% - 6px" : "-100% + 6px"}))`, "opacity:.35", slide,
            ]);
            rule(`${bar}:is(:hover, :focus-within)`, ["transform:none", "opacity:1"]);
        }
    }

    return out;
}

/** Where a floating piece sits in its container, from the edge it keeps its distance from. */
function floatBox(p: PieceLayout): string[] {
    const { x, y, w, h, ax, ay } = p.float;
    const at = (n: number, size: number) => `clamp(0px, ${px(n)}, calc(100% - ${px(size)}))`;
    return [
        ax === "end" ? `right:${at(x, w)}!important;left:auto!important` : `left:${at(x, w)}!important;right:auto!important`,
        ay === "end" ? `bottom:${at(y, h)}!important;top:auto!important` : `top:${at(y, h)}!important;bottom:auto!important`,
        `width:${px(w)}!important`, `height:${px(h)}!important`,
    ];
}

// ---------------------------------------------------------------- inside the chat
function chatCss(layout: Layout, anchors: ResolvedSelectors, shell: boolean): string[] {
    const out: string[] = [];
    const rule = writer(out);
    const { look: L, pieces: P } = layout;
    const slide = `transition:transform ${L.duration}ms ${L.easing},opacity ${L.duration}ms ${L.easing}`;
    const floatRadius = px(L.cards ? L.radius : 8);
    const card = () => cardOf(L);
    const label = labelOf(layout, rule);

    // ---- cards: decided by the page itself, so a text channel, a call, the friends page and a forum each get
    // the right ones without a new stylesheet
    if (L.cards && shell) {
        const box = anchors.chatBox;
        // a page with no chat column (friends, discovery, a shop page...) is one card
        rule(`${anchors.chat}:not(:has(${VIEW.pageChat}))`, card());
        if (box) {
            // a chat column with its row of windows: the top bar, the messages and the members are cards
            rule(`${box}:has(${VIEW.chatRow})`, ["background:transparent!important", "border:none!important", `gap:${px(L.gap)}`]);
            // a chat column without that row (a call): the column is the card
            rule(`${box}:not(:has(${VIEW.chatRow}))`, card());
            if (anchors.chatRow) rule(anchors.chatRow, [`gap:${px(L.gap)}`]);
            if (anchors.chatMain) rule(anchors.chatMain, card());
            if (anchors.header) rule(anchors.header, card());
            if (anchors.members) rule(anchors.members, card());
        }
    }

    if (!anchors.chatBox) return out;
    const box = anchors.chatBox;
    label(box, "chat");

    if (P.header.variant === "compact") rule(box, ["--custom-channel-header-height:36px"]);

    if (anchors.header) {
        const { header } = anchors;
        // the bar is a flex item above the row of windows, and as a card it has overflow:hidden, so nothing stops
        // it from shrinking: with the member list open the row asks for more than there is and the bar went to 0
        if (P.header.show === "shown") rule(header, ["flex-shrink:0!important"]);
        if (P.header.show === "hidden") {
            rule(header, ["display:none!important"]);
        } else if (P.header.show === "edge") {
            const bottom = P.header.dock === "bottom";
            rule(header, [
                "position:absolute!important", "left:0!important", "right:0!important",
                bottom ? "bottom:0!important;top:auto!important" : "top:0!important;bottom:auto!important",
                `z-index:${Z.headerEdge}!important`, `background:${L.surface || "var(--background-base-lower)"}`,
                `transform:translateY(calc(${bottom ? "100% - 6px" : "-100% + 6px"}))`, "opacity:.35", slide,
            ]);
            rule(`${header}:is(:hover, :focus-within)`, ["transform:none", "opacity:1"]);
        } else if (P.header.dock === "bottom") {
            rule(header, ["order:5!important"]);
            rule(`${header} ${INNER.headerBar}`, ["border-bottom:none!important", "border-top:1px solid var(--border-subtle)"]);
        }
        if (P.header.variant === "compact") rule(`${header} ${INNER.headerBar}`, ["padding-block:2px!important"]);
    }

    if (anchors.chatMain && P.chat.variant === "column") {
        rule(`${anchors.chatMain} :is(${INNER.messageList}, ${INNER.chatForm})`, [
            `max-width:${px(L.chatWidth)}`, "width:100%", "margin-inline:auto!important", "box-sizing:border-box",
        ]);
    }

    if (anchors.members && anchors.chatRow) {
        const m = anchors.members;
        const p = P.members;
        const width = thickness("members", p, true);
        const narrow = p.variant === "avatars";
        const fitInside = () => rule(`${m} ${INNER.memberList}`, ["min-width:0!important", "width:100%!important"]);

        if (p.show === "hidden") {
            rule(m, ["display:none!important"]);
        } else if (p.show === "edge") {
            const left = p.dock === "left";
            rule(m, [
                "position:absolute!important", "top:0!important", "bottom:0!important", `z-index:${Z.membersEdge}!important`,
                left ? "left:0!important;right:auto!important" : "right:0!important;left:auto!important",
                `width:${px(width ?? 240)}!important`, `--custom-member-list-width:${px(width ?? 240)}`,
                `transform:translateX(calc(${left ? "-100% + 8px" : "100% - 8px"}))`, "opacity:.35", slide,
                "box-shadow:var(--shadow-high)", "overflow:hidden",
                L.cards && `border-radius:${floatRadius}!important`,
                `background:${L.surface || "var(--background-base-lower)"}!important`,
            ]);
            rule(`${m}:is(:hover, :focus-within)`, ["transform:none", "opacity:1"]);
            // the sliver would sit on the scroll bar of the messages: the row keeps that strip free
            rule(anchors.chatRow, [`padding-${left ? "left" : "right"}:${px(PEEK)}!important`, "box-sizing:border-box!important"]);
            fitInside();
        } else if (p.dock === "float") {
            rule(m, [
                "position:absolute!important", `z-index:${Z.membersFloat}!important`,
                ...floatBox(p), "max-width:100%", "max-height:100%",
                `--custom-member-list-width:${px(p.float.w)}`,
                `border-radius:${floatRadius}!important`, "overflow:hidden!important", "box-shadow:var(--shadow-high)",
                L.border ? `border:1px solid ${L.border}!important` : "border:1px solid var(--border-subtle)!important",
            ]);
            fitInside();
        } else {
            rule(m, [
                p.dock === "left" && "order:-1!important",
                p.dock === "left" && !L.cards && "border-inline-start:none!important;border-inline-end:1px solid var(--border-subtle)",
                width !== null && `--custom-member-list-width:${px(width)}`,
            ]);
        }

        if (narrow && p.show !== "hidden") {
            rule(`${m} ${INNER.memberText}`, ["display:none!important"]);
            rule(`${m} ${INNER.memberRow}`, ["justify-content:center"]);
            rule(`${m} ${INNER.memberAvatar}`, ["margin-inline-end:0!important"]);
            rule(`${m} ${INNER.memberItem}`, ["margin-inline:4px!important", "max-width:none!important"]);
            rule(`${m} ${INNER.memberGroup}`, ["font-size:0!important", "padding:6px 0 0!important", "margin:0 12px 6px", "border-top:1px solid var(--border-subtle)", "height:0!important"]);
        }
        label(m, "members");
    }
    return out;
}
