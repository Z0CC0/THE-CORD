/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The names to look at, filtered on this PC: nothing here costs a check on Discord.
// Real words go rarest first, since the common ones are the ones already taken.

import { ENGLISH_WORDS, ITALIAN_WORDS } from "./words";

export type NameSource = "both" | "italian" | "english" | "invented";

export interface NameFilters {
    source: NameSource;
    lengths: number[];
    contains: string;
    startsWith: string;
    endsWith: string;
}

const INVENTED_COUNT = 400;
const CONSONANTS = "bcdfglmnprstvz";
const VOWELS = "aeiou";

const pick = (letters: string) => letters[Math.floor(Math.random() * letters.length)];

/** Every required letter must be there, and a letter asked twice must be there twice. */
function missingLetters(name: string, contains: string) {
    const rest = [...name];
    const missing: string[] = [];
    for (const letter of contains) {
        const at = rest.indexOf(letter);
        if (at === -1) missing.push(letter);
        else rest.splice(at, 1);
    }
    return missing;
}

function matches(name: string, { lengths, contains, startsWith, endsWith }: NameFilters) {
    return lengths.includes(name.length)
        && name.startsWith(startsWith)
        && name.endsWith(endsWith)
        && missingLetters(name, contains).length === 0;
}

/** Consonant and vowel in turn, so the invented names can be said out loud. */
function invent(length: number, filters: NameFilters) {
    const { startsWith, endsWith, contains } = filters;
    const free = length - startsWith.length - endsWith.length;
    if (free < 0) return null;

    const firstIsVowel = /[bcdfghjklmnpqrstvwxyz]$/.test(startsWith) || (!startsWith && Math.random() < 0.3);
    const middle = Array.from({ length: free }, (_, i) => pick((i % 2 === 0) === firstIsVowel ? VOWELS : CONSONANTS));

    // the required letters go in the free slots, wherever they are still missing
    const slots = middle.map((_, i) => i).sort(() => Math.random() - 0.5);
    for (const letter of missingLetters(startsWith + endsWith, contains)) {
        const slot = slots.pop();
        if (slot === undefined) return null;
        middle[slot] = letter;
    }

    return startsWith + middle.join("") + endsWith;
}

function inventedNames(filters: NameFilters) {
    const names = new Set<string>();
    for (let tries = 0; tries < INVENTED_COUNT * 20 && names.size < INVENTED_COUNT; tries++) {
        const length = filters.lengths[tries % filters.lengths.length];
        const name = invent(length, filters);
        if (name && matches(name, filters)) names.add(name);
    }
    return [...names];
}

function wordNames(filters: NameFilters) {
    const lists = filters.source === "both" ? [ITALIAN_WORDS, ENGLISH_WORDS]
        : filters.source === "italian" ? [ITALIAN_WORDS]
            : [ENGLISH_WORDS];

    const names = new Set<string>();
    for (const list of lists) {
        for (const word of list.split(" ").reverse()) {
            if (matches(word, filters)) names.add(word);
        }
    }
    return [...names];
}

export function findCandidates(filters: NameFilters) {
    if (!filters.lengths.length) return [];
    return filters.source === "invented" ? inventedNames(filters) : wordNames(filters);
}
