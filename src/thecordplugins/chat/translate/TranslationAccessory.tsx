/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's Translate plugin (src/plugins/translate/TranslationAccessory.tsx, GPL-3.0-or-later).
// Changes: besides the manual translation (handleTranslate, from the message menu and the hover button) the
// accessory translates incoming messages by itself when shouldTranslate accepts the message: one request per
// version of a message, shared between renders and cached (500 entries), sent two at a time from a queue that
// stops for a while after a refusal, silent on errors (logged once), nothing shown when the message is already
// in the output language or comes back unchanged; the "translated from X" part of the footer follows showSourceLanguage, Dismiss always stays; the
// footer is a single text node so the Lingua plugin can translate it.

import { Logger } from "@utils/Logger";
import { sleep } from "@utils/misc";
import { Message } from "@vencord/discord-types";
import { Parser, useEffect, useRef, useState } from "@webpack/common";

import { settings } from "../settings";
import { TranslateIcon } from "./TranslateIcon";
import { cl, shouldTranslate } from "./ui";
import { isOutputLanguage, translate, TranslationValue } from "./utils";

const logger = new Logger("Chat");

interface TranslationSetter {
    messageId: string;
    handleTranslation(v: TranslationValue): void;
}

const TranslationSetters = new Set<TranslationSetter>();

export function handleTranslate(messageId: string, data: TranslationValue) {
    for (const setter of TranslationSetters) {
        if (setter.messageId === messageId) {
            setter.handleTranslation(data);
        }
    }
}

// ---- automatic translation of incoming messages

/** How many messages keep their automatic translation (or refusal) in memory. */
const CACHE_MAX = 500;
/** Opening a channel shows about 50 messages at once: they reach the translator a few at a time. */
const MAX_PARALLEL = 2;
/** Requests waiting for their turn. Past this the oldest are dropped unsent: they belong to channels left behind. */
const MAX_WAITING = 100;
/** After a refusal (429, 403, no network) nothing is sent for this long, twice as long at every further one. */
const BACKOFF_START_MS = 5_000;
const BACKOFF_MAX_MS = 5 * 60_000;
/** An edited message waits for the edits to end: a bot that keeps rewriting its message costs one request, not one per edit. */
const EDIT_SETTLE_MS = 2_000;

interface AutoRequest {
    content: string;
    output: string;
    service: string | undefined;
}

interface AutoEntry extends AutoRequest {
    /** null = nothing to show (same language, unchanged text, failure). */
    value: TranslationValue | null;
}

interface AutoJob extends AutoRequest {
    promise: Promise<TranslationValue | null>;
}

interface Waiting {
    /** Resolves to undefined when the request turned out not to be needed any more and was not sent. */
    run(): Promise<TranslationValue | undefined>;
    resolve(value: TranslationValue | undefined): void;
    reject(error: unknown): void;
}

const autoCache = new Map<string, AutoEntry>();
const inFlight = new Map<string, AutoJob>();
const waiting: Waiting[] = [];
let active = 0;
let backoff = 0;
let pausedUntil = 0;
let pumpTimer: ReturnType<typeof setTimeout> | undefined;
let failureLogged = false;

function remember(messageId: string, entry: AutoEntry) {
    autoCache.delete(messageId);
    autoCache.set(messageId, entry);
    if (autoCache.size > CACHE_MAX) {
        const oldest = autoCache.keys().next().value;
        if (oldest !== undefined) autoCache.delete(oldest);
    }
}

function pump() {
    if (pumpTimer !== undefined) return;
    const wait = pausedUntil - Date.now();
    if (wait > 0) {
        pumpTimer = setTimeout(() => {
            pumpTimer = undefined;
            pump();
        }, wait);
        return;
    }

    while (active < MAX_PARALLEL && waiting.length) {
        const task = waiting.shift()!;
        active++;
        task.run()
            .then(value => {
                if (value) backoff = 0;
                task.resolve(value);
            }, error => {
                backoff = Math.min(backoff ? backoff * 2 : BACKOFF_START_MS, BACKOFF_MAX_MS);
                pausedUntil = Date.now() + backoff;
                task.reject(error);
            })
            .finally(() => {
                active--;
                pump();
            });
    }
}

/** Sends the request when its turn comes. Resolves to undefined when it was dropped without being sent. */
function queued(run: Waiting["run"]) {
    return new Promise<TranslationValue | undefined>((resolve, reject) => {
        waiting.push({ run, resolve, reject });
        if (waiting.length > MAX_WAITING) waiting.shift()!.resolve(undefined);
        pump();
    });
}

/** The translation to show under an incoming message, or null when there is nothing to show. One request per version of the message. */
function translateIncoming(messageId: string, content: string): Promise<TranslationValue | null> {
    const { receivedOutput: output, service } = settings.store;
    const same = (r?: AutoRequest) => !!r && r.content === content && r.output === output && r.service === service;

    const cached = autoCache.get(messageId);
    if (same(cached)) return Promise.resolve(cached!.value);

    const pending = inFlight.get(messageId);
    if (same(pending)) return pending!.promise;

    const previous = pending ?? cached;
    const edited = !!previous && previous.content !== content;
    const job = { content, output, service } as AutoJob;
    // false once a newer version of the message (or the stop of the plugin) took the place of this job
    const current = () => inFlight.get(messageId) === job;

    job.promise = (edited ? sleep(EDIT_SETTLE_MS) : Promise.resolve())
        .then(() => current()
            ? queued(async () => current() ? translate("received", content, "silent") : undefined)
            : undefined)
        .then(value => {
            if (!value) return value;
            if (isOutputLanguage(value, output)) return null;
            if (value.text.trim() === content.trim()) return null;
            return value;
        })
        .catch(e => {
            if (!failureLogged) {
                failureLogged = true;
                logger.error("Automatic translation failed (further failures are not logged)", e);
            }
            return null;
        })
        .then(value => {
            if (current()) {
                inFlight.delete(messageId);
                // undefined: never sent, so there is nothing to remember
                if (value !== undefined) remember(messageId, { content, output, service, value });
            }
            return value ?? null;
        });

    inFlight.set(messageId, job);
    return job.promise;
}

export function clearAutoTranslations() {
    autoCache.clear();
    inFlight.clear();
    for (const task of waiting.splice(0)) task.resolve(undefined);
    clearTimeout(pumpTimer);
    pumpTimer = undefined;
    backoff = 0;
    pausedUntil = 0;
    failureLogged = false;
}

// ---- the accessory

function Dismiss({ onDismiss }: { onDismiss: () => void; }) {
    return (
        <button
            onClick={onDismiss}
            className={cl("dismiss")}
        >
            Dismiss
        </button>
    );
}

export function TranslationAccessory({ message }: { message: Message; }) {
    const [translation, setTranslation] = useState<TranslationValue>();
    const [autoDismissed, setAutoDismissed] = useState(false);
    /** True while the shown translation was asked for by hand: the automatic one never replaces it. */
    const manual = useRef(false);

    // the keys that are not read here are the ones shouldTranslate reads: a change redraws the message
    const { showSourceLanguage, receivedOutput, service } = settings.use([
        "autoTranslate", "showSourceLanguage", "receivedOutput", "service",
        "skipOwnMessages", "skipBotMessages", "ignoredServers", "ignoredChannels", "translatedChannels", "ignoredUsers"
    ]);

    // Ignore MessageLinkEmbeds messages
    const embedded = !!(message as any).vencordEmbeddedBy;
    const content = typeof message.content === "string" ? message.content : "";
    const wanted = !embedded && !autoDismissed && shouldTranslate(message);

    useEffect(() => {
        if (embedded) return;

        const setter: TranslationSetter = {
            messageId: message.id,
            handleTranslation: v => {
                manual.current = true;
                setTranslation(v);
            }
        };

        TranslationSetters.add(setter);
        return () => void TranslationSetters.delete(setter);
    }, []);

    useEffect(() => {
        if (manual.current) return;
        if (!wanted) {
            setTranslation(undefined);
            return;
        }

        let alive = true;
        translateIncoming(message.id, content).then(value => {
            if (alive && !manual.current) setTranslation(value ?? undefined);
        });
        return () => { alive = false; };
    }, [wanted, message.id, content, receivedOutput, service]);

    if (!translation) return null;

    const dismiss = () => {
        if (!manual.current) setAutoDismissed(true);
        manual.current = false;
        setTranslation(undefined);
    };

    return (
        <span className={cl("accessory")}>
            <TranslateIcon width={16} height={16} className={cl("accessory-icon")} />
            {Parser.parse(translation.text)}
            <br />
            {showSourceLanguage ? `(translated from ${translation.sourceLanguage} - ` : "("}
            <Dismiss onDismiss={dismiss} />
            {")"}
        </span>
    );
}
