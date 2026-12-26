/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Logger } from "@utils/Logger";
import { findByPropsLazy } from "@webpack";
import { NavigationRouter } from "@webpack/common";

import { CONTENTS, type Group, NOTICES } from "./lists";
import { settings } from "./settings";

const logger = new Logger("Pulizia");

// Discord's DismissibleContent enum (name <-> number), the module that only holds it and its guild sibling
const DismissibleContent = findByPropsLazy("SUPER_REACTIONS_TAB_SPARKLE", "NAGBAR_NOTICE_PREMIUM_PROMO");

const GROUPS: Group[] = ["quests", "nitro", "shop", "serverBoosts", "appsAndActivities", "otherNotices"];
const STYLE_ID = "tc-pulizia-css";

// Settings rows by their stable key (data-settings-sidebar-item, the attribute Discord itself uses to scroll
// to a row). Billing, Subscriptions and Gift Inventory stay: they hold real purchases and gifts.
// A <style> of our own and not classes on <html>: Discord rewrites the class attribute of <html> as it goes.
const HIDDEN_ROWS: Partial<Record<Group, string>> = {
    // the second one is the "Nitro emoji packs" banner on top of the emoji picker: no stable attribute there,
    // so a class name (fragile, see the README); it is in the flow of the list, the categories close up
    nitro: '[data-settings-sidebar-item="nitro_panel"],[class*="emojiPicker_"] [class*="discoveryHeader_"]',
    serverBoosts: '[data-settings-sidebar-item="premium_guild_subscriptions_panel"]'
};

// the patches exist from boot (before start); after stop() they must let everything through
let active = true;
// the stylesheet only while started: onChange also fires while the plugin is off
let started = false;
let hiddenNotices: Set<string> | null = null;
let hiddenContents: Set<number> | null = null;

const isOn = (group: Group) => settings.store[group] === true;

function buildNotices() {
    const out = new Set<string>();
    for (const group of GROUPS) if (isOn(group)) for (const type of NOTICES[group] ?? []) out.add(type);
    return out;
}

let enumMisses = 0;

/** null while the enum cannot be read, so that a later call tries again; a few tries only, a search is not cheap */
function buildContents() {
    const out = new Set<number>();
    try {
        const names = GROUPS.filter(isOn).flatMap(group => CONTENTS[group] ?? []);
        for (const name of names) {
            const value = DismissibleContent[name];
            if (typeof value === "number") out.add(value);
        }
        return out;
    } catch (e) {
        // the enum was not found: no pop-up is hidden, nothing else breaks
        if (++enumMisses < 3) return null;
        logger.error("DismissibleContent enum not found, pop-ups are not filtered", e);
        return out;
    }
}

/** Called by the NoticeStore patch for every notice type Discord considers. */
export function isNoticeHidden(type: unknown) {
    if (!active || typeof type !== "string") return false;
    hiddenNotices ??= buildNotices();
    return hiddenNotices.has(type);
}

/** Called by the dismissible-content patch for every candidate pop-up, badge or announcement. */
export function isContentHidden(content: unknown) {
    if (!active || typeof content !== "number") return false;
    hiddenContents ??= buildContents();
    return hiddenContents?.has(content) === true;
}

function applyStyle() {
    const selectors = started ? GROUPS.filter(isOn).map(group => HIDDEN_ROWS[group]).filter(Boolean) : [];
    let style = document.getElementById(STYLE_ID);
    if (!selectors.length) {
        style?.remove();
        return;
    }
    if (!style) {
        style = document.createElement("style");
        style.id = STYLE_ID;
        document.head.append(style);
    }
    style.textContent = `${selectors.join(",")}{display:none!important}`;
}

/** A switch changed: rebuild the filters on next use and restyle. Safe while the plugin is off. */
export function refresh() {
    hiddenNotices = hiddenContents = null;
    if (started) applyStyle();
}

/**
 * Discord reopens on the page it was closed on: with Quests hidden that must not be the Quests page,
 * which has no tab to leave it by any more. Also for a link that leads there.
 */
export function leaveQuestHome() {
    try {
        if (started && isOn("quests") && location.pathname.startsWith("/quest-home")) NavigationRouter.transitionTo("/channels/@me");
    } catch (e) {
        logger.error("Could not leave the Quests page", e);
    }
}

export function startRuntime() {
    active = started = true;
    refresh();
    leaveQuestHome();
}

export function stopRuntime() {
    active = started = false;
    hiddenNotices = hiddenContents = null;
    applyStyle();
}
