/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The layouts that ship with the plugin. They cannot be changed: Duplicate makes a copy that can.
 * Only "THE HUB" has colours of its own; every other one keeps Discord's.
 */

import { ROOT_CLASS } from "./engine";
import { defaultLayout, type Layout, type Look, normalizeTracks, type PieceId, type PieceLayout } from "./model";

export interface SavedLayout {
    id: string;
    name: string;
    /** One line about the idea behind it (built-in layouts only). */
    about?: string;
    builtin?: boolean;
    /** Discord's own arrangement: no rule is written at all. */
    native?: boolean;
    /** Key combination that switches to it, like "ctrl+alt+1". */
    keybind?: string;
    layout: Layout;
    /** The user's own CSS, applied only while this layout is. */
    css: string;
}

export const DISCORD_ID = "discord";

function make(pieces: Partial<Record<PieceId, Partial<PieceLayout>>>, look: Partial<Look>): Layout {
    const layout = defaultLayout();
    for (const [id, patch] of Object.entries(pieces)) Object.assign(layout.pieces[id as PieceId], patch);
    Object.assign(layout.look, look);
    return normalizeTracks(layout);
}

/**
 * The author's own style: black, red #ff1f1f,
 * white 1px hairlines, every piece a rounded window, radii 6/7/10/14, red uppercase section labels, the
 * "sheet" easing. Inter is not shipped: it is used when the system has it, Discord's font otherwise.
 */
const hub: SavedLayout = {
    id: "hub",
    name: "THE HUB",
    about: "Black, red and white: every piece a rounded window of its own",
    builtin: true,
    layout: make({
        servers: { dock: "left", track: 0 },
        channels: { dock: "left", track: 1, size: 264, label: "Channels" },
        user: { dock: "left", track: 1, order: 1, size: 264, length: "auto" },
        chat: { variant: "full", label: "Chat" },
        members: { dock: "right", label: "Members" },
    }, {
        gap: 14, radius: 14, cards: true, corners: "rows",
        background: "#000000", surface: "#000000", raised: "#17171a", border: "#ffffff", accent: "#ff1f1f",
        font: "\"Inter\", \"Segoe UI\"", labels: true, easing: "cubic-bezier(0.32, 0.72, 0, 1)", duration: 220,
    }),
    css: [
        "/* THE HUB: the small radii of the house style (6 / 7 / 10 / 14) and its quiet inner lines */",
        `html.${ROOT_CLASS} {`,
        "    --radius-xs: 6px;",
        "    --radius-sm: 7px;",
        "    --radius-md: 10px;",
        "    --radius-lg: 14px;",
        "    --border-subtle: rgba(255, 255, 255, 0.07);",
        "    --text-default: #f5f5f7;",
        "    --text-muted: #98989d;",
        "}",
    ].join("\n"),
};

export const BUILTINS: SavedLayout[] = [
    {
        id: DISCORD_ID,
        name: "Discord",
        about: "Discord's own interface, untouched",
        builtin: true,
        native: true,
        layout: defaultLayout(),
        css: "",
    },
    hub,
    {
        id: "focus",
        name: "Focus",
        about: "Only the conversation: everything else waits at the edges of the window",
        builtin: true,
        layout: make({
            servers: { dock: "left", track: 0, show: "edge" },
            channels: { dock: "left", track: 1, show: "edge", size: 260 },
            user: { dock: "bottom", show: "edge", size: "auto", length: 320 },
            chat: { variant: "column" },
            header: { variant: "compact" },
            members: { dock: "right", show: "edge" },
        }, { chatWidth: 820, duration: 200 }),
        css: "",
    },
    {
        id: "wide",
        name: "Wide",
        about: "Servers as a strip across the top, the whole height below for the channels and the chat",
        builtin: true,
        // the user panel stays under the channels: in a call it grows tall, and on the top strip it made the strip as tall as itself
        layout: make({
            servers: { dock: "top", track: 0, order: 0, variant: "strip" },
            channels: { dock: "left", track: 0, size: 260 },
            user: { dock: "left", track: 0, order: 1, size: 260, length: "auto" },
            members: { dock: "right" },
        }, { gap: 8, radius: 12, cards: true }),
        css: "",
    },
    {
        id: "compact",
        name: "Compact",
        about: "The most room for the chat: small icons, tight lists, members as avatars",
        builtin: true,
        layout: make({
            titleBar: { variant: "slim" },
            servers: { dock: "left", track: 0, variant: "small" },
            channels: { dock: "left", track: 1, size: 200, variant: "compact" },
            user: { dock: "left", track: 1, order: 1, size: 200, length: "auto", variant: "minimal" },
            header: { variant: "compact" },
            members: { dock: "right", variant: "avatars" },
        }, {}),
        css: "",
    },
    {
        id: "mirror",
        name: "Mirror",
        about: "Discord seen in a mirror: servers and channels on the right, members on the left",
        builtin: true,
        layout: make({
            servers: { dock: "right", track: 0 },
            channels: { dock: "right", track: 1, size: 240 },
            user: { dock: "right", track: 1, order: 1, size: 240, length: "auto" },
            members: { dock: "left" },
        }, {}),
        css: "",
    },
    {
        id: "islands",
        name: "Islands",
        about: "Soft separate cards with air between them, the side columns running the whole height",
        builtin: true,
        // the members used to float over the chat, covering its scroll bar and the end of long lines: now a card of their own
        layout: make({
            servers: { dock: "left", track: 0 },
            channels: { dock: "left", track: 1, size: 250 },
            user: { dock: "left", track: 1, order: 1, size: 250, length: "auto" },
            members: { dock: "right", size: 248 },
        }, { gap: 12, radius: 18, cards: true, corners: "columns" }),
        css: "",
    },
];

export function findBuiltin(id: string): SavedLayout | undefined {
    return BUILTINS.find(b => b.id === id);
}
