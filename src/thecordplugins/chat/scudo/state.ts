/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// What the scam shield remembers while Discord runs: one verdict per message (recomputed only when the
// message or the options change), which links and files were flagged, and the user's trusted domains.
// The judgement itself is in detect.ts.

import { Message } from "@vencord/discord-types";
import { UserStore } from "@webpack/common";

import { settings } from "../settings";
import { analyzeFileName, analyzeMessage, analyzeUrl, extractLinks, fileNameOfUrl, MessageInput, Verdict, WARNING } from "./detect";

const CACHE_MAX = 500;
const FLAGGED_MAX = 2000;

const verdicts = new Map<string, { signature: string; verdict: Verdict; }>();
/** Links and files a message got a warning for, by host + path. */
const flagged = new Set<string>();
/** Links met outside a message (profiles, embeds): judged alone, once. */
const loneLinks = new Map<string, boolean>();
/** Messages whose line the user closed; until Discord restarts. */
const dismissed = new Set<string>();

function remember<V>(map: Map<string, V>, key: string, value: V, max: number) {
    map.delete(key);
    map.set(key, value);
    if (map.size > max) {
        const oldest = map.keys().next().value;
        if (oldest !== undefined) map.delete(oldest);
    }
}

function flag(key: string) {
    flagged.add(key);
    if (flagged.size > FLAGGED_MAX) {
        const oldest = flagged.values().next().value;
        if (oldest !== undefined) flagged.delete(oldest);
    }
}

/** Host and path, so the link in the message and the one Discord hands to the click handler meet. */
function keyOf(url: string): string {
    try {
        const u = new URL(url);
        return u.hostname.toLowerCase().replace(/^www\./, "") + u.pathname.replace(/\/+$/, "");
    } catch {
        return url;
    }
}

// ---- trusted domains

let trustedRaw = "";
let trustedList: string[] = [];

export function trustedDomains(): string[] {
    const raw = settings.store.scamShieldTrusted ?? "";
    if (raw !== trustedRaw) {
        trustedRaw = raw;
        trustedList = raw.split(/[,\s]+/)
            .map(s => s.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/^www\./, "").replace(/[/?#].*$/, ""))
            .filter(Boolean);
    }
    return trustedList;
}

/** "Trust this domain": the shield stays silent about it from now on. */
export function trustDomain(domain: string) {
    const clean = domain.trim().toLowerCase();
    if (!clean || trustedDomains().includes(clean)) return;
    settings.store.scamShieldTrusted = [...trustedDomains(), clean].join(", ");
}

// ---- messages

function isOwn(message: Message): boolean {
    const me = UserStore.getCurrentUser()?.id;
    return !!me && message.author?.id === me;
}

function inputOf(message: Message): { input: MessageInput; attachments: { filename: string; url: string; }[]; } {
    // a forwarded message carries its text, files and embeds in the snapshot
    const snapshot = message.messageSnapshots?.[0]?.message;
    const content = [message.content, snapshot?.content].filter(c => typeof c === "string" && c).join("\n");
    const attachments = [...(message.attachments ?? []), ...(snapshot?.attachments ?? [])]
        .filter(a => typeof a?.filename === "string");
    const embeds = [...(message.embeds ?? []), ...(snapshot?.embeds ?? [])];

    // only what a bot or a webhook wrote: previews repeat the page behind a link already in the text
    const extraUrls: string[] = [];
    for (const embed of embeds) {
        if (embed?.type !== "rich") continue;
        if (embed.url) extraUrls.push(embed.url);
        if (embed.rawDescription) extraUrls.push(...extractLinks(embed.rawDescription).links.map(l => l.url));
    }

    return {
        attachments,
        input: {
            content,
            files: attachments.map(a => a.filename),
            extraUrls,
            massPing: !!message.mentionEveryone || (message.mentions?.length ?? 0) >= 8 || /@(everyone|here)\b/.test(content),
            fromBot: !!message.author?.bot || !!message.webhookId,
            hasImage: attachments.some(a => a.content_type?.startsWith("image/") || /\.(png|jpe?g|gif|webp)$/i.test(a.filename))
                || embeds.some(e => e?.type === "image"),
            trusted: trustedDomains(),
            checkFiles: settings.store.scamShieldFiles
        }
    };
}

/** The shield's verdict on a message, or null when there is nothing to say (shield off, own message, clean). */
export function verdictFor(message: Message): Verdict | null {
    if (!settings.store.scamShield || !message?.id || isOwn(message)) return null;

    const { input, attachments } = inputOf(message);
    if (!input.content && !attachments.length && !input.extraUrls?.length) return null;

    const signature = JSON.stringify([input.content, input.files, input.extraUrls, input.massPing, input.fromBot, input.hasImage, trustedRaw, input.checkFiles]);
    const cached = verdicts.get(message.id);
    if (cached && cached.signature === signature) return cached.verdict;

    const verdict = analyzeMessage(input);
    remember(verdicts, message.id, { signature, verdict }, CACHE_MAX);

    for (const url of verdict.flaggedLinks) flag(keyOf(url));
    for (const name of verdict.flaggedFiles) {
        for (const a of attachments) if (a.filename === name && a.url) flag(keyOf(a.url));
    }
    return verdict;
}

export const isDismissed = (messageId: string) => dismissed.has(messageId);
export const dismiss = (messageId: string) => void dismissed.add(messageId);

// ---- asked by the patches in trust.ts and index.ts, on every link click

function hostOf(url: string): string {
    try { return new URL(url).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
}

function isTrustedUrl(url: string): boolean {
    const host = hostOf(url);
    return !!host && trustedDomains().some(t => host === t || host.endsWith("." + t));
}

/**
 * True when Discord should ask before opening this link. Must never throw: it runs inside Discord's click handler.
 */
export function flagsLink(url: unknown): boolean {
    try {
        if (!settings.store.scamShield || typeof url !== "string" || !url) return false;
        if (isTrustedUrl(url)) return false;
        if (flagged.has(keyOf(url))) return true;

        const known = loneLinks.get(url);
        if (known !== undefined) return known;
        const result = (analyzeUrl(url, trustedDomains())?.score ?? 0) >= WARNING;
        remember(loneLinks, url, result, CACHE_MAX);
        return result;
    } catch {
        return false;
    }
}

/** True when Discord should ask before downloading the file behind this link. Must never throw. */
export function flagsFile(url: unknown): boolean {
    try {
        if (!settings.store.scamShield || !settings.store.scamShieldFiles || typeof url !== "string" || !url) return false;
        if (flagged.has(keyOf(url))) return true;
        const name = fileNameOfUrl(url);
        return !!name && analyzeFileName(name).score >= WARNING;
    } catch {
        return false;
    }
}

export function clearScudo() {
    verdicts.clear();
    flagged.clear();
    loneLinks.clear();
    dismissed.clear();
}
