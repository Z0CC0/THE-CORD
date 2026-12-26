/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** English text as rendered -> translated text. */
export type Strings = Record<string, string>;

/** Dynamic texts: a pattern on the trimmed English text and its replacement (String.replace syntax, $1...). */
export type Rule = [RegExp, string];

/** One language of the engine's interface: src/thecordplugins/lingua/dizionari/<code>.ts */
export interface LanguagePack {
    /** Discord-style code: "it", "es", "pt-BR", "zh-CN"... */
    code: string;
    /** Name in its own language, shown in the language selector. */
    name: string;
    strings: Strings;
    rules?: Rule[];
}

/** The strings a plugin ships for one language: <plugin>/lang/<code>.ts */
export interface PluginStrings {
    strings: Strings;
    rules?: Rule[];
}
