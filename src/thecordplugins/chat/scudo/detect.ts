/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The scam shield's judgement: pure functions over strings, no Discord imports and no network, so the same
// code runs in a test script outside Discord. Every sign has a weight; a message is the sum of its strongest
// link or file, its text and how they go together. One weak sign alone stays under the note line.

import {
    ARCHIVES, BAIT_WORDS, Brand, BRANDS, CHEAP_ENDINGS, CONFUSABLES, DECOY_EXTENSIONS, FILE_BAIT, FILE_HOSTS,
    GLUE_WORDS, HARD_BAIT, HOSTING_SUFFIXES, KNOWN_SAFE, NOT_TYPOS, PROGRAMS, RARE_EXECUTABLES, SCRIPTS, SHORTENERS,
    STRICT_KEYS, TEXT_ENDINGS
} from "./data";

export type Level = "none" | "note" | "warning" | "danger";

export const NOTE = 30;
export const WARNING = 55;
export const DANGER = 85;

export function levelOf(score: number): Level {
    return score >= DANGER ? "danger" : score >= WARNING ? "warning" : score >= NOTE ? "note" : "none";
}

export interface Reason {
    code: string;
    /** English, as shown; the Lingua plugin translates it on screen. */
    text: string;
    weight: number;
}

export type HostKind = "official" | "safe" | "trusted" | "local" | "short" | "unknown";

export interface FileResult {
    name: string;
    kind: "rare" | "program" | "script" | "archive" | "other";
    score: number;
    reasons: Reason[];
}

export interface LinkResult {
    url: string;
    /** ASCII host (punycode kept as is: the look-alike letters are the point). */
    host: string;
    /** What "trust this domain" stores: the registrable domain, or the IP. */
    domain: string;
    kind: HostKind;
    /** A place anyone can upload files to. */
    upload: boolean;
    score: number;
    reasons: Reason[];
    /** The file the link points at, when it is one worth a word. */
    file?: FileResult;
}

export interface MessageInput {
    content: string;
    /** Attachment file names. */
    files?: string[];
    /** Links that are not in the content (embeds written by bots and webhooks). */
    extraUrls?: string[];
    /** @everyone, @here or a long row of mentions. */
    massPing?: boolean;
    /** Bots and webhooks: their links and files are read, their wording is not (giveaway bots talk like scams). */
    fromBot?: boolean;
    hasImage?: boolean;
    /** The user's allowlist: domains, lower case. */
    trusted?: readonly string[];
    /** False when the files option is off. */
    checkFiles?: boolean;
}

export interface Verdict {
    level: Level;
    score: number;
    /** Strongest first. */
    reasons: Reason[];
    links: LinkResult[];
    files: FileResult[];
    /** Links that should ask for confirmation again when opened. */
    flaggedLinks: string[];
    /** File names that should ask for confirmation again when downloaded. */
    flaggedFiles: string[];
    /** Domains the "trust this domain" button offers. */
    trustable: string[];
}

// ---- small tools

/** Edit distance where swapping two neighbours counts as one. Stops caring past `max`. */
function distance(a: string, b: string, max: number): number {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const rows: number[][] = [];
    for (let i = 0; i <= a.length; i++) {
        rows.push([i]);
        for (let j = 1; j <= b.length; j++) {
            if (i === 0) { rows[0].push(j); continue; }
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            let v = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
                v = Math.min(v, rows[i - 2][j - 2] + 1);
            rows[i].push(v);
        }
    }
    return rows[a.length][b.length];
}

/** RFC 3492: the part after "xn--" back to the letters it stands for. */
function punycodeDecode(input: string): string {
    const out: number[] = [];
    let basic = input.lastIndexOf("-");
    if (basic < 0) basic = 0;
    for (let j = 0; j < basic; j++) out.push(input.charCodeAt(j));

    let n = 128, i = 0, bias = 72;
    for (let index = basic > 0 ? basic + 1 : 0; index < input.length;) {
        const oldi = i;
        for (let w = 1, k = 36; ; k += 36) {
            if (index >= input.length) throw new Error("bad punycode");
            const c = input.charCodeAt(index++);
            const digit = c >= 48 && c <= 57 ? c - 22 : c >= 97 && c <= 122 ? c - 97 : c >= 65 && c <= 90 ? c - 65 : 36;
            if (digit >= 36) throw new Error("bad punycode");
            i += digit * w;
            const t = k <= bias ? 1 : k >= bias + 26 ? 26 : k - bias;
            if (digit < t) break;
            w *= 36 - t;
        }
        const size = out.length + 1;
        let delta = oldi === 0 ? Math.floor((i - oldi) / 700) : (i - oldi) >> 1;
        delta += Math.floor(delta / size);
        let k = 0;
        for (; delta > 455; k += 36) delta = Math.floor(delta / 35);
        bias = k + Math.floor(36 * delta / (delta + 38));
        n += Math.floor(i / size);
        i %= size;
        out.splice(i++, 0, n);
    }
    return String.fromCodePoint(...out);
}

function unicodeLabel(label: string): string {
    if (!label.startsWith("xn--")) return label;
    try { return punycodeDecode(label.slice(4)).toLowerCase(); } catch { return label; }
}

/** Look-alike letters and accents folded to plain Latin. */
function fold(text: string): string {
    let out = "";
    for (const ch of text) out += CONFUSABLES[ch] ?? ch;
    return out.normalize("NFKD").replace(/[\u0300-\u036F]/g, "");
}

function alphabets(text: string) {
    let latin = false, other = false;
    for (const ch of text) {
        const c = ch.codePointAt(0)!;
        if ((c >= 97 && c <= 122) || (c >= 0xc0 && c <= 0x24f)) latin = true;
        else if ((c >= 0x370 && c <= 0x3ff) || (c >= 0x400 && c <= 0x52f)) other = true;
    }
    return { latin, other };
}

// ---- hosts

const SECOND_LEVEL = new Set(["com", "co", "net", "org", "gov", "edu", "ac", "or", "ne", "go", "gob", "mil", "nom"]);

interface HostParts {
    host: string;
    /** The label a person or a company chose: "discord" in cdn.discord.com, "mysite" in mysite.github.io. */
    name: string;
    suffix: string;
    /** name + suffix. */
    domain: string;
    /** Labels left of the name. */
    sub: string[];
    /** The suffix is a hosting service, not a registry. */
    hosted: boolean;
}

function splitHost(host: string): HostParts {
    for (const suffix of HOSTING_SUFFIXES) {
        if (host.endsWith("." + suffix)) {
            const rest = host.slice(0, -suffix.length - 1).split(".");
            const name = rest.pop()!;
            return { host, name, suffix, domain: `${name}.${suffix}`, sub: rest, hosted: true };
        }
    }
    const labels = host.split(".");
    const tld = labels.pop()!;
    let suffix = tld;
    if (labels.length >= 2 && tld.length === 2 && SECOND_LEVEL.has(labels[labels.length - 1]))
        suffix = `${labels.pop()}.${tld}`;
    const name = labels.pop() ?? "";
    return { host, name, suffix, domain: name ? `${name}.${suffix}` : suffix, sub: labels, hosted: false };
}

const officialOf = new Map<string, Brand>();
const keyOf = new Map<string, { brand: Brand; exactOnly: boolean; }>();
for (const brand of BRANDS) {
    for (const d of brand.official) officialOf.set(d, brand);
    for (const k of brand.keys) keyOf.set(k, { brand, exactOnly: false });
    for (const k of brand.exactOnly ?? []) keyOf.set(k, { brand, exactOnly: true });
}

/** Official domains long enough to be recognised inside a longer host or a path ("discord.com.evil.ru"). */
const embeddable = [...officialOf.keys()].filter(d => d.split(".")[0].length >= 5);

const dictionary = new Set<string>([...Object.keys(BAIT_WORDS), ...GLUE_WORDS, ...keyOf.keys()]);

function officialBrand(parts: HostParts): Brand | undefined {
    if (parts.hosted) return undefined;
    const direct = officialOf.get(parts.domain);
    if (direct) return direct;
    const key = keyOf.get(parts.name);
    if (key?.brand.anyCountry && /^(?:com?\.)?[a-z]{2}$/.test(parts.suffix)) return key.brand;
    return undefined;
}

/** True when the host, or any parent of it, is in the set. */
function listed(host: string, set: { has(v: string): boolean; }): boolean {
    let rest = host;
    for (; ;) {
        if (set.has(rest)) return true;
        const dot = rest.indexOf(".");
        if (dot < 0) return false;
        rest = rest.slice(dot + 1);
    }
}

function isLocal(host: string, ipv4: number[] | null): boolean {
    if (ipv4) {
        const [a, b] = ipv4;
        return a === 10 || a === 127 || a === 0 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31)
            || (a === 169 && b === 254) || (a === 100 && b >= 64 && b <= 127);
    }
    if (host.startsWith("[")) return /^\[(::1|f[cd][0-9a-f]{2}:|fe[89ab][0-9a-f]:)/.test(host) || host === "[::]";
    return !host.includes(".") || /\.(local|lan|localhost|internal|test|home|home\.arpa|localdomain|intranet|corp)$/.test(host);
}

function parseIpv4(host: string): number[] | null {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
    return m ? m.slice(1).map(Number) : null;
}

// ---- reading a domain label as words

interface Segmented {
    words: string[];
    /** The one stretch that is not a known word; "" when the whole token is. */
    residual: string;
}

/** "dlscordnitro" -> nitro + residual "dlscord": known words peeled from both ends around one unknown stretch. */
function segment(token: string): Segmented {
    const n = token.length;
    const pre: (string[] | undefined)[] = [[]];
    for (let i = 1; i <= n; i++) {
        for (let len = Math.min(i, 16); len >= 2; len--) {
            const before = pre[i - len];
            if (before && dictionary.has(token.slice(i - len, i))) { pre[i] = [...before, token.slice(i - len, i)]; break; }
        }
    }
    if (pre[n]) return { words: pre[n]!, residual: "" };

    const suf: (string[] | undefined)[] = [];
    suf[n] = [];
    for (let j = n - 1; j >= 0; j--) {
        for (let len = Math.min(n - j, 16); len >= 2; len--) {
            const after = suf[j + len];
            if (after && dictionary.has(token.slice(j, j + len))) { suf[j] = [token.slice(j, j + len), ...after]; break; }
        }
    }

    let best: Segmented = { words: [], residual: token };
    for (let i = 0; i <= n; i++) {
        if (!pre[i]) continue;
        for (let j = i; j <= n; j++) {
            if (!suf[j]) continue;
            if (j - i < best.residual.length) best = { words: [...pre[i]!, ...suf[j]!], residual: token.slice(i, j) };
            break;
        }
    }
    return best;
}

/** The brand a string is one slip away from, if any. Real words that happen to be close are left alone. */
function nearBrand(word: string): Brand | undefined {
    if (word.length < 5 || NOT_TYPOS.has(word) || dictionary.has(word)) return undefined;
    for (const [key, { brand, exactOnly }] of keyOf) {
        if (exactOnly || key.length < 6) continue;
        const max = key.length >= 11 ? 2 : 1;
        // the first letter is what people check, so typosquats keep it; this also drops "finance" for "binance"
        if (word[0] !== key[0] || word.includes(key)) continue;
        if (distance(word, key, max) <= max) return brand;
    }
    return undefined;
}

const LEET: Record<string, string> = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", 8: "b" };
/** Letter pairs that read as one letter at a glance. */
const PAIRS: [string, string][] = [["rn", "m"], ["vv", "w"], ["cl", "d"]];

interface Hit { brand: Brand; key: string; kind: "exact" | "typo"; }

interface LabelReading {
    hits: Hit[];
    bait: string[];
    /** Written with look-alike letters or with two alphabets. */
    glyphs: boolean;
    mixed: boolean;
}

/** `written` is the token as it stands in the domain: a name found only after undoing a disguise is an imitation. */
function readToken(token: string, written: string, into: LabelReading) {
    const seg = segment(token);
    for (const w of seg.words) {
        if (w in BAIT_WORDS && !into.bait.includes(w)) into.bait.push(w);
        const key = keyOf.get(w);
        // "steam", "apple": only when the whole token is known words (steam-gift yes, pineapple no)
        if (key && (!key.exactOnly || seg.residual === ""))
            into.hits.push({ brand: key.brand, key: w, kind: written.includes(w) ? "exact" : "typo" });
    }
    if (seg.residual) {
        for (const [key, { brand, exactOnly }] of keyOf) {
            if (!exactOnly && key.length >= 6 && seg.residual.includes(key))
                into.hits.push({ brand, key, kind: written.includes(key) ? "exact" : "typo" });
        }
        // the whole token too: "pay" and "community" are words, "paypa1" and "steamcommunnity" are not
        const near = nearBrand(seg.residual) ?? (seg.residual !== token ? nearBrand(token) : undefined);
        if (near) into.hits.push({ brand: near, key: near.keys[0], kind: "typo" });
    }
}

function readLabel(label: string): LabelReading {
    const reading: LabelReading = { hits: [], bait: [], glyphs: false, mixed: false };
    let text = unicodeLabel(label);
    if (/[^\x00-\x7f]/.test(text)) {
        const { latin, other } = alphabets(text);
        reading.mixed = latin && other;
        text = fold(text);
        if (/[^\x00-\x7f]/.test(text)) return reading; // a real word in another alphabet: nothing to compare
        reading.glyphs = true;
    }

    const tokens = text.split("-").filter(Boolean);
    for (const raw of tokens) {
        const trimmed = raw.replace(/^\d+|\d+$/g, "");
        if (trimmed.length < 2) continue;
        const plain = trimmed.replace(/\d/g, d => LEET[d] ?? "");
        const before = reading.hits.length;
        readToken(plain, raw, reading);
        if (reading.hits.length > before) continue;
        // "paypa1": the digit at the end is a letter in disguise, not a number
        const whole = raw.replace(/\d/g, d => LEET[d] ?? "");
        if (whole !== plain) readToken(whole, raw, reading);
        if (reading.hits.length > before) continue;
        for (const [pair, single] of PAIRS) {
            if (plain.includes(pair)) readToken(plain.replaceAll(pair, single), raw, reading);
        }
    }
    // "dis-cord": the hyphen is the disguise
    if (tokens.length > 1) {
        const key = keyOf.get(tokens.join(""));
        if (key && !key.exactOnly) reading.hits.push({ brand: key.brand, key: tokens.join(""), kind: "typo" });
    }
    return reading;
}

// ---- files

const BIDI = /[\u202A-\u202E\u2066-\u2069\u200E\u200F\u061C]/;
const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF\u00AD\u180E]/;
const PADDING = /[\s_\u00A0\u2800\u3164]{8,}\.[a-z0-9]{1,12}$/i;

export function analyzeFileName(raw: string): FileResult {
    const reasons: Reason[] = [];
    const bidi = BIDI.test(raw);
    const invisible = INVISIBLE.test(raw);
    const clean = raw.replace(new RegExp(BIDI.source, "g"), "").replace(new RegExp(INVISIBLE.source, "g"), "")
        .replace(/[.\s]+$/, "").toLowerCase();
    const parts = clean.split(".");
    const ext = parts.length > 1 ? parts[parts.length - 1].trim() : "";

    const kind: FileResult["kind"] = RARE_EXECUTABLES.has(ext) ? "rare" : PROGRAMS.has(ext) ? "program"
        : SCRIPTS.has(ext) ? "script" : ARCHIVES.has(ext) ? "archive" : "other";
    const runs = kind === "rare" || kind === "program" || kind === "script";

    if (bidi)
        reasons.push({ code: "file-hidden", text: "This file name is written to hide its real type", weight: 90 });
    else if (runs && PADDING.test(clean))
        reasons.push({ code: "file-hidden", text: "This file name is written to hide its real type", weight: 85 });
    else if (invisible)
        reasons.push({ code: "file-hidden", text: "This file name is written to hide its real type", weight: runs ? 85 : 40 });

    const decoy = parts.length >= 3 && DECOY_EXTENSIONS.has(parts[parts.length - 2].trim());
    if (decoy && runs) {
        reasons.push({
            code: "file-double",
            text: "This file pretends to be a picture or a document, but it is a program",
            weight: kind === "script" ? 60 : 90
        });
    }

    if (kind === "rare")
        reasons.push({ code: "file-rare", text: "This file type runs when opened and is rarely sent for a good reason", weight: 55 });
    else if (kind === "program")
        reasons.push({ code: "file-program", text: "This file is a program: open it only if you trust who sent it", weight: 30 });

    let score = reasons.reduce((max, r) => Math.max(max, r.weight), kind === "script" ? 10 : 0);
    if (runs && FILE_BAIT.test(clean)) {
        reasons.push({ code: "file-bait", text: "This file is named like a scam tool", weight: 25 });
        score += 25;
    }
    reasons.sort((a, b) => b.weight - a.weight);
    return { name: raw, kind, score: Math.min(100, score), reasons };
}

/** The file name a link ends with, decoded; "" when the path does not end in one. */
export function fileNameOfUrl(url: string): string {
    let path: string;
    try { path = new URL(url).pathname; } catch { return ""; }
    const last = path.split("/").filter(Boolean).pop() ?? "";
    let name = last;
    try { name = decodeURIComponent(last); } catch { /* keep the raw one */ }
    return name.includes(".") ? name : "";
}

// ---- links

function isTrusted(host: string, trusted: readonly string[] | undefined): boolean {
    if (!trusted?.length) return false;
    return trusted.some(t => host === t || host.endsWith("." + t));
}

/** The first thing in a masked link's text that reads as a domain. */
function domainInText(text: string): { host: string; urlLike: boolean; } | null {
    const m = /(https?:\/\/)?((?:[a-z0-9-]+\.)+([a-z]{2,10}))(\/)?/i.exec(fold(text).toLowerCase());
    if (!m || !TEXT_ENDINGS.has(m[3])) return null;
    return { host: m[2].replace(/^www\./, ""), urlLike: !!m[1] || !!m[4] || m[2].startsWith("www.") };
}

const DISCORD_FILES = /^(cdn\.discordapp\.com|media\.discordapp\.net)$/;

/**
 * One link. `shown` is the visible text when the link is masked ([text](url)).
 * Null for anything that is not http or https, or does not parse.
 */
export function analyzeUrl(raw: string, trusted?: readonly string[], shown?: string): LinkResult | null {
    let url: URL;
    try { url = new URL(raw.trim()); } catch { return null; }
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    const host = url.hostname.toLowerCase().replace(/\.$/, "").replace(/^www\./, "");
    if (!host) return null;

    const reasons: Reason[] = [];
    const add = (code: string, weight: number, text: string) => { reasons.push({ code, text, weight }); };

    const ipv4 = parseIpv4(host);
    const ip = !!ipv4 || host.startsWith("[");
    const parts = ip ? null : splitHost(host);
    const domain = parts ? parts.domain : host;
    const brand = parts ? officialBrand(parts) : undefined;

    let kind: HostKind;
    if (isTrusted(host, trusted)) kind = "trusted";
    else if (isLocal(host, ipv4)) kind = "local";
    else if (brand) kind = "official";
    else if (listed(host, KNOWN_SAFE) || listed(host, FILE_HOSTS)) kind = "safe";
    else if (listed(host, SHORTENERS)) kind = "short";
    else kind = "unknown";

    const result: LinkResult = { url: raw, host, domain, kind, upload: listed(host, FILE_HOSTS), score: 0, reasons };
    if (kind === "trusted" || kind === "local") return result;

    // the file at the end of the link
    const fileName = fileNameOfUrl(raw);
    if (fileName) {
        const file = analyzeFileName(fileName);
        const discordFile = DISCORD_FILES.test(host) && /attachments\//.test(url.pathname);
        if (discordFile && file.score >= NOTE) {
            result.file = file;
            reasons.push(...file.reasons);
        } else if (file.score >= WARNING) {
            result.file = file;
            reasons.push(...file.reasons);
        } else if (kind === "unknown" && file.score >= NOTE) {
            result.file = file;
            add("download", file.score + 5, "This link downloads a program");
        }
    }

    // [steamcommunity.com/gift](https://somewhere-else): the text is a promise the target does not keep
    if (shown) {
        const seen = domainInText(shown);
        if (seen && seen.host !== host && !seen.host.endsWith("." + domain) && !host.endsWith("." + seen.host)) {
            const seenParts = splitHost(seen.host);
            const seenBrand = officialBrand(seenParts);
            if (seenParts.domain !== domain && !(seenBrand && seenBrand === brand)) {
                const weight = kind === "official" || kind === "safe" ? 40 : seenBrand ? 90 : seen.urlLike ? 60 : 40;
                add("masked", weight, `The link text shows ${seenParts.domain} but it opens ${domain}`);
            }
        }
    }

    if (kind === "official" || kind === "safe") return finish(result);

    // https://discord.com@evil.tld: everything before the @ is decoration
    if (url.username) {
        let user = url.username;
        try { user = decodeURIComponent(user); } catch { /* keep */ }
        const looksLikeHost = /[a-z0-9-]\.[a-z]{2,}/i.test(user) || [...keyOf.keys()].some(k => k.length >= 5 && user.toLowerCase().includes(k));
        add("userinfo", looksLikeHost ? 90 : 20, `The real address is the part after the @: ${domain}`);
    }

    if (ip) {
        const rawHost = /^[a-z]+:\/\/(?:[^@/?#]*@)?([^/?#:]+)/i.exec(raw.trim())?.[1]?.toLowerCase() ?? host;
        if (ipv4 && rawHost !== host) add("ip", 70, "This link hides an IP address behind a number");
        else add("ip", 35, "This link goes to a bare IP address instead of a site name");
        return finish(result);
    }

    if (kind === "short") return finish(result);

    // ---- the name itself
    const p = parts!;
    const nameReading = readLabel(p.name);
    const subReadings = p.sub.map(readLabel);
    const bait = new Set<string>([...nameReading.bait, ...subReadings.flatMap(r => r.bait)]);
    const baitWeight = [...bait].reduce((sum, w) => sum + BAIT_WORDS[w], 0);
    let nameScore = 0;

    const embedded = embeddable.find(d =>
        host.startsWith(d + ".") || host.startsWith(d + "-") || host.includes(`.${d}.`) || host.includes(`.${d}-`));
    if (embedded) {
        nameScore = 85;
        add("embed", 85, `This address starts like ${embedded} but belongs to ${domain}`);
    }

    const glyphHit = [nameReading, ...subReadings].find(r => r.glyphs && r.hits.length);
    if (glyphHit) {
        nameScore = Math.max(nameScore, 90);
        add("glyph", 90, `This domain imitates ${glyphHit.hits[0].brand.display} with look-alike letters`);
    } else if ([nameReading, ...subReadings].some(r => r.mixed)) {
        nameScore = Math.max(nameScore, 55);
        add("mixed", 55, "This domain mixes alphabets to look like another one");
    }

    if (!glyphHit) {
        const typo = nameReading.hits.find(h => h.kind === "typo");
        const subTypo = subReadings.flatMap(r => r.hits).find(h => h.kind === "typo");
        if (typo) {
            nameScore = Math.max(nameScore, 75);
            add("imitates", 75, `This domain imitates ${typo.brand.display}`);
        } else if (subTypo) {
            nameScore = Math.max(nameScore, 60);
            add("imitates", 60, `This domain imitates ${subTypo.brand.display}`);
        }

        const exact = nameReading.hits.find(h => h.kind === "exact");
        const subExact = subReadings.flatMap(r => r.hits).find(h => h.kind === "exact");
        if (!typo && !subTypo && !embedded && (exact || subExact)) {
            const hit = (exact ?? subExact)!;
            let weight: number;
            if (exact) {
                const whole = p.name === exact.key;
                const nearEnding = whole && exact.brand.official.some(o => {
                    const [n, ...rest] = o.split(".");
                    const ending = rest.join(".");
                    return n === p.name && ending.length >= 3 && distance(ending, p.suffix, 1) <= 1;
                });
                if (nearEnding) weight = 75;
                else if (whole) weight = exact.key.length >= 9 ? 70 : 40;
                else if (STRICT_KEYS.has(exact.key)) weight = 60;
                else weight = baitWeight > 0 ? 65 : 15;
            } else {
                weight = STRICT_KEYS.has(hit.key) || hit.key.length >= 9 ? 55 : baitWeight > 0 ? 50 : 10;
            }
            nameScore = Math.max(nameScore, weight);
            add("brandname", weight, `This domain uses the name of ${hit.brand.display} but is not the real one`);
        }
    }

    if (nameScore > 0) {
        nameScore += Math.min(baitWeight, 15);
    } else if (bait.size) {
        const hard = [...bait].some(w => HARD_BAIT.has(w));
        const weight = hard && bait.size >= 2 ? 60 : hard ? 20 : Math.min(baitWeight, 25);
        nameScore = weight;
        add("bait", weight, "This domain is made of bait words");
    }

    // ---- the path
    let pathScore = 0;
    let path = url.pathname.toLowerCase();
    try { path = decodeURIComponent(path); } catch { /* keep */ }
    const inPath = embeddable.find(d => path.includes(d));
    if (inPath) {
        pathScore = 35;
        add("path", 35, `This link shows ${inPath} in its path but belongs to ${domain}`);
    } else {
        const words = new Set(path.split(/[^a-z0-9]+/).filter(Boolean));
        const lure = ["gift", "gifts", "free", "claim", "giveaway", "login", "verify", "airdrop", "nitro"].some(w => words.has(w));
        const named = [...words].some(w => { const k = keyOf.get(w); return !!k && !k.exactOnly; }) || words.has("nitro") || words.has("steam");
        if (lure && named && [...words].filter(w => w === "nitro" || w in BAIT_WORDS || keyOf.has(w)).length >= 2) pathScore = 20;
    }

    const downloadScore = reasons.find(r => r.code === "download")?.weight ?? 0;
    let score = Math.max(nameScore, downloadScore) + (nameScore >= 15 || downloadScore ? Math.min(pathScore, 20) : pathScore);
    if (score >= 15 && CHEAP_ENDINGS.has(p.suffix.split(".").pop()!)) score += 10;
    result.score = score;
    return finish(result);
}

function finish(result: LinkResult): LinkResult {
    result.reasons.sort((a, b) => b.weight - a.weight);
    const top = result.reasons[0]?.weight ?? 0;
    result.score = Math.min(100, Math.max(result.score, top));
    return result;
}

// ---- wording

interface TextReading {
    score: number;
    reasons: Reason[];
    scripts: Set<string>;
    /** Strong enough to warn without a link or a file (the "reported you" script opens with words only). */
    standsAlone: boolean;
    /** The message talks about a scam instead of running one: its wording does not team up with its links. */
    aware: boolean;
}

const any = (text: string, patterns: RegExp[]) => patterns.some(p => p.test(text));
const count = (text: string, patterns: RegExp[]) => patterns.filter(p => p.test(text)).length;

const NITRO = [
    /\b(free|gratis|gratuit[oaie]?|regal\w*|omaggio)\b.{0,30}\bnitro\b/,
    /\bnitro\b.{0,30}\b(free|gratis|gratuit[oaie]?|giveaway|regal\w*|gift(ed|ing)?|omaggio)\b/,
    /\b(giving|gives?|gave|gived|distribut\w+)\b.{0,30}\bnitro\b/,
    /\bnitro\b.{0,20}\b(for|per|x)\s?\d+\s?(months?|mesi|mese|years?|ann[oi])\b/,
    /\b\d+\s?(months?|mesi|mese)\s(of|di)\s(discord\s)?nitro\b/,
    /\b(claim|riscatt\w*|redeem|ottieni|prendi(ti|lo)?|get your|grab)\b.{0,25}\bnitro\b/
];
const SLIP = "(accidentally|accidently|by mistake|mistakenly|by accident|per sbaglio|per errore|accidentalmente|erroneamente)";
const REPORT = [
    new RegExp(`\\b${SLIP}\\b.{0,50}\\b(report\\w*|segnal\\w*)\\b`),
    new RegExp(`\\b(report\\w*|segnal\\w*)\\b.{0,50}\\b${SLIP}\\b`)
];
const REPORT_ACCOUNT = /\b(account|profil[eo]|steam|discord)\b/;
const REPORT_STAKES = /\b(ban\w*|suspen\w*|sospes\w*|sospen\w*|deactivat\w*|disattiv\w*|disabled?|delet\w*|elimin\w*|bloccat\w*|admin\w*|support\w*|supporto|assistenza|moderator\w*|appeal|ricorso|illegal\w*|fraud\w*|frode|truffa|purchas\w*|acquist\w*|staff)\b/;
const GAME = [
    /\b(try|test|play|check out|playtest|prov\w+|test\w+|gioc\w+)\b.{0,30}\b(my|our|il mio|al mio|mio|nostro)\b.{0,20}\b(game|gioco|videogioco|videogame)\b/,
    /\b(i|we|i've|ive|i have|ho|abbiamo|sto|stiamo)\b.{0,12}\b(made|created|developed|making|developing|built|building|fatto|creato|sviluppato|sviluppando|creando|facendo)\b.{0,20}\b(game|gioco|videogioco|videogame)\b/,
    /\b(beta|alpha)\s?test\w*\b.{0,40}\b(game|gioco)\b/,
    /\b(game|gioco)\b.{0,40}\b(beta|alpha)\s?test\w*\b/,
    /\b(need|looking for|cerco|cerchiamo|servono)\b.{0,20}\b(testers?|beta testers?|playtesters?)\b/
];
const GIFT_CARD = [
    /\b(gift ?cards?|cart[ae] regalo|buon[oi] (amazon|regalo|steam)|steam (wallet )?(cards?|codes?|gift)|codic[ei] (steam|regalo))\b/,
    /(\$|€)\s?\d+\s?(steam|amazon|gift)\b/,
    /\b\d+\s?(\$|€|euro|eur|usd)\s?(steam|amazon|gift)\b/
];
const GIFT_CARD_LURE = /\b(free|gratis|win|won|winner|vinci|vinto|vincita|claim|riscatt\w*|giveaway|regal\w*|omaggio|selected|selezionat\w*|congratulat\w*|congratulazioni|complimenti)\b/;
const COIN = "(btc|bitcoin|eth|ethereum|usdt|crypto|cripto|tokens?|nfts?|solana|bnb|doge\\w*)";
const CRYPTO = [
    new RegExp(`\\b(airdrop|giveaway|give away|giving away|regal\\w+)\\b.{0,50}\\b${COIN}\\b`),
    new RegExp(`\\b${COIN}\\b.{0,50}\\b(airdrop|giveaway|give away|giving away|regal\\w+)\\b`),
    /\b(connect|collega\w*|verify|verifica\w*|validate|sync\w*)\b.{0,15}\b(your |il tuo |tuo )?wallet\b/,
    /\b(seed|recovery|secret) phrase\b|\bfrase (seed|di recupero|segreta)\b|\bprivate key\b|\bchiave privata\b/,
    /\b(double|raddoppi\w*|2x)\b.{0,30}\b(btc|bitcoin|eth|crypto|investment|investimento|money|soldi)\b/,
    /\bpromo ?code\b.{0,80}(\b(withdraw\w*|bonus|usdt|btc|casino)\b|\$\s?\d{3,})/,
    /\b(withdraw\w*|bonus|casino)\b.{0,80}\bpromo ?code\b/,
    /\b(elon|musk|mrbeast|mr beast)\b.{0,60}\b(giveaway|giving|crypto|btc|bitcoin|casino|promo)\b/,
    /\b(guadagn\w+|earn\w*|profit\w*)\b.{0,40}(\d{3,}\s?(\$|€|usd|euro)|(\$|€)\s?\d{3,}).{0,40}\b(giorn\w+|day|daily|week|settiman\w+|ore|hours)\b/
];
const QR = [
    /\b(scan\w*|scansion\w*|inquadr\w*)\b.{0,40}\b(qr|codice qr|qr ?code)\b/,
    /\b(qr|qr ?code|codice qr)\b.{0,40}\b(scan\w*|scansion\w*|inquadr\w*)\b/
];
const QR_GOAL = /\b(log ?in|accedi|accesso|verif\w+|nitro|gift|regalo|claim|riscatt\w*|reward|premio|prove|dimostra\w*|human|umano|robot)\b/;
const ACCOUNT = [
    /\b(verify|confirm|verifica\w*|conferma\w*)\b.{0,20}\b(your|il tuo|tuo|la tua)\b.{0,10}\b(account|identity|identita|email|profilo)\b/,
    /\b(account|profilo)\b.{0,40}\b(will be|sara|verra|has been|e stato|is being)\b.{0,20}\b(suspend\w*|terminat\w*|disabled?|deactivat\w*|delet\w*|bann\w*|sospes\w*|disattivat\w*|eliminat\w*|bloccat\w*|chius\w*|locked|restricted|limitat\w*)\b/,
    /\b(within|entro)\b.{0,6}\b\d+\s?(hours?|ore|h|minutes?|minuti)\b/,
    /\bdiscord\s(staff|team|support|moderation|moderators?|trust ?(and|&) ?safety|security|hypesquad)\b|\b(staff|team|supporto|assistenza) (di )?discord\b/,
    /\b(unusual|suspicious|sospett\w+|anomal\w+)\b.{0,15}\b(activity|attivita|login|accesso)\b/
];
const SKINS = [
    /\b(giving away|give away|regal\w+|leaving|quitting|quit|smetto|lascio|abbandon\w+)\b.{0,50}\b(skins?|inventory|inventario|knife|knives|coltell\w+|csgo|cs2|cs:go)\b/,
    /\b(trade offer|offerta di scambio|trade link)\b.{0,50}\b(skins?|knife|csgo|cs2|inventory|inventario)\b/,
    /\b(skins?|knife|csgo|cs2|inventory|inventario)\b.{0,50}\b(trade offer|offerta di scambio|trade link)\b/,
    /\bvot\w+\b.{0,12}\b(for|per)\s(my|our|la mia|il mio|la nostra|il nostro)\s(team|squadra|clan)\b/
];
const ADULT = [/\bnudes?\b/, /\bonlyfans\b/, /\bleaks?\b/, /\b18\+/, /\bporn\w*\b/, /\bsex(cam)?\b/, /\bnsfw\b/];
const IS_THIS_YOU = /\b(is (this|that) you|sei tu (in|nel|su)\b.{0,15}(video|foto)|look what i found|guarda (cosa|che cosa|che) ho trovato|i found your (pics?|photos?|video))/;
/** People warning each other about a scam quote it word for word; scammers never call it one. */
const AWARE = /\b(scam\w*|truff\w+|phishing|fake|fals[oaie]|beware|watch out|careful|attenzione|attenti|occhio|non clicc\w+|don'?t click|do not click|hacked|hackerat\w+|compromised|compromess\w+|virus|malware)\b/;
const RUSH = /\b(who is first|who's first|chi arriva primo|first come first serve\w*|primo che arriva|take it before|prendetelo prima|hurry|sbrigat\w+|affrettat\w+|limited time|tempo limitato|only today|solo oggi)\b/;

/** Text ready for the patterns: look-alike letters folded, markdown and invisible characters dropped. */
function plainText(text: string): string {
    return fold(text).toLowerCase()
        .replace(/[\u200B-\u200F\u2060\uFEFF\u00AD]/g, "")
        .replace(/[*_~`|>]+/g, " ")
        .replace(/[\u2019\u2018`]/g, "'")
        .replace(/\s+/g, " ")
        .trim();
}

function readText(raw: string, hasImage: boolean): TextReading {
    const text = plainText(raw);
    const found: Reason[] = [];
    const scripts = new Set<string>();
    let standsAlone = false;
    const say = (code: string, weight: number, label: string) => { scripts.add(code); found.push({ code, text: label, weight }); };

    if (any(text, NITRO)) say("nitro", 25, "Reads like the free Nitro scam");

    if (any(text, REPORT)) {
        const weight = 35 + (REPORT_ACCOUNT.test(text) ? 10 : 0) + (REPORT_STAKES.test(text) ? 15 : 0);
        if (weight >= 60) standsAlone = true;
        say("report", weight, "Reads like the \"I accidentally reported you\" scam");
    }

    if (any(text, GAME)) say("game", 25, "Reads like the \"try my game\" scam");

    if (any(text, GIFT_CARD) && GIFT_CARD_LURE.test(text)) say("giftcard", 25, "Reads like a gift card scam");

    const crypto = count(text, CRYPTO);
    if (crypto) say("crypto", crypto > 1 ? 35 : 25, "Reads like a crypto giveaway scam");

    if (any(text, QR)) {
        // a QR code alone is how people share wifi and bills: it counts when it is the way to log in or to a prize
        const goal = QR_GOAL.test(text);
        const weight = 20 + (goal ? 20 : 0) + (goal && hasImage ? 15 : 0);
        if (weight >= 55) standsAlone = true;
        say("qr", weight, "Reads like the QR code login scam");
    }

    const account = count(text, ACCOUNT);
    if (account >= 3) standsAlone = true;
    if (account) say("account", account >= 3 ? 55 : account * 15, "Reads like a fake account warning");

    if (any(text, SKINS)) say("skins", 25, "Reads like a skin giveaway scam");

    if (count(text, ADULT) >= 2 || (count(text, ADULT) === 1 && /\b(free|gratis)\b/.test(text))) say("adult", 20, "Reads like adult spam");

    if (IS_THIS_YOU.test(text)) say("isthisyou", 20, "Reads like the \"is this you?\" bait");

    found.sort((a, b) => b.weight - a.weight);
    let score = 0;
    if (found.length) {
        score = found[0].weight + Math.min(20, (found.length - 1) * 10);
        if (RUSH.test(text)) score += 10;
    }
    if (score && AWARE.test(text)) return { score: Math.round(score / 2), reasons: found, scripts, standsAlone: false, aware: true };
    return { score, reasons: found, scripts, standsAlone, aware: false };
}

// ---- messages

const MASKED = /\[([^\]\n]{1,300})\]\(\s*<?(https?:\/\/[^\s>)]+)>?(?:\s+["'][^"'\n]*["'])?\s*\)/gi;
const BARE = /https?:\/\/[^\s<>]+/gi;
const MAX_LINKS = 20;

interface FoundLink { url: string; shown?: string; }

/** The links of a message and its text without them. Same shapes Discord turns into links. */
export function extractLinks(content: string): { links: FoundLink[]; text: string; } {
    const links: FoundLink[] = [];
    let text = content.replace(MASKED, (_, shown: string, url: string) => {
        links.push({ url, shown });
        return ` ${shown} `;
    });
    text = text.replace(BARE, raw => {
        const url = raw.replace(/[.,:;!?"')\]}*_~|]+$/, "");
        if (!links.some(l => l.url === url)) links.push({ url });
        return " ";
    });
    return { links: links.slice(0, MAX_LINKS), text };
}

export function analyzeMessage(input: MessageInput): Verdict {
    const content = (input.content ?? "").slice(0, 6000);
    const { links: found, text } = extractLinks(content);
    for (const url of input.extraUrls ?? []) {
        if (found.length < MAX_LINKS && !found.some(l => l.url === url)) found.push({ url });
    }

    const links: LinkResult[] = [];
    for (const { url, shown } of found) {
        const link = analyzeUrl(url, input.trusted, shown);
        if (link) links.push(link);
    }

    const checkFiles = input.checkFiles !== false;
    const files = checkFiles ? (input.files ?? []).map(analyzeFileName) : [];
    // a link to a file Discord hosts is that file
    if (!checkFiles) {
        for (const link of links) {
            if (!link.file) continue;
            link.reasons = link.reasons.filter(r => !r.code.startsWith("file-") && r.code !== "download");
            link.score = link.reasons[0]?.weight ?? 0;
            link.file = undefined;
        }
    }

    const reading: TextReading = input.fromBot
        ? { score: 0, reasons: [], scripts: new Set(), standsAlone: false, aware: false }
        : readText(text, !!input.hasImage);

    const topLink = links.reduce<LinkResult | undefined>((best, l) => !best || l.score > best.score ? l : best, undefined);
    const topFile = files.reduce<FileResult | undefined>((best, f) => !best || f.score > best.score ? f : best, undefined);
    const base = Math.max(topLink?.score ?? 0, topFile?.score ?? 0);

    const reasons: Reason[] = [...reading.reasons];
    if (topLink?.score) reasons.push(...topLink.reasons);
    if (topFile?.score && checkFiles) reasons.push(...topFile.reasons);

    // how the wording and what comes with it go together
    let combo = 0;
    let lead: LinkResult | undefined;
    let comboFile = false;
    if (reading.score > 0 && !reading.aware) {
        const fileScript = reading.scripts.has("game");
        lead = links.find(l => l.kind === "unknown" || l.kind === "short")
            ?? (fileScript ? links.find(l => l.upload || l.file) : undefined);
        if (lead) combo = 30;

        const programs = [...files, ...links.map(l => l.file).filter((f): f is FileResult => !!f)];
        const runs = programs.some(f => f.kind === "program" || f.kind === "rare");
        const packed = files.some(f => f.kind === "archive");
        if (checkFiles && fileScript && (runs || packed)) { combo = Math.max(combo, 30); comboFile = true; }
        else if (checkFiles && runs) { combo = Math.max(combo, 20); comboFile = true; }

        if (lead && !lead.score)
            reasons.push({ code: "leads", text: `Sends you to ${lead.domain}`, weight: 30 });
    }

    let ping = 0;
    if (input.massPing && (reading.score > 0 || base >= 15)) {
        ping = 15;
        reasons.push({ code: "ping", text: "Pings everyone", weight: 15 });
    }

    let score = Math.min(100, base + reading.score + combo + ping);
    // words alone are a note at most, unless the script is one that opens with words only
    if (!combo && base < NOTE && !reading.standsAlone) score = Math.min(score, WARNING - 5);

    reasons.sort((a, b) => b.weight - a.weight);
    const level = levelOf(score);
    const warned = level === "warning" || level === "danger";
    const shownLevel = level !== "none";

    const risky = (l: LinkResult) => l.kind === "unknown" || l.kind === "short";
    const flaggedLinks = links
        .filter(l => l.score >= WARNING || (warned && (risky(l) || l === lead || !!l.file)))
        .map(l => l.url);
    const flaggedFiles = files
        .filter(f => f.score >= WARNING || (warned && (f.score >= NOTE || (comboFile && f.kind === "archive"))))
        .map(f => f.name);
    const trustable = shownLevel
        ? [...new Set(links.filter(l => l.kind !== "trusted" && l.kind !== "local" && (l.score >= 15 || l === lead)).map(l => l.domain))]
        : [];

    return { level, score, reasons: shownLevel ? reasons : [], links, files, flaggedLinks, flaggedFiles, trustable };
}
