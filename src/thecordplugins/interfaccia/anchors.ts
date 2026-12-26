/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Every selector that points at Discord's interface lives in this file and nowhere else.
 *
 * Discord's class names are "<name>_<hash>": the hash changes with updates, the name rarely does.
 * Each anchor is a list of candidates, most reliable first. The first candidate that matches exactly
 * one element wins; an anchor with no winner is reported and the engine writes no rule about it.
 *
 * Grounding (2026-11-21): Discord's own stylesheet for the app shell (asset 795186.bf85594ccdaa4020.css,
 * the same file discord.com/app names today) lays the shell out as a grid whose items are
 *   base > bar (titleBar), base > content > sidebar > { guilds nav, sidebarList, panels }, content > page.
 * Aria labels are translated by Discord, so they only come last and only help an English client.
 */

export type AnchorId =
    | "base" | "content" | "sidebar"
    | "titleBar" | "servers" | "channels" | "user" | "chat"
    | "chatBox" | "chatRow" | "chatMain" | "header" | "members";

export interface AnchorDef {
    /** English name shown in the settings and in the toast. */
    label: string;
    /** The anchor whose element must be the direct parent of this one. */
    parent?: AnchorId;
    /** Not on every page (a DM has no member list): its absence is not a broken anchor. */
    optional?: boolean;
    candidates: string[];
}

/** A class token that starts with "<name>_": `[class*="bar_"]` alone would also match "sidebar_". */
export const c = (name: string) => `:is([class^="${name}_"],[class*=" ${name}_"])`;

/**
 * States Discord writes on its own shell (same stylesheet as above). The engine reads them in CSS, so a view
 * that needs Discord's own arrangement gets it at once, with no script deciding anything:
 *   base[data-fullscreen=true]          a call or a stream fills the window (the title bar is not rendered)
 *   sidebar.hidden_                     the whole sidebar is put away (display:none + visibility:hidden)
 *   sidebar.channelListHidden_          a page with no channel list: the sidebar is as wide as the server bar
 *   sidebar[data-collapsed=true]        the user collapsed the channel list
 * None of these contain :has(), so they can sit inside one.
 */
export const VIEW = {
    fullscreen: "[data-fullscreen=\"true\"]",
    sidebarHidden: `${c("content")} > ${c("sidebar")}${c("hidden")}`,
    listHidden: `${c("content")} > ${c("sidebar")}:is(${c("channelListHidden")}, [data-collapsed="true"])`,
    /** the chat column inside the page, and its row of windows */
    pageChat: `> ${c("chat")}`,
    chatRow: `> ${c("content")}`,
} as const;

export const ANCHORS: Record<AnchorId, AnchorDef> = {
    // ---- containers the window layout is built on
    base: {
        label: "App frame",
        candidates: [
            `div${c("base")}:has(> ${c("content")} > ${c("sidebar")})`,
            `${c("base")}:has(> ${c("content")} ${c("sidebarList")})`,
            "[class*=\"base_\"]:has(> [class*=\"content_\"] > [class*=\"sidebar_\"] > nav)",
        ],
    },
    content: {
        label: "App content",
        parent: "base",
        candidates: [
            `${c("base")} > ${c("content")}:has(> ${c("sidebar")})`,
            `${c("base")} > ${c("content")}`,
            "[class*=\"base_\"] > [class*=\"content_\"]:has(> [class*=\"sidebar_\"])",
        ],
    },
    sidebar: {
        label: "Sidebar",
        parent: "content",
        candidates: [
            `${c("content")} > ${c("sidebar")}:has(> nav)`,
            `${c("content")} > ${c("sidebar")}`,
            "[class*=\"content_\"] > [class*=\"sidebar_\"]:has(> nav)",
        ],
    },

    // ---- pieces of the window
    titleBar: {
        label: "Title bar",
        parent: "base",
        candidates: [
            `${c("base")} > ${c("bar")}`,
            `${c("base")} > div:has(> ${c("trailing")})`,
            `${c("base")} > div:has(${c("winButtons")})`,
        ],
    },
    servers: {
        label: "Server bar",
        parent: "sidebar",
        candidates: [
            `${c("sidebar")} > nav${c("guilds")}`,
            `nav${c("guilds")}`,
            `${c("sidebar")} > nav`,
            "nav[aria-label=\"Servers sidebar\"]",
        ],
    },
    channels: {
        label: "Channel list",
        parent: "sidebar",
        candidates: [
            `${c("sidebar")} > ${c("sidebarList")}`,
            `${c("sidebarList")}`,
            `${c("sidebar")} > div:has(> nav)`,
        ],
    },
    user: {
        label: "User panel",
        parent: "sidebar",
        candidates: [
            `${c("sidebar")} > section${c("panels")}`,
            `section${c("panels")}`,
            `${c("sidebar")} > section`,
            "section[aria-label=\"User area\"]",
        ],
    },
    chat: {
        label: "Chat",
        parent: "content",
        candidates: [
            `${c("content")} > ${c("page")}`,
            `${c("base")} > ${c("content")} > div:has(${c("chat")})`,
            "[class*=\"base_\"] > [class*=\"content_\"] > [class*=\"page_\"]",
        ],
    },

    // ---- inside the chat
    chatBox: {
        label: "Chat column",
        optional: true,
        candidates: [
            `${c("page")} > ${c("chat")}`,
            `${c("page")} ${c("chat")}:has(> ${c("content")})`,
            `${c("page")} ${c("chat")}`,
        ],
    },
    chatRow: {
        label: "Chat row",
        parent: "chatBox",
        optional: true,
        candidates: [
            `${c("chat")} > ${c("content")}:has(> main)`,
            `${c("chat")} > ${c("content")}`,
            `${c("chat")} > div:has(> main)`,
        ],
    },
    chatMain: {
        label: "Messages",
        parent: "chatRow",
        optional: true,
        candidates: [
            `${c("chat")} > ${c("content")} > main${c("chatContent")}`,
            `${c("chat")} > ${c("content")} > main`,
            `main${c("chatContent")}`,
        ],
    },
    header: {
        label: "Chat top bar",
        parent: "chatBox",
        optional: true,
        candidates: [
            `${c("chat")} > ${c("subtitleContainer")}`,
            `${c("chat")} > section${c("title")}`,
            `${c("chat")} > div:has(> section${c("title")})`,
        ],
    },
    members: {
        label: "Member list",
        parent: "chatRow",
        optional: true,
        candidates: [
            `${c("chat")} > ${c("content")} > div:has(> aside${c("membersWrap")})`,
            `${c("chat")} > ${c("content")} > aside${c("membersWrap")}`,
            `${c("chat")} > ${c("content")} > div:has(${c("members")})`,
        ],
    },
};

export const ANCHOR_IDS = Object.keys(ANCHORS) as AnchorId[];

/**
 * Selectors for parts inside a piece, used by the variants. They are always written after the piece's
 * own selector, so a wrong one styles nothing outside that piece.
 */
export const INNER = {
    /** servers: the scrolling list and the groups inside it */
    guildScroller: "[class*=\"scroller_\"]",
    guildTree: "[class*=\"tree_\"]",
    guildGroups: ":is([class*=\"scroller_\"] > div, [class*=\"scroller_\"] ul, [class*=\"folderGroup_\"])",
    guildSeparator: "[class*=\"guildSeparator_\"]",
    /** channels: one row, its text and what hangs on its right */
    channelLink: "[class*=\"link_\"]",
    channelName: ":is([class*=\"name_\"],[class*=\"subtitle_\"])",
    channelExtras: "[class*=\"children_\"]",
    channelWrapper: "[class*=\"wrapper_\"]",
    /** members: a row, its avatar, its text, the group titles */
    memberRow: "[class*=\"layout_\"]",
    memberText: "[class*=\"layout_\"] > [class*=\"content_\"]",
    memberAvatar: "[class*=\"layout_\"] > [class*=\"avatar_\"]",
    memberGroup: "[class*=\"membersGroup_\"]",
    memberItem: "[class*=\"member_\"]",
    memberList: ":is(aside, [class*=\"members_\"])",
    /** user panel: name and status next to the avatar */
    userName: "[class*=\"nameTag_\"]",
    /** chat: the message list and the box you type in */
    messageList: "ol[data-list-id=\"chat-messages\"]",
    chatForm: "form",
    /** chat top bar: the bar itself inside its wrapper */
    headerBar: "section",
    /** Discord's own drag handle on the channel list: the layout owns the width */
    sidebarHandle: "[class*=\"sidebarResizeHandle_\"]",
} as const;

export interface AnchorHit {
    id: AnchorId;
    label: string;
    found: boolean;
    /** Winning selector, or null. */
    selector: string | null;
    /** Position of the winner in the candidate list (0 = the most reliable one). */
    candidate: number;
    /** Why it was not found: "none" matched nothing, "ambiguous" matched several, "misplaced" sits in an unexpected parent. */
    problem: "" | "none" | "ambiguous" | "misplaced" | "parent missing";
    optional: boolean;
    element: Element | null;
}

function safeQuery(root: ParentNode, selector: string): Element[] {
    try {
        return Array.from(root.querySelectorAll(selector));
    } catch {
        // a selector this engine does not understand is the same as one that matches nothing
        return [];
    }
}

/** Resolves every anchor against the page. Reads only, changes nothing. */
export function resolveAnchors(root: ParentNode): Record<AnchorId, AnchorHit> {
    const hits = {} as Record<AnchorId, AnchorHit>;

    for (const id of ANCHOR_IDS) {
        const def = ANCHORS[id];
        const hit: AnchorHit = {
            id, label: def.label, found: false, selector: null, candidate: -1,
            problem: "none", optional: !!def.optional, element: null,
        };
        hits[id] = hit;

        const parent = def.parent ? hits[def.parent] : null;
        if (parent && !parent.found) {
            hit.problem = "parent missing";
            continue;
        }

        for (let i = 0; i < def.candidates.length; i++) {
            const found = safeQuery(root, def.candidates[i]);
            if (found.length === 0) continue;
            if (found.length > 1) {
                hit.problem = "ambiguous";
                continue;
            }
            if (parent && found[0].parentElement !== parent.element) {
                hit.problem = "misplaced";
                continue;
            }
            hit.found = true;
            hit.selector = def.candidates[i];
            hit.candidate = i;
            hit.element = found[0];
            hit.problem = "";
            break;
        }
    }

    return hits;
}

/** What the engine needs: anchor -> selector, or null when the anchor is not usable. */
export type ResolvedSelectors = Record<AnchorId, string | null>;

export function toSelectors(hits: Record<AnchorId, AnchorHit>): ResolvedSelectors {
    const out = {} as ResolvedSelectors;
    for (const id of ANCHOR_IDS) {
        const hit = hits[id];
        // an optional piece that is simply not on this page keeps its best candidate: the rule sleeps until the piece appears
        out[id] = hit.found ? hit.selector : (hit.optional && hit.problem !== "ambiguous" && hit.problem !== "misplaced" ? ANCHORS[id].candidates[0] : null);
    }
    return out;
}
