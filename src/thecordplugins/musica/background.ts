/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Makes the Spotify player blend into whatever is behind it: it takes the
 * background colour of the first solid element around it, then picks black
 * or white text (and icons) for the best contrast, so the player stays
 * readable on any theme. Re-runs when the theme changes.
 */

import { settings } from "./settings";

// CSS variables the player reads for text and icons: overriding them on the
// player element alone flips title, artist, buttons and the seek bar together.
const FG_VARS = ["--text-strong", "--text-default", "--header-primary", "--header-secondary", "--interactive-icon-default", "--interactive-icon-hover", "--interactive-icon-active"];
const MUTED_VARS = ["--text-muted", "--interactive-normal"];

/** Perceived lightness 0 (black) .. 1 (white), or null if the colour is see-through / unknown. */
function lightness(color: string): number | null {
    // Discord now paints in oklab(L a b [/ alpha]); L is already a lightness 0..1
    const ok = color.match(/oklab\(\s*([\d.]+)[%]?\s+[-\d.]+\s+[-\d.]+(?:\s*\/\s*([\d.]+))?/);
    if (ok) {
        if (ok[2] !== undefined && parseFloat(ok[2]) < 0.9) return null;
        return parseFloat(ok[1]);
    }
    const rgb = color.match(/rgba?\(([^)]+)\)/);
    if (rgb) {
        const [r, g, b, a] = rgb[1].split(/[,/]/).map(s => parseFloat(s));
        if (a !== undefined && a < 0.9) return null;
        const lin = (c: number) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
        return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    }
    return null;
}

/** Colour of the first solid element at or above `el` (walks all the way to <html>). */
function surroundingBackground(el: HTMLElement | null): { color: string; L: number; } | null {
    for (let node = el; node; node = node.parentElement) {
        const color = getComputedStyle(node).backgroundColor;
        const L = lightness(color);
        if (L !== null) return { color, L };
    }
    const bodyColor = getComputedStyle(document.body).backgroundColor;
    const L = lightness(bodyColor);
    return L === null ? null : { color: bodyColor, L };
}

let currentEl: HTMLElement | null = null;

function clear(el: HTMLElement) {
    el.style.removeProperty("background");
    [...FG_VARS, ...MUTED_VARS].forEach(v => el.style.removeProperty(v));
}

export function applyMatchBackground(el = currentEl) {
    if (!el) return;
    if (!settings.store.matchBackground) { clear(el); return; }

    // drop our own override first, so we read the surroundings and not ourselves
    el.style.removeProperty("background");
    const bg = surroundingBackground(el.parentElement);
    if (!bg) return;

    // L is a lightness 0..1; below ~0.5 the surface is dark, so use white text
    const light = bg.L < 0.5;
    const fg = light ? "#ffffff" : "#060607";
    const muted = light ? "rgba(255, 255, 255, 0.6)" : "rgba(6, 6, 7, 0.6)";

    el.style.setProperty("background", bg.color);
    FG_VARS.forEach(v => el.style.setProperty(v, fg));
    MUTED_VARS.forEach(v => el.style.setProperty(v, muted));
}

let observer: MutationObserver | null = null;

/** Called by the Player component on mount; watches for theme changes. */
export function trackPlayerElement(el: HTMLElement | null) {
    currentEl = el;
    applyMatchBackground(el);

    if (!observer) {
        // a theme change rewrites the CSS variables on <html>; re-read then
        observer = new MutationObserver(() => applyMatchBackground());
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    }
}

export function stopMatchBackground() {
    observer?.disconnect();
    observer = null;
    if (currentEl) clear(currentEl);
    currentEl = null;
}
