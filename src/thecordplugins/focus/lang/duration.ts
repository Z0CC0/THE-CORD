/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { Rule } from "../../lingua/types";

/**
 * The plugin writes a duration as "45 min", "2 h" or "3 d" (formatDuration in ../logic.ts). A rule
 * cannot translate a captured unit, so a text with a duration becomes three rules, one per unit.
 * `<D>` marks the duration in the pattern and in the replacement; its number is always $1.
 */
export function durationRules(pattern: string, replacement: string, units: { min: string; h: string; d: string; }): Rule[] {
    return (["min", "h", "d"] as const).map(unit => [
        new RegExp(pattern.replace("<D>", `(\\d+) ${unit}`)),
        replacement.replace("<D>", () => units[unit])
    ]);
}
