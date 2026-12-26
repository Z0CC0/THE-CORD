/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Lingua: shows THE CORD's interface in your language. One build, many
 * languages. The engine and the plugins keep their English source; this
 * plugin swaps the rendered text nodes using a dictionary, so engine updates
 * never conflict with the translations.
 *
 * Language packs: src/thecordplugins/lingua/dizionari/<code>.ts for the engine,
 * <plugin>/lang/<code>.ts for each plugin (exposed as plugin.translations).
 * The language follows Discord's unless chosen here.
 *
 * Scope: THE CORD settings pages, plugin modals, context menus, alerts,
 * notifications and toasts. Chat content is never touched.
 */

import { plugins } from "@api/PluginManager";
import { definePluginSettings } from "@api/Settings";
import definePlugin, { OptionType } from "@utils/types";
import { findStoreLazy } from "@webpack";

import { packByCode, packs } from "./dizionari";
import type { PluginStrings, Rule } from "./types";

const LocaleStore = findStoreLazy("LocaleStore");

/** Containers whose text may be translated. Chat and editors are not among them. */
const SCOPE = [
    "[class*=\"vc-\"]",
    "[class*=\"tc-\"]",
    "[class*=\"standardSidebarView\"]",
    "[class*=\"layerContainer\"]",
    "[class*=\"toast\"]",
    "[role=\"dialog\"]",
    "[role=\"menu\"]",
].join(",");

const NEVER = "textarea, input, [contenteditable=\"true\"], [class*=\"markup\"], [class*=\"messageContent\"], code, pre";

const settings = definePluginSettings({
    language: {
        type: OptionType.SELECT,
        description: "Language of THE CORD's interface",
        options: [
            { label: "Same as Discord", value: "auto", default: true },
            { label: "English", value: "en" },
            ...packs.map(p => ({ label: p.name, value: p.code })),
        ],
        onChange: () => restart(),
    },
});

let dictionary: Map<string, string> = new Map();
let rules: Rule[] = [];
let activeCode = "en";
const originals = new WeakMap<Text, string>();
/** What this plugin last wrote into a node, to tell its own change from one made by the page. */
const written = new WeakMap<Text, string>();
let observer: MutationObserver | null = null;
let running = false;

/** Discord's locale ("it", "es-ES", "pt-BR", "zh-CN"...) resolved to one of our packs, or "en". */
function detectCode(): string {
    const chosen = settings.store.language;
    if (chosen && chosen !== "auto") return chosen;

    let locale = "";
    try { locale = LocaleStore?.locale ?? ""; } catch { /* store not ready */ }
    if (!locale) locale = navigator.language ?? "";

    if (packByCode[locale]) return locale;
    const base = locale.split("-")[0];
    if (packByCode[base]) return base;
    const sameBase = packs.find(p => p.code.split("-")[0] === base);
    return sameBase?.code ?? "en";
}

function buildDictionary() {
    activeCode = detectCode();
    dictionary = new Map();
    rules = [];
    if (activeCode === "en") return;

    const pack = packByCode[activeCode];
    for (const [k, v] of Object.entries(pack.strings)) dictionary.set(k, v);
    rules.push(...(pack.rules ?? []));

    for (const p of Object.values(plugins)) {
        const mine = (p as any).translations?.[activeCode] as PluginStrings | undefined;
        if (!mine) continue;
        for (const [k, v] of Object.entries(mine.strings)) dictionary.set(k, v);
        rules.push(...(mine.rules ?? []));
    }
}

function inScope(node: Text): boolean {
    const el = node.parentElement;
    if (!el) return false;
    if (el.closest(NEVER)) return false;
    return !!el.closest(SCOPE);
}

/**
 * Runs for every text node added anywhere, chat included, so the cheap checks come first: a dictionary
 * lookup, then whether the node is in scope, and only then the regex rules (about a hundred of them).
 */
function handleText(node: Text) {
    const current = node.nodeValue ?? "";
    // the echo of our own write
    if (written.get(node) === current) return;

    const trimmed = current.trim();
    let translated: string | null = null;
    if (trimmed) {
        const direct = dictionary.get(trimmed);
        if (direct !== undefined) {
            if (inScope(node)) translated = current.replace(trimmed, direct);
        } else if (rules.length && inScope(node)) {
            for (const [re, rep] of rules) {
                if (re.test(trimmed)) {
                    translated = current.replace(trimmed, trimmed.replace(re, rep));
                    break;
                }
            }
        }
    }

    if (translated === null || translated === current) {
        // the page rewrote a translated node with a text of its own: the saved English is no longer its original
        originals.delete(node);
        written.delete(node);
        return;
    }
    originals.set(node, current);
    written.set(node, translated);
    node.nodeValue = translated;
}

function walk(root: Node) {
    if (root.nodeType === Node.TEXT_NODE) {
        handleText(root as Text);
        return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = walker.nextNode())) handleText(n as Text);
}

function onMutations(mutations: MutationRecord[]) {
    for (const m of mutations) {
        if (m.type === "characterData") {
            handleText(m.target as Text);
        } else {
            for (const added of m.addedNodes) walk(added);
        }
    }
}

function restoreAll() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = walker.nextNode())) {
        const original = originals.get(n as Text);
        if (original !== undefined) {
            written.delete(n as Text);
            originals.delete(n as Text);
            n.nodeValue = original;
        }
    }
}

function start() {
    running = true;
    // never two observers: the first would keep translating after stop()
    observer?.disconnect();
    observer = null;
    buildDictionary();
    if (!dictionary.size) return;
    observer = new MutationObserver(onMutations);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    walk(document.body);
}

function stop() {
    running = false;
    observer?.disconnect();
    observer = null;
    restoreAll();
}

/** A settings change reaches a plugin that is turned off too: only a running one restarts. */
function restart() {
    if (!running) return;
    stop();
    start();
}

export default definePlugin({
    name: "Lingua",
    description: "Shows THE CORD's interface in your language (follows Discord's language, or pick one). Turn it off for English",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Customisation"],
    enabledByDefault: true,
    settings,

    start,
    stop,

    /** Active language code ("en" when nothing is translated). */
    get language() {
        return activeCode;
    },

    /** For the console: Vencord.Plugins.plugins.Lingua.missing() lists English texts on screen that have no translation. */
    missing(): string[] {
        const out = new Set<string>();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let n: Node | null;
        while ((n = walker.nextNode())) {
            const t = n as Text;
            const text = (t.nodeValue ?? "").trim();
            if (text.length < 3 || !/[A-Za-z]{3}/.test(text)) continue;
            if (!inScope(t) || originals.has(t)) continue;
            if (dictionary.has(text)) continue;
            out.add(text);
        }
        return [...out];
    },
});
