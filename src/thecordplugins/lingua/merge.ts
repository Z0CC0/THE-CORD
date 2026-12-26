/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings } from "./types";

/**
 * One plugin, several parts, each with its own lang/ folder: the strings and rules of every part, per language.
 * Later parts win on the same key.
 */
export function mergeTranslations(...parts: Record<string, PluginStrings>[]): Record<string, PluginStrings> {
    const out: Record<string, PluginStrings> = {};
    for (const part of parts) {
        for (const [code, pack] of Object.entries(part)) {
            const have = out[code] ?? { strings: {}, rules: [] };
            out[code] = {
                strings: { ...have.strings, ...pack.strings },
                rules: [...(have.rules ?? []), ...(pack.rules ?? [])]
            };
        }
    }
    return out;
}
