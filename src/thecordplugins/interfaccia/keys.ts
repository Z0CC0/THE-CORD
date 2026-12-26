/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** Key combinations as text: "ctrl+alt+shift+0". Modifiers first, always in this order, then one key. */

type KeyLike = Pick<KeyboardEvent, "ctrlKey" | "altKey" | "shiftKey" | "metaKey" | "key" | "code">;

const MODIFIER_KEYS = ["Control", "Alt", "Shift", "Meta", "AltGraph"];

/** The key itself, from the physical key when it is a letter or a digit so Shift does not change it. */
function keyName(event: KeyLike): string {
    const { code } = event;
    if (/^Key[A-Z]$/.test(code)) return code.slice(3).toLowerCase();
    if (/^Digit\d$/.test(code)) return code.slice(5);
    if (/^Numpad\d$/.test(code)) return `num${code.slice(6)}`;
    return (event.key === " " ? "space" : event.key).toLowerCase();
}

/** The combination being pressed, or "" while only modifiers are down. */
export function comboFromEvent(event: KeyLike): string {
    if (MODIFIER_KEYS.includes(event.key)) return "";
    const parts: string[] = [];
    if (event.ctrlKey) parts.push("ctrl");
    if (event.altKey) parts.push("alt");
    if (event.shiftKey) parts.push("shift");
    if (event.metaKey) parts.push("meta");
    parts.push(keyName(event));
    return parts.join("+");
}

/** A combination a layout may use: at least Ctrl or Alt, so typing never triggers it. */
export function isUsableCombo(combo: string): boolean {
    const parts = combo.split("+");
    return parts.length >= 2 && (parts.includes("ctrl") || parts.includes("alt") || parts.includes("meta"));
}

export function prettyCombo(combo: string): string {
    return combo.split("+").map(p => p.length === 1 ? p.toUpperCase() : p[0].toUpperCase() + p.slice(1)).join(" + ");
}

/** While a shortcut is being recorded in the settings, no shortcut fires. */
export const recorder = { active: false };
