/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Testcord's MessageLoggerTestcord (src/testcordplugins/messageLoggerTestcord/index.tsx, GPL-3.0-or-later). Changes: a part of Rivela instead of a plugin (patches, flux and members are merged by ../index.tsx); "MessageLogger enabled" means Rivela's deletedMessages switch; MessageLoggerEnhanced checks dropped (never enabled here); no header bar or channel toolbar buttons (no HeaderBar API here: the log opens from the settings, the right click menus and /messagelogs); /testcordlogs is /messagelogs and there is no /osintlogs (no OSINT toolkit here); no toolbox entry; the about panel's buttons (without the MessageLoggerEnhanced imports) are MessageLogActions in Rivela's settings; the flux handlers run only while the part runs; the old Rivela archive is imported at start (./migrate.ts); the focusMessage and blob video patches are left out (see the patches below).

import "./style.css";

import { ApplicationCommandInputType, ApplicationCommandOptionType, findOption } from "@api/Commands";
import { Logger } from "@utils/Logger";
import { findByProps } from "@webpack";
import { MessageActions, MessageStore, SelectedChannelStore, UserStore } from "@webpack/common";

import { definePart } from "../part";
import { settings } from "../settings";
import { removeLoggerContextMenus, setupLoggerContextMenus } from "./contextMenu";
import { getAllHistoryForChannel, getChannelLogsAfter, getChannelLogsLimit } from "./db";
import {
    cacheChannelMessages,
    channelAllDeleted,
    channelAllEdited,
    channelSnapshotVersions,
    clearAllLogs,
    clearTempClearedEdits,
    flushQueuedLogs,
    forgetChannelSnapshots,
    getCachedLoggedMessage,
    handleMessageCreate,
    handleMessageDelete,
    handleMessageDeleteBulk,
    handleMessageUpdate,
    invalidateChannelCache,
    isCurrentSnapshot,
    isEditHistoryNewer,
    isEditHistoryTempCleared,
    isHistoryNewer,
    isTempHiddenMessage,
    maybeStripAntilogNonce,
    mergedEditTimestamps as mergedEditTimestampsRef,
    mergedMessageCache as mergedMessageCacheRef,
    preserveRemovedMedia,
    reconcileDeletedInWindow,
    rememberLiveMessages,
    runMaintenanceNow,
    shouldIgnore,
    snapshotVersion,
    startEngine,
    stopEngine,
    touchChannelSnapshot
} from "./engine";
import { openLogs } from "./LogsModal";
import { importOldArchive } from "./migrate";
import { ensureDefaultDir, restoreAttachmentBlobs } from "./saveImage";
import type { EditRecord, FetchMessagesResponse, LoadMessagesPayload, LoggedMessage, LogRecord, MessageCreatePayload, MessageDeleteBulkPayload, MessageDeletePayload, MessageUpdatePayload } from "./types";
import { cl, embedFingerprint, embedHasBody, showToast, Toasts, withValidEmbedTimestamps } from "./utils";

const log = new Logger("MessageLoggerTestcord");

/**
 * Resolve the MessageStore internals, tolerating Discord reshuffling them.
 *
 * `findByProps` requires every listed prop to live on the *same* module. Discord has
 * moved these between builds: as of build 621499 `has` is no longer alongside `commit`,
 * so the old four-prop lookup still returned a lazy proxy, but one that throws on any
 * property access. Every injection path below swallows its errors, so the plugin silently
 * stopped re-adding deleted messages to chat - including after "Reload logs", which is
 * exactly why that button appeared to do nothing. A failed shape is detected by touching
 * the proxy, then we fall back to a narrower shape.
 */
const MESSAGE_STORE_INTERNAL_SHAPES: string[][] = [
    ["getOrCreate", "commit", "get"],
    ["getOrCreate", "commit"],
    ["getOrCreate"]
];

let messageStoreInternal: any;
let reportedMissingStoreInternals = false;

function getMessageStoreInternal() {
    if (messageStoreInternal !== undefined) return messageStoreInternal;

    for (const shape of MESSAGE_STORE_INTERNAL_SHAPES) {
        try {
            // The non-lazy finder on purpose. findByProps throws when nothing matches, and
            // that is the only real proof a shape exists. findByPropsLazy hands back a proxy
            // either way, and reading a property off a proxy never throws - it just yields
            // another proxy - so touching it to "prove" a match accepts a shape that does
            // not exist, the loop never advances, and the accepted proxy then throws on
            // every call.
            messageStoreInternal = findByProps(...shape);
            return messageStoreInternal;
        } catch { /* this shape is not present in the current build */ }
    }

    if (!reportedMissingStoreInternals) {
        reportedMissingStoreInternals = true;
        log.error("Could not resolve the MessageStore internals; deleted-message injection is disabled.");
    }
    // An empty object rather than undefined, and cached so the scan runs once instead of on
    // every delete. Every caller does `Internal.get?.(...)`, and optional call syntax guards
    // the property, not the object it is read from - so returning undefined would throw at
    // all of them. A stub drops each one onto its existing "no cache" path.
    messageStoreInternal = {};
    return messageStoreInternal;
}

// From render.ts
let renderApi: typeof import("./render");
const mergedMessageCache = mergedMessageCacheRef;
const mergedEditTimestamps = mergedEditTimestampsRef;
let oldGetMessage: typeof MessageStore.getMessage | null = null;

async function processMessageFetch(response: FetchMessagesResponse) {
    if (!response.ok || !Array.isArray(response.body)) return;

    // Cache live history so later deletes resolve even for messages never
    // seen via MESSAGE_CREATE this session (e.g. older DM photos).
    try { rememberLiveMessages(response.body); } catch { }

    try {
        if (response.body.length === 0) {
            const channelId = SelectedChannelStore.getChannelId();
            if (!channelId) return;
            const version = snapshotVersion(channelId);
            let records = channelAllDeleted.get(channelId);
            let history = channelAllEdited.get(channelId);
            if (!records || !history) {
                const [loadedRecords, loadedHistory] = await Promise.all([
                    getChannelLogsAfter(channelId, new Date(0).toISOString()),
                    getAllHistoryForChannel(channelId)
                ]);
                if (!isCurrentSnapshot(channelId, version)) return;
                records = loadedRecords;
                history = loadedHistory;
                channelAllDeleted.set(channelId, records);
                channelAllEdited.set(channelId, history);
            }
            const visible = visibleDeletedRecords(channelId);
            if (visible.length) {
                try { cacheChannelMessages(visible); } catch { }
                restoreLoggedAttachments(visible);
                // Skip rows whose stored message is not a usable object: those are
                // what used to reach Discord as a bare id and break the channel.
                response.body.extra = visible.map(record => record.message).filter(isValidMessage);
            }
            cacheHistoryRecords(channelId, history);
            return;
        }
        const oldestMessage = response.body[response.body.length - 1];
        if (!oldestMessage?.channel_id || oldestMessage?.timestamp == null) return;
        const channelId = oldestMessage.channel_id;
        const version = snapshotVersion(channelId);
        // Ensure all deleted for this channel are cached (load all on first fetch)
        let allDeleted = channelAllDeleted.get(channelId);
        if (!allDeleted) {
            allDeleted = await getChannelLogsAfter(channelId, new Date(0).toISOString());
            if (!isCurrentSnapshot(channelId, version)) return;
            channelAllDeleted.set(channelId, allDeleted);
        }
        const newestMessage = response.body[0];
        const newestTs = typeof newestMessage.timestamp === "string" ? newestMessage.timestamp : new Date(String(newestMessage.timestamp)).toISOString();
        let rangeRecords: LogRecord[] = [];
        try {
            rangeRecords = await getChannelLogsLimit(channelId, FETCH_RANGE_WINDOW, newestTs);
        } catch { }
        if (!isCurrentSnapshot(channelId, version)) return;
        const seenExtra = new Set<string>();
        const combined: LogRecord[] = [];
        for (const rec of [...visibleDeletedRecords(channelId), ...rangeRecords]) {
            if (seenExtra.has(rec.message_id)) continue;
            if (isTempHiddenMessage(rec.message_id)) continue;
            seenExtra.add(rec.message_id);
            combined.push(rec);
        }
        if (combined.length) {
            try { cacheChannelMessages(combined); } catch { }
            restoreLoggedAttachments(combined);
            response.body.extra = combined.map(record => record.message).filter(isValidMessage);
        }
        const history = channelAllEdited.get(channelId) ?? await getAllHistoryForChannel(channelId);
        if (!isCurrentSnapshot(channelId, version)) return;
        channelAllEdited.set(channelId, history);
        cacheHistoryRecords(channelId, history);

        // A MESSAGE_DELETE only reaches us for channels this client is subscribed to, so a
        // deletion elsewhere (another server) is never recorded. Now that we hold an
        // authoritative window of this channel's history, use it to catch up.
        //
        // Not awaited: this patch runs inside the fetch the channel is waiting on, and
        // reconciliation is a catch-up pass over the DB. Blocking the paint on it is what
        // turned a busy channel switch into a stall.
        const presentIds = new Set<string>();
        for (const message of response.body) {
            if (message && typeof message.id === "string") presentIds.add(message.id);
        }
        void reconcileDeletedInWindow(
            channelId,
            presentIds,
            Date.parse(String(oldestMessage.timestamp)),
            Date.parse(newestTs)
        ).then(marked => {
            if (marked.length) log.info(`Reconciled ${marked.length} deleted message(s) missing from ${channelId}`);
        }).catch(error => log.error("Failed to reconcile deleted messages", error));
        const historyMap = new Map<string, LogRecord>();
        for (const record of history) {
            if (!isEditHistoryTempCleared(record.message_id)) historyMap.set(record.message_id, record);
        }
        for (const message of [...response.body, ...(response.body.extra ?? [])]) {
            if (isEditHistoryTempCleared(message.id)) continue;
            const record = historyMap.get(message.id);
            if (!record?.message.editHistory?.length || !isEditHistoryNewer(record.message, message)) continue;
            message.editHistory = record.message.editHistory;
            try {
                renderApi?.invalidateMessageClassCache(message.id);
                mergedMessageCache.delete(message.id);
                mergedEditTimestamps.delete(message.id);
            } catch { }
        }
    } catch (error) {
        log.error("Failed to restore persistent logs into the channel.", error);
    }
}

// Discord's MessageStore runs `"flags" in message` over every entry of the
// LOAD_MESSAGES_SUCCESS payload. A non-object in that array (e.g. a bare
// message id) throws "Cannot use 'in' operator", which kills the whole channel
// load. MessageLoggerEnhanced guards this at its own merge boundary; mirror it
// here so a malformed log row can never reach Discord.
function isValidMessage(m: unknown): m is LoggedMessage {
    return !!m && typeof m === "object" && typeof (m as LoggedMessage).id === "string";
}

function dropInvalidMessages(list: unknown[]) {
    for (let i = list.length - 1; i >= 0; i--) {
        if (isValidMessage(list[i])) continue;
        list.splice(i, 1);
    }
}

/**
 * Discord's LOAD_MESSAGES_SUCCESS handler flatMaps the payload and runs the same
 * `"flags" in message` check over the mentions it walks out, so a bare user id sitting
 * in `mentions` throws "Cannot use 'in' operator" and takes the whole channel load with
 * it. Bare ids do turn up: the ghost-ping check at the MESSAGE_CREATE handler has to
 * tolerate them with `m?.id ?? m`, which means they arrive from Discord and end up in
 * whatever we persisted.
 *
 * Applied only to the rows we re-inject, not to the fetched batch. Discord iterates its
 * own payload through the same check on every channel load and does not crash, so what
 * trips it is a row we put back. Splicing Discord's live messages instead would risk
 * stripping mention data the renderer still needs.
 */
function dropNonObjectMentions(list: unknown[]) {
    for (const entry of list) {
        const mentions = (entry as LoggedMessage | null)?.mentions;
        if (!Array.isArray(mentions)) continue;
        for (let i = mentions.length - 1; i >= 0; i--) {
            const mention = mentions[i];
            if (mention && typeof mention === "object") continue;
            mentions.splice(i, 1);
        }
    }
}

// The patch replaces `messages: x` with `get messages() { return
// $self.mergeLoadedMessages(x, this) }`, so Discord can read the property more
// than once per dispatch. The merge mutates the array in place, so remember
// which arrays were already processed and hand those back untouched.
const mergedPayloads = new WeakSet<object>();

function mergeLoadedMessages(messages: LoggedMessage[] & { extra?: LoggedMessage[]; }, payload: LoadMessagesPayload) {
    if (mergedPayloads.has(messages)) return messages;

    // Drop junk from the fetched batch itself before anything reads it.
    dropInvalidMessages(messages);

    if (!messages.extra?.length) {
        // Still cache live messages for delete resolution on plain fetches.
        try { rememberLiveMessages(messages); } catch { }
        mergedPayloads.add(messages);
        return messages;
    }

    // `extra` hangs off the same array object we are about to mutate. Leaving it
    // in place re-injects the logged rows on every later read of the getter.
    const extra = messages.extra.filter(isValidMessage);
    dropNonObjectMentions(extra);
    delete messages.extra;

    // The channel this load is for. processMessageFetch attaches the rows it picked
    // without re-checking the fetch's own channel: an empty fetch resolves with
    // nothing in the body to identify it, so it reads SelectedChannelStore instead,
    // which by then can name a different channel. Anything fetched at the same time
    // as a channel switch is enough to land another channel's logs in this one, so
    // the rows are dropped unless they belong to the channel being loaded.
    const targetChannelId = payload.channelId ?? messages[0]?.channel_id ?? SelectedChannelStore.getChannelId();
    const ownChannel = extra.filter(message => !message.channel_id || message.channel_id === targetChannelId);

    if (messages.length === 0) {
        // Empty channel (e.g. #pending after all accepted) — show all deleted logs for it
        const sorted = [...ownChannel].sort((a, b) => Date.parse(String(b.timestamp)) - Date.parse(String(a.timestamp)));
        messages.push(...sorted);
        mergedPayloads.add(messages);
        return messages;
    }

    const toMs = (t: string) => {
        const ms = Date.parse(String(t));
        return Number.isNaN(ms) ? 0 : ms;
    };
    const oldestMs = toMs(String(messages[messages.length - 1].timestamp));
    const newestMs = toMs(String(messages[0].timestamp));
    const includeNewer = !payload.hasMoreAfter && !payload.isBefore;
    const includeOlder = !payload.hasMoreBefore && !payload.isAfter;
    const knownIds = new Set(messages.map(message => message.id));
    const toMerge = ownChannel.filter(message => {
        if (knownIds.has(message.id)) return false;
        const tsMs = toMs(String(message.timestamp));
        if (!includeNewer && tsMs > newestMs) return false;
        if (!includeOlder && tsMs < oldestMs) return false;
        return true;
    });

    messages.push(...toMerge);
    // Parse each timestamp once: the old comparator re-parsed both sides on
    // every comparison (O(n log n) Date.parse calls per channel fetch).
    const stamped = messages.map(message => ({ message, ms: toMs(String(message.timestamp)) }));
    stamped.sort((left, right) => right.ms - left.ms);
    messages.length = 0;
    for (const { message } of stamped) messages.push(message);
    try { rememberLiveMessages(messages); } catch { }
    mergedPayloads.add(messages);
    return messages;
}

const lastChannelFetch = new Map<string, number>();
const channelFetchInFlight = new Map<string, Promise<unknown>>();
const channelReloadInFlight = new Map<string, Promise<void>>();
const channelCacheTimeout = new Map<string, ReturnType<typeof setTimeout>>();
const channelDeleteLimit = new Map<string, number>();
const channelWebhookLimit = new Map<string, number>();
const FETCH_RANGE_WINDOW = 200;
let lastSelectedChannelId: string | null = null;

function invalidateChannelSnapshots(channelId: string, resetLimits = false, cancelUnload = false, clearCaches = false) {
    forgetChannelSnapshots(channelId);
    if (resetLimits) {
        channelDeleteLimit.delete(channelId);
        channelWebhookLimit.delete(channelId);
        lastChannelFetch.delete(channelId);
    }
    if (cancelUnload) {
        const pendingTimeout = channelCacheTimeout.get(channelId);
        if (pendingTimeout) {
            clearTimeout(pendingTimeout);
            channelCacheTimeout.delete(channelId);
        }
    }
    if (clearCaches) {
        try { invalidateChannelCache(channelId); } catch { }
    }
}

function fetchChannel(channelId: string) {
    const existing = channelFetchInFlight.get(channelId);
    if (existing) return existing;

    const request = Promise.resolve(MessageActions.fetchMessages({ channelId, limit: 50 }));
    channelFetchInFlight.set(channelId, request);
    void request.then(
        () => { if (channelFetchInFlight.get(channelId) === request) channelFetchInFlight.delete(channelId); },
        () => { if (channelFetchInFlight.get(channelId) === request) channelFetchInFlight.delete(channelId); }
    );
    return request;
}

// Mapped edit histories by source array. getEdited runs inside the message
// render patch, and re-mapping plus re-sanitizing every embed on every render
// of an edited message was pure repeat work. Histories are always replaced,
// never mutated, so a stable array means stable output. WeakMap entries die
// with their arrays — no manual invalidation needed.
const mappedEditHistoryCache = new WeakMap<object, any[]>();

function mapEditHistoryCached(editHistory: any[]) {
    const hit = mappedEditHistoryCache.get(editHistory);
    if (hit) return hit;
    const mapped = editHistory.map(renderApi.mapTimestamp);
    mappedEditHistoryCache.set(editHistory, mapped);
    return mapped;
}

function isWebhookMessage(message: any) {
    return (message?.webhookId ?? message?.webhook_id) != null;
}

function visibleDeletedRecords(channelId: string): LogRecord[] {
    const all = channelAllDeleted.get(channelId) ?? [];
    const messageLimit = channelDeleteLimit.get(channelId) ?? settings.store.initialDeletedMessages;
    const webhookLimit = channelWebhookLimit.get(channelId) ?? settings.store.initialDeletedWebhooks;
    const visible: LogRecord[] = [];
    let messages = 0;
    let webhooks = 0;
    for (let i = all.length - 1; i >= 0; i--) {
        const record = all[i];
        // Session hides (Delete Message Temporary) stay out of chat until restart.
        if (isTempHiddenMessage(record.message_id)) continue;
        if (isWebhookMessage(record.message)) {
            if (webhooks >= webhookLimit) continue;
            webhooks++;
        } else {
            if (messages >= messageLimit) continue;
            messages++;
        }
        visible.push(record);
        if (messages >= messageLimit && webhooks >= webhookLimit) break;
    }
    return visible;
}

function injectDeletedRecords(channelId: string, records: LogRecord[]) {
    try {
        const Internal: any = getMessageStoreInternal();
        const cache = Internal.get?.(channelId) ?? Internal.getOrCreate?.(channelId);
        if (!cache) return;
        let newCache = cache;
        for (const rec of records) {
            if (newCache.has?.(rec.message_id)) continue;
            const msgClass = (renderApi as any)?.messageJsonToMessageClass?.({ message: rec.message });
            if (!msgClass) continue;
            if (typeof newCache.set === "function") newCache = newCache.set(rec.message_id, msgClass);
        }
        if (newCache !== cache) {
            try { Internal.commit?.(newCache); } catch { }
        }
    } catch { }
}

// Patch already-cached live messages with their logged edit history and commit
// so chat re-renders immediately instead of showing no history until the next
// fetch/scroll replaces the collection. Work is bounded by loaded store entries
// (tens/hundreds), not by every logged edit (potentially thousands).
function injectEditedHistories(channelId: string, records: LogRecord[]) {
    try {
        const Internal: any = getMessageStoreInternal();
        const cache = Internal.get?.(channelId);
        if (!cache || typeof cache.update !== "function") return;
        const histById = new Map<string, EditRecord[]>();
        for (const rec of records) {
            const hist = rec.message?.editHistory;
            if (!Array.isArray(hist) || hist.length === 0) continue;
            if (isEditHistoryTempCleared(rec.message_id)) continue;
            histById.set(rec.message_id, hist);
        }
        if (histById.size === 0) return;
        const needsPatch: { id: string; hist: EditRecord[]; }[] = [];
        const consider = (id: string, msg: unknown) => {
            try {
                const hist = histById.get(id);
                if (hist == null || typeof msg !== "object" || msg === null || !("editHistory" in msg)) return;
                const currentHistory = (msg as { editHistory?: EditRecord[]; }).editHistory;
                if (isHistoryNewer(hist, currentHistory)) needsPatch.push({ id, hist });
            } catch { }
        };
        try {
            if (typeof cache.forEach === "function") {
                cache.forEach((msg: any, id: unknown) => {
                    if (typeof id === "string") consider(id, msg);
                });
            } else {
                for (const id of histById.keys()) {
                    let existing: any;
                    try { existing = cache.get?.(id); } catch { continue; }
                    if (existing) consider(id, existing);
                }
            }
        } catch { return; }
        if (needsPatch.length === 0) return;
        let newCache = cache;
        for (const { id, hist } of needsPatch) {
            try {
                newCache = newCache.update(id, (m: any) => {
                    try {
                        if (m && typeof m.set === "function") return m.set("editHistory", hist);
                        if (m) m.editHistory = hist;
                        return m;
                    } catch { return m; }
                });
            } catch { }
            try { renderApi?.invalidateMessageClassCache(id); mergedMessageCache.delete(id); mergedEditTimestamps.delete(id); } catch { }
        }
        if (newCache !== cache) {
            try { Internal.commit?.(newCache); } catch { }
        }
    } catch { }
}

function cacheHistoryRecords(channelId: string, records: LogRecord[]) {
    try { cacheChannelMessages(records); } catch { }
    const visibleHistory = records.filter(record => !isEditHistoryTempCleared(record.message_id));
    for (const record of visibleHistory) {
        try {
            renderApi?.invalidateMessageClassCache(record.message_id);
            mergedMessageCache.delete(record.message_id);
            mergedEditTimestamps.delete(record.message_id);
        } catch { }
    }
    try { injectEditedHistories(channelId, visibleHistory); } catch { }
}

async function hydrateChannel(channelId: string) {
    const version = snapshotVersion(channelId);
    const [deleted, history] = await Promise.all([
        getChannelLogsAfter(channelId, new Date(0).toISOString()),
        getAllHistoryForChannel(channelId)
    ]);
    if (!isCurrentSnapshot(channelId, version)) return;

    channelAllDeleted.set(channelId, deleted);
    channelAllEdited.set(channelId, history);
    const visible = visibleDeletedRecords(channelId);
    try { cacheChannelMessages(visible); } catch { }
    restoreLoggedAttachments(visible);
    injectDeletedRecords(channelId, visible);
    cacheHistoryRecords(channelId, history);
}

export async function loadMoreDeletedLogs() {
    const channelId = SelectedChannelStore.getChannelId();
    if (!channelId) {
        showToast("Open a channel first.", Toasts.Type.FAILURE);
        return;
    }
    let all = channelAllDeleted.get(channelId);
    if (!all) {
        try {
            all = await getChannelLogsAfter(channelId, new Date(0).toISOString());
        } catch { all = []; }
        channelAllDeleted.set(channelId, all);
    }
    if (!all.length) {
        showToast("No deleted logs in this channel.", Toasts.Type.MESSAGE);
        return;
    }
    const loadedIds = new Set(visibleDeletedRecords(channelId).map(record => record.message_id));
    channelDeleteLimit.set(channelId, Number.MAX_SAFE_INTEGER);
    channelWebhookLimit.set(channelId, Number.MAX_SAFE_INTEGER);
    const fresh = visibleDeletedRecords(channelId).filter(record => !loadedIds.has(record.message_id));
    if (!fresh.length) {
        showToast("All deleted logs already loaded.", Toasts.Type.MESSAGE);
        return;
    }
    try { cacheChannelMessages(fresh); } catch { }
    restoreLoggedAttachments(fresh);
    injectDeletedRecords(channelId, fresh);
    showToast(`Loaded ${fresh.length} more deleted logs.`, Toasts.Type.SUCCESS);
}

export async function reloadCurrentChannelLogs() {
    const channelId = SelectedChannelStore.getChannelId();
    if (!channelId) {
        showToast("Open a channel first.", Toasts.Type.FAILURE);
        return;
    }

    const existing = channelReloadInFlight.get(channelId);
    if (existing) {
        await existing.catch(() => undefined);
        return;
    }

    const reload = (async () => {
        await flushQueuedLogs();
        invalidateChannelSnapshots(channelId, true, true, true);
        await hydrateChannel(channelId);
        if (SelectedChannelStore.getChannelId() !== channelId) return;
        await fetchChannel(channelId);
    })();
    channelReloadInFlight.set(channelId, reload);
    try {
        await reload;
        showToast("Reloaded message logs for this channel.", Toasts.Type.SUCCESS);
    } catch (error) {
        log.error("Failed to reload message logs for this channel.", error);
        showToast("Failed to reload message logs for this channel.", Toasts.Type.FAILURE);
    } finally {
        if (channelReloadInFlight.get(channelId) === reload) channelReloadInFlight.delete(channelId);
    }
}

/**
 * Repoint logged attachments at their on-disk copies without holding up the fetch.
 *
 * This used to be a sequential `await` per record inside the patched fetch, so a
 * channel whose visible logs carried attachments spent the whole of Discord's
 * channel load waiting on one disk read at a time before any of it could paint.
 * The reads are independent and cached per attachment, so let the channel load
 * finish first and repaint the affected messages once they land.
 */
function restoreLoggedAttachments(records: LogRecord[]) {
    const withAttachments = records.filter(record => record.message?.attachments?.length);
    if (!withAttachments.length) return;

    void restoreAttachmentBlobs(withAttachments.flatMap(record => record.message.attachments))
        .then(() => {
            for (const record of withAttachments) {
                repointDeletedAttachments(record.channel_id, record.message_id, record.message.attachments);
            }
        })
        .catch(() => { });
}

function scheduleChannelUnload(channelId: string) {
    const existing = channelCacheTimeout.get(channelId);
    if (existing) clearTimeout(existing);
    const timeout = setTimeout(() => {
        // Unload if not currently viewing this channel
        if (SelectedChannelStore.getChannelId() !== channelId) {
            invalidateChannelSnapshots(channelId, true, false, true);
            channelCacheTimeout.delete(channelId);
            // Also remove from MessageStore cache to free memory
            try {
                const Internal: any = getMessageStoreInternal();
                const cache = Internal.get?.(channelId);
                if (cache) {
                    // Actually we already deleted, so nothing to do – just clear the cache entries for deleted messages
                    // For now, just clear the channel's MessageStore cache for deleted messages that are not live
                    // We keep live messages, but remove deleted that were injected
                    // Simplest: do nothing, let MessageStore keep them until next fetch overwrites
                }
            } catch { }
        }
    }, 60_000);
    channelCacheTimeout.set(channelId, timeout);
}

function handleChannelSelect(payload: { channelId?: string; }) {
    const channelId = payload?.channelId;
    if (channelId == null) return;
    const prev = lastSelectedChannelId;
    if (prev && prev !== channelId) {
        // Schedule unload for previous channel after 1min if not revisited
        scheduleChannelUnload(prev);
    }
    lastSelectedChannelId = channelId;
    // Cancel unload for this channel if we came back quickly
    const existingTimeout = channelCacheTimeout.get(channelId);
    if (existingTimeout) {
        clearTimeout(existingTimeout);
        channelCacheTimeout.delete(channelId);
    }

    // The store injection below constructs message classes and commits cache
    // updates, which can take tens of ms on log-heavy channels. Run it after
    // the dispatch returns so channel switches stay responsive.
    setTimeout(() => runChannelSelectWork(channelId), 0);
}

function runChannelSelectWork(channelId: string) {
    const version = snapshotVersion(channelId);
    if (!channelAllDeleted.has(channelId) || !channelAllEdited.has(channelId)) {
        void hydrateChannel(channelId).catch(() => { });
    } else {
        injectDeletedRecords(channelId, visibleDeletedRecords(channelId));
        const history = channelAllEdited.get(channelId) ?? [];
        cacheHistoryRecords(channelId, history);
    }

    // Snapshot whatever is already rendered so deletes resolve even before
    // the next fetch populates the cache (e.g. just-opened DM history).
    try {
        const liveCollection = (MessageStore as any).getMessages?.(channelId) as any;
        if (Array.isArray(liveCollection)) {
            if (liveCollection.length) rememberLiveMessages(liveCollection as any);
        } else if (typeof liveCollection?.toArray === "function") {
            const arr = liveCollection.toArray();
            if (arr?.length) rememberLiveMessages(arr as any);
        } else if (typeof liveCollection?.forEach === "function") {
            const arr: LoggedMessage[] = [];
            liveCollection.forEach((m: any) => { if (m) arr.push(m); });
            if (arr.length) rememberLiveMessages(arr);
        }
    } catch { }

    // Only refetch if we have fetched this channel before and have logged messages for it.
    const collection = (MessageStore as any).getMessages?.(channelId);
    if (!collection?.hasFetched) return;
    const now = Date.now();
    const last = lastChannelFetch.get(channelId) ?? 0;
    if (now - last < 30_000) return;
    void Promise.all([
        getChannelLogsAfter(channelId, new Date(0).toISOString()),
        getAllHistoryForChannel(channelId)
    ]).then(([deleted, history]) => {
        if (!isCurrentSnapshot(channelId, version)) return;
        if (deleted.length === 0 && history.length === 0) return;
        lastChannelFetch.set(channelId, now);
        return fetchChannel(channelId);
    }).catch(() => { });
}

/**
 * A deleted attachment's CDN url is dead, so Discord's own image component paints a broken
 * thumbnail. The bytes are on disk, and getAttachmentBlobUrl repoints url/proxy_url at the
 * local copy in place - but these handlers have to write the store synchronously to suppress
 * Discord's removal, so the record is already painted by the time that read lands. Mutating
 * the attachment object is therefore not enough on its own: write the record a second time
 * once it resolves, which re-renders it against the local url.
 *
 * Purely additive - if the read fails, or the attachment was never saved, nothing is written
 * and the message stays exactly as it was. Cached per attachment, so a repeat delete is free.
 */
function repointDeletedAttachments(channelId: string, messageId: string, atts: LoggedMessage["attachments"]) {
    if (!Array.isArray(atts) || atts.length === 0) return;
    const before = atts.map(a => a?.url);
    void restoreAttachmentBlobs(atts)
        .then(() => {
            if (atts.every((a, i) => a?.url === before[i])) return;
            try {
                const Internal: any = getMessageStoreInternal();
                const cache = Internal.get?.(channelId);
                if (!cache?.has?.(messageId)) return;
                // Same attachment objects, new array: new record identity so React repaints.
                const next = cache.update(messageId, (m: any) => m.set?.("attachments", [...m.attachments]));
                if (next && next !== cache) Internal.commit?.(next);
            } catch { }
        })
        .catch(() => { });
}

/**
 * Fallback live-keep: if the MessageStore patch missed a delete (stale match,
 * cache lookup failure), put the marked-deleted copy back instantly so the
 * message stays visible instead of only reappearing after a restart.
 */
function reInjectDeletedLive(channelId: string, snapshot: LoggedMessage) {
    try {
        const Internal: any = getMessageStoreInternal();
        const cache = Internal.get?.(channelId);
        if (!cache || cache.has?.(snapshot.id)) return;
        const marked: LoggedMessage = {
            ...snapshot,
            deleted: true,
            deletedTimestamp: (snapshot as any).deletedTimestamp ?? new Date().toISOString(),
            attachments: snapshot.attachments?.map(a => ({ ...a, deleted: true })) ?? []
        };
        repointDeletedAttachments(channelId, snapshot.id, marked.attachments);
        try { renderApi?.invalidateMessageClassCache(snapshot.id); } catch { }
        try { mergedMessageCache.delete(snapshot.id); mergedEditTimestamps.delete(snapshot.id); } catch { }
        const msgClass = (renderApi as any)?.messageJsonToMessageClass?.({ message: marked });
        if (!msgClass || typeof cache.set !== "function") return;
        const newCache = cache.set(snapshot.id, msgClass);
        if (newCache !== cache) {
            try { Internal.commit?.(newCache); } catch { }
        }
    } catch { }
}

function snapshotForDelete(channelId: string | undefined, messageId: string | undefined): LoggedMessage | undefined {
    if (!messageId) return undefined;
    try {
        let snap = getCachedLoggedMessage(messageId);
        if (!snap && channelId) {
            const live: any = MessageStore.getMessage(channelId, messageId);
            if (live) {
                try { rememberLiveMessages([live]); } catch { }
                snap = getCachedLoggedMessage(messageId) ?? live;
            }
        }
        return snap;
    } catch {
        return undefined;
    }
}

function onFluxMessageCreate(payload: MessageCreatePayload) {
    const channelId = payload.message?.channel_id ?? payload.channelId;
    // A create adds a row only on the fast-delete race, and never edits or removes
    // an existing one, so the DB mirrors stay valid. Dropping them here instead was
    // what made an active channel re-read its entire logged history on every single
    // fetch: processMessageFetch runs per fetch, found the mirrors gone, paid a
    // full-channel cursor walk, and then usually threw the result away anyway
    // because the create had bumped the version out from under it.
    if (channelId) touchChannelSnapshot(channelId);
    handleMessageCreate(payload);
}

async function onFluxMessageUpdate(payload: MessageUpdatePayload) {
    const channelId = payload.message?.channel_id;
    if (channelId) invalidateChannelSnapshots(channelId);
    await handleMessageUpdate(payload);
}

function onFluxMessageDelete(payload: MessageDeletePayload) {
    const { channelId, id: messageId } = payload;
    if (payload.mlDeleted) {
        if (channelId) invalidateChannelSnapshots(channelId);
        handleMessageDelete(payload);
        return;
    }
    const snap = snapshotForDelete(channelId, messageId);
    if (channelId) invalidateChannelSnapshots(channelId);
    handleMessageDelete(payload);
    if (snap && channelId && messageId) {
        // Microtask runs before paint: no visible flicker when the patch missed.
        queueMicrotask(() => {
            try {
                const Internal: any = getMessageStoreInternal();
                if (Internal.get?.(channelId)?.has?.(messageId)) return;
                reInjectDeletedLive(channelId, snap);
            } catch { }
        });
    }
}

function onFluxMessageDeleteBulk(payload: MessageDeleteBulkPayload) {
    const { channelId, ids } = payload;
    if (payload.mlDeleted) {
        if (channelId) invalidateChannelSnapshots(channelId);
        handleMessageDeleteBulk(payload);
        return;
    }
    const snaps = new Map<string, LoggedMessage>();
    for (const id of ids) {
        const snap = snapshotForDelete(channelId, id);
        if (snap) snaps.set(id, snap);
    }
    if (channelId) invalidateChannelSnapshots(channelId);
    handleMessageDeleteBulk(payload);
    if (snaps.size && channelId) {
        queueMicrotask(() => {
            try {
                const Internal: any = getMessageStoreInternal();
                const cache = Internal.get?.(channelId);
                for (const [id, snap] of snaps) {
                    try {
                        if (cache?.has?.(id)) continue;
                        reInjectDeletedLive(channelId, snap);
                    } catch { }
                }
            } catch { }
        });
    }
}

/** Set by start() when the part runs: the flux handlers below do nothing otherwise. */
let running = false;
const whenRunning = <P,>(fn: (payload: P) => unknown) => (payload: P) => { if (running) void fn(payload); };

/** Testcord's settingsAboutComponent buttons (without the MessageLoggerEnhanced imports), shown in Rivela's settings. */
export function MessageLogActions() {
    return (
        <div className={cl("actions")} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="vc-testcord-ml-btn" onClick={() => openLogs()}>Open logs</button>
            <button
                className="vc-testcord-ml-btn"
                onClick={() => void runMaintenanceNow()
                    .then(() => showToast("Message log maintenance completed.", Toasts.Type.SUCCESS))
                    .catch(() => showToast("Message log maintenance failed.", Toasts.Type.FAILURE))}
            >
                Run maintenance
            </button>
        </div>
    );
}

export const messageLog = definePart({
    commands: [
        {
            // Testcord's /testcordlogs
            name: "messagelogs",
            description: "Open the persistent message log.",
            inputType: ApplicationCommandInputType.BUILT_IN,
            options: [{
                name: "query",
                description: "Optional advanced search query.",
                type: ApplicationCommandOptionType.STRING
            }],
            execute(args) {
                openLogs(findOption(args, "query", ""));
            }
        }
    ],

    // Applied after the MessageLogger part's patches on the same modules, as in Testcord where
    // MessageLogger's patches came first (verified on the Discord bundle of 2026-10-27).
    // The record creation patch (".PREMIUM_REFERRAL&&(") is in ../eliminati/index.tsx, as one more
    // replacement of MessageLogger's patch on that module.
    // Left out:
    //  - "Using PollReferenceMessageContext without" / focusMessage (dont fetch messages for deleted
    //    logged messages when jumping): the string is gone from this Discord build and focusMessage is
    //    now called only after you finish editing your own message, so there is no jump to guard.
    //  - ".handleImageLoad)" (blob: videos stuck loading): Testcord applies it only when MessageLogger
    //    is off, and this part only runs with Rivela's deleted messages on, so it would never apply.
    patches: [
        // Keep deleted messages in the MessageStore cache so they stay visible live instead of disappearing after the dispatch
        {
            find: '"MessageStore"',
            replacement: [
                {
                    match: /MESSAGE_DELETE:function\((\i)\)\{/,
                    replace: "MESSAGE_DELETE:function($1){if($self.handleStoreDelete2($1))return;"
                },
                {
                    match: /MESSAGE_DELETE_BULK:function\((\i)\)\{/,
                    replace: "MESSAGE_DELETE_BULK:function($1){if($self.handleStoreDelete2($1,true))return;"
                }
            ]
        },
        // Anti-antilog: block nonce dedupe and preserve removed embeds/attachments (merged from AntiAntilog)
        {
            find: '"MessageStore"',
            replacement: [
                {
                    match: /(?<=MESSAGE_CREATE:function\((\i)\)\{)/,
                    replace: "$self.maybeStripAntilogNonce($1);"
                },
                {
                    match: /(?<=MESSAGE_UPDATE:function\((\i)\)\{)/,
                    replace: "$self.preserveRemovedMedia($1);"
                }
            ]
        },
        // Fix pagination for channels with many deleted logs (e.g. #pending with 165) — don't drop newer messages when fetching older batches
        {
            find: '"MessageStore"',
            replacement: {
                match: /if\((\i)\.hasMoreAfter\)return (\i);/,
                replace: "if(false&&$1.hasMoreAfter)return $2;"
            }
        },
        // Restore logged deleted/edited messages when a channel history is fetched
        {
            find: "_tryFetchMessagesCached",
            replacement: [
                {
                    match: /(?<=\.get\(\{url.{0,250}?\.then\()(\i)=>\(/,
                    replace: "async $1=>(await $self.processMessageFetch($1),"
                },
                {
                    match: /(?<=type:"LOAD_MESSAGES_SUCCESS",.{1,100})messages:(\i)/,
                    replace: "get messages(){return $self.mergeLoadedMessages($1,this)}"
                }
            ]
        },
        // only check for expired attachments if the message is not deleted
        {
            find: "refreshed_urls",
            replacement: {
                match: /\i\.attachments\.some\(\i\)\|\|\i\.embeds\.some/,
                replace: "!arguments[0].deleted && $&"
            }
        }
    ],

    processMessageFetch,
    mergeLoadedMessages,
    maybeStripAntilogNonce,
    preserveRemovedMedia,

    flux: {
        MESSAGE_CREATE: whenRunning(onFluxMessageCreate as (payload: MessageCreatePayload) => void),
        MESSAGE_UPDATE: whenRunning(onFluxMessageUpdate as (payload: MessageUpdatePayload) => void),
        MESSAGE_DELETE: whenRunning(onFluxMessageDelete as (payload: MessageDeletePayload) => void),
        MESSAGE_DELETE_BULK: whenRunning(onFluxMessageDeleteBulk as (payload: MessageDeleteBulkPayload) => void),
        CHANNEL_SELECT: whenRunning(handleChannelSelect as (payload: { channelId?: string; }) => void),
    },

    getDeleted(m1: any, m2: any) {
        const deleted = m2?.deleted ?? m1?.deleted;
        return settings.store.showDeletedMessages ? deleted : deleted != null ? false : deleted;
    },

    getEdited(m1: any, m2: any) {
        const clearedId = (m2 as any)?.id ?? (m1 as any)?.id;
        if (typeof clearedId === "string" && isEditHistoryTempCleared(clearedId)) return [];
        if (!settings.store.showEditHistory) return m2?.editHistory;
        const editHistory = m2?.editHistory ?? (m1?.editHistory?.length ? mapEditHistoryCached(m1.editHistory) : undefined);
        // On a fresh channel switch the store objects render before the async
        // edited-log load finishes, so fall back to the logger cache to avoid
        // a transient blank history.
        try {
            const id = (m2 as any)?.id ?? (m1 as any)?.id;
            if (typeof id === "string") {
                const cachedHist = getCachedLoggedMessage(id)?.editHistory;
                if (Array.isArray(cachedHist) && cachedHist.length > 0 && isHistoryNewer(cachedHist, editHistory)) {
                    return cachedHist;
                }
            }
        } catch { }
        return editHistory;
    },

    handleStoreDelete(cache: any, data: { channelId: string; id: string; ids?: string[]; mlDeleted?: boolean; }, isBulk: boolean) {
        try {
            if (cache == null || (!isBulk && !cache.has(data.id))) return cache;
            const EPHEMERAL = 64;
            const mutate = (id: string) => {
                const msg = cache.get(id);
                if (!msg) return;
                if (data.mlDeleted || (msg.flags & EPHEMERAL) === EPHEMERAL) {
                    cache = cache.remove(id);
                    return;
                }
                // Determine if this bot/ webhook message should be kept: reuse the same ignore logic as the logger.
                // hasCurrentUserMention check for ghost pings — keep them even if otherwise ignored
                let ghostPinged = false;
                try {
                    const currentUserId = UserStore.getCurrentUser()?.id;
                    if (currentUserId) {
                        ghostPinged = !!msg.mention_everyone || (Array.isArray(msg.mentions) && msg.mentions.some((m: any) => (m?.id ?? m) === currentUserId));
                    }
                } catch { }
                const ignored = shouldIgnore({
                    channelId: msg.channel_id ?? data.channelId,
                    authorId: msg.author?.id,
                    guildId: (msg as any).guild_id ?? (msg as any).guildId,
                    flags: msg.flags,
                    bot: msg.bot || msg.author?.bot,
                    ghostPinged,
                    webhookId: (msg as any).webhookId
                });
                if (ignored) {
                    cache = cache.remove(id);
                } else {
                    // Keep the message but mark its attachments/embeds as deleted so the UI tints it correctly.
                    cache = cache.update(id, (m: any) => {
                        let next = m.set("deleted", true);
                        try {
                            const atts = m.attachments;
                            if (Array.isArray(atts) || atts?.map) {
                                next = next.set("attachments", atts.map((a: any) => ((a.deleted = true), a)));
                                repointDeletedAttachments(data.channelId, id, next.attachments);
                            }
                        } catch { }
                        return next;
                    });
                }
            };
            if (isBulk) {
                for (const id of (data.ids ?? [])) mutate(id);
            } else {
                mutate(data.id);
            }
        } catch (e) {
            log.error("Error during handleStoreDelete", e);
        }
        return cache;
    },

    handleStoreDelete2(data: any, isBulk?: boolean) {
        try {
            const Internal: any = getMessageStoreInternal();
            const channelId = data.channelId ?? data.channel_id;
            const cache = Internal.get?.(channelId) ?? Internal.getOrCreate?.(channelId);
            if (!cache) return false;
            const singleId = data.id ?? data.messageId;
            const ids: string[] = isBulk ? (data.ids ?? []) : [singleId];
            if (!isBulk) {
                const present = typeof cache.has === "function" ? cache.has(singleId) : !!cache.get?.(singleId);
                if (!present) return false;
            }

            const EPHEMERAL = 64;
            // Keep all non-ephemeral, non-mlDeleted messages live (red) regardless of ignore settings.
            // This ensures pending applications (e.g. appy bot) stay visible when deleted on acceptance,
            // even if the user has ignoreBots/ignoreWebhooks enabled. Persistence to DB is still gated by shouldIgnore in the flux handler.
            let shouldKeepAny = false;
            for (const id of ids) {
                const msg = cache.get?.(id);
                if (!msg) continue;
                if (data.mlDeleted || (msg.flags & EPHEMERAL) === EPHEMERAL) continue;
                shouldKeepAny = true;
                break;
            }
            if (!shouldKeepAny) return false;

            let newCache: any = cache;
            for (const id of ids) {
                const msg = newCache.get?.(id);
                if (!msg) continue;
                if (data.mlDeleted || (msg.flags & EPHEMERAL) === EPHEMERAL) continue;
                try {
                    newCache = newCache.update(id, (m: any) => {
                        let next = m.set("deleted", true);
                        try {
                            const atts = m.attachments;
                            if (atts && typeof atts.map === "function") {
                                next = next.set("attachments", atts.map((a: any) => ((a.deleted = true), a)));
                                repointDeletedAttachments(channelId, id, next.attachments);
                            }
                        } catch { }
                        return next;
                    });
                } catch { }
            }
            if (newCache !== cache) {
                try { Internal.commit?.(newCache); } catch { try { (Internal as any).commit?.(newCache); } catch { } }
                return true;
            }
        } catch (e) {
            log.error("Error during handleStoreDelete2", e);
        }
        return false;
    },

    async start() {
        // the log of the old Rivela archive (rivela-deleted in the DataStore) goes into this database once
        void importOldArchive();

        // Testcord turns MessageLogger on and asks for a restart; here this part simply needs
        // Rivela's deleted messages part (its patches are gated on both switches)
        if (!settings.store.messageLog || !settings.store.deletedMessages) return;

        renderApi = await import("./render");

        if (settings.store.clearLogsOnRestart) {
            try {
                await clearAllLogs(true);
            } catch (e) {
                log.error("Failed to clear logs on restart", e);
            }
        }

        // Ensure a default attachment dir is cached for after-restart blob restores
        if (settings.store.saveImages) {
            void ensureDefaultDir().catch(() => { });
        }

        setupLoggerContextMenus();

        oldGetMessage = MessageStore.getMessage;
        MessageStore.getMessage = (channelId: string, messageId: string) => {
            // Respect temporary per-session hide of edit history (context menu → Delete History Temporary)
            // Must be checked before the cache lookup, because clearEditHistoryCache now keeps a
            // copy with empty history – we still want to hide the DB history.
            if (isEditHistoryTempCleared(messageId)) {
                const loggedMessageTmp = getCachedLoggedMessage(messageId);
                if (loggedMessageTmp?.deleted) {
                    // Deleted messages use hidden flag, not tempCleared – fall through to normal handling
                } else {
                    const latest = oldGetMessage!.call(MessageStore, channelId, messageId) as any;
                    // Discord's cached copy may still carry editHistory injected by
                    // processMessageFetch before the temp clear – strip it so the
                    // message renders without history.
                    if (latest?.editHistory?.length) {
                        try {
                            if (typeof latest.set === "function") return latest.set("editHistory", []);
                            return { ...latest, editHistory: [] };
                        } catch { }
                    }
                    return latest;
                }
            }

            const loggedMessage = getCachedLoggedMessage(messageId);

            if (!loggedMessage) {
                return oldGetMessage!.call(MessageStore, channelId, messageId);
            }

            if (loggedMessage.deleted && settings.store.showDeletedMessages) {
                void restoreAttachmentBlobs(loggedMessage.attachments).catch(() => { });
                return renderApi.messageJsonToMessageClass({ message: loggedMessage });
            }

            const latestMessage = oldGetMessage!.call(MessageStore, channelId, messageId) as any;

            // Reuse the cached merged object while the message hasn't been edited again
            const cachedMerge = mergedMessageCache.get(messageId);
            const latestEditTS = latestMessage?.editedTimestamp?.valueOf?.() ?? 0;
            if (cachedMerge && mergedEditTimestamps.get(messageId) === latestEditTS
                && !isHistoryNewer(loggedMessage.editHistory, cachedMerge.editHistory)
                && (!loggedMessage.deleted || cachedMerge.deleted)) {
                return renderApi.messageJsonToMessageClass({ message: cachedMerge });
            }

            const merged: any = { ...loggedMessage, ...(latestMessage ?? {}) } as unknown as LoggedMessage;
            // Preserve logger's edit history when Discord's fresh message has none (prevents flash-then-vanish on channel switch)
            if (Array.isArray((loggedMessage as any).editHistory) && (loggedMessage as any).editHistory.length) {
                const latestEH: any = (latestMessage as any)?.editHistory;
                if (!Array.isArray(latestEH) || latestEH.length === 0 || latestEH.length < (loggedMessage as any).editHistory.length) {
                    merged.editHistory = (loggedMessage as any).editHistory;
                }
            }
            if ((loggedMessage as any).deleted && !merged.deleted) merged.deleted = true;
            if ((loggedMessage as any).ghostPinged && !merged.ghostPinged) merged.ghostPinged = true;
            if ((loggedMessage as any).deletedTimestamp && !merged.deletedTimestamp) merged.deletedTimestamp = (loggedMessage as any).deletedTimestamp;

            // Anti-antilog: restore stripped media even after restart / stale MessageStore cache
            try {
                if (latestMessage) {
                    if (settings.store.preserveRemovedAttachments && Array.isArray(loggedMessage.attachments) && loggedMessage.attachments.length) {
                        const latestAtts: any[] = latestMessage.attachments ?? [];
                        if (!latestMessage.attachments || latestAtts.length < loggedMessage.attachments.length) {
                            const seen = new Set(latestAtts.map((a: any) => a?.id));
                            const loggedIds = new Set((loggedMessage.attachments as any[]).map((a: any) => a?.id));
                            // Replacement, not removal: a fresh attachment set means the old ones were
                            // swapped out — don't pile them back on.
                            const missing = latestAtts.some((a: any) => !loggedIds.has(a?.id))
                                ? []
                                : (loggedMessage.attachments as any[]).filter((a: any) => !seen.has(a?.id));
                            if (missing.length) {
                                void restoreAttachmentBlobs(missing as any).catch(() => { });
                                merged.attachments = latestAtts.length ? [...latestAtts, ...missing] : [...(loggedMessage.attachments as any[])];
                            } else if (!latestMessage.attachments) {
                                void restoreAttachmentBlobs(loggedMessage.attachments as any).catch(() => { });
                                merged.attachments = loggedMessage.attachments;
                            }
                        } else if ((merged.attachments as any[])?.some((a: any) => a?.path && !a?.blobUrl)) {
                            void restoreAttachmentBlobs(merged.attachments as any).catch(() => { });
                        }
                    }
                    // Only resurrect embeds if the message was actually edited/deleted (not for every
                    // auto-preview refresh). This prevents phantom embeds on non-edited messages.
                    const isEditedForEmbeds = !!(latestMessage?.editedTimestamp ?? (loggedMessage as any).editHistory?.length ?? (loggedMessage as any).deleted);
                    if (settings.store.preserveRemovedEmbeds && isEditedForEmbeds && Array.isArray(loggedMessage.embeds) && (loggedMessage.embeds as any[]).length) {
                        const latestEmbeds: any[] = latestMessage.embeds ?? [];
                        const oldEmbeds: any[] = loggedMessage.embeds as any[];
                        {
                            // If same URL but middle content (description/fields) stripped, restore it into latest embed instead of duplicating
                            const latestByUrl = new Map<string, any>();
                            for (const e of latestEmbeds) if (e?.url) latestByUrl.set(e.url, e);
                            let hasMergedMiddle = false;
                            for (const old of oldEmbeds) {
                                if (!old?.url) continue;
                                const match: any = latestByUrl.get(old.url);
                                if (!match) continue;
                                // Same rule as the live path: a bot that paginates or switches
                                // tabs sends a whole new embed under a reused url, and filling
                                // it from the previous page pins the old footer over the new one.
                                // Same rule as the live path: a bot that paginates or switches
                        // tabs sends a whole new embed under a reused url, and filling
                        // it from the previous page pins the old footer over the new one.
                        if (embedHasBody(match)) continue;
                                if (old.description && !match.description) { match.description = old.description; hasMergedMiddle = true; }
                                if (old.title && !match.title) { match.title = old.title; hasMergedMiddle = true; }
                                if (Array.isArray(old.fields) && old.fields.length && (!Array.isArray(match.fields) || !match.fields.length)) { match.fields = old.fields; hasMergedMiddle = true; }
                                if (old.author && !match.author) { match.author = old.author; hasMergedMiddle = true; }
                                if (old.footer?.text && !match.footer?.text) { match.footer = old.footer; hasMergedMiddle = true; }
                                if (old.provider && !match.provider) { match.provider = old.provider; hasMergedMiddle = true; }
                            }
                            const seen = new Set(latestEmbeds.map(embedFingerprint));
                            // Same rule as the live path: resurrect only on pure removal. A fresh
                            // embed set is a legitimate replacement, not a strip.
                            const loggedSeen = new Set(oldEmbeds.map(embedFingerprint));
                            const hasNewEmbeds = latestEmbeds.some((e: any) => !loggedSeen.has(embedFingerprint(e)));
                            const missing = hasNewEmbeds ? [] : oldEmbeds.filter((e: any) => !seen.has(embedFingerprint(e)));
                            // A resurrected embed can carry a timestamp that came back
                            // invalid from the database. Discord formats it with Intl,
                            // which throws "RangeError: Invalid time value" and takes the
                            // whole channel render down, so it is validated here rather
                            // than trusted.
                            if (missing.length) merged.embeds = withValidEmbedTimestamps(latestEmbeds.length ? [...latestEmbeds, ...missing] : [...oldEmbeds]);
                            else if (!latestMessage.embeds) merged.embeds = withValidEmbedTimestamps([...oldEmbeds]);
                            else if (hasMergedMiddle) merged.embeds = withValidEmbedTimestamps([...latestEmbeds]);
                        }
                        const SUPPRESS = 1 << 2;
                        const oldFlags = (loggedMessage as any).flags ?? 0;
                        const newFlags = latestMessage.flags ?? oldFlags;
                        if ((oldFlags & SUPPRESS) === 0 && (newFlags & SUPPRESS) !== 0) {
                            merged.flags = newFlags & ~SUPPRESS;
                            if (!merged.embeds || merged.embeds.length === 0) merged.embeds = oldEmbeds;
                        }
                    }
                    if (Array.isArray(merged.attachments) && merged.attachments.length) {
                        const needsBlob = (merged.attachments as any[]).some((a: any) => a?.path && !a?.blobUrl);
                        if (needsBlob) void restoreAttachmentBlobs(merged.attachments as any).catch(() => { });
                    }
                } else if (Array.isArray(merged.attachments) && merged.attachments.some((a: any) => a?.path)) {
                    void restoreAttachmentBlobs(merged.attachments as any).catch(() => { });
                }
            } catch { }

            mergedMessageCache.set(messageId, merged);
            mergedEditTimestamps.set(messageId, latestEditTS);
            renderApi.invalidateMessageClassCache(messageId);
            return renderApi.messageJsonToMessageClass({ message: merged as LoggedMessage });
        };

        startEngine();
        running = true;
    },

    stop() {
        running = false;
        removeLoggerContextMenus();
        stopEngine();
        if (oldGetMessage) {
            MessageStore.getMessage = oldGetMessage;
            oldGetMessage = null;
        }
        mergedMessageCache.clear();
        mergedEditTimestamps.clear();
        channelAllDeleted.clear();
        channelAllEdited.clear();
        channelSnapshotVersions.clear();
        channelFetchInFlight.clear();
        channelReloadInFlight.clear();
        channelDeleteLimit.clear();
        channelWebhookLimit.clear();
        for (const t of channelCacheTimeout.values()) clearTimeout(t);
        channelCacheTimeout.clear();
        lastChannelFetch.clear();
        try { clearTempClearedEdits(); } catch { }
    },
});
