/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * What Recap knows, without one request to Discord:
 *  - while Discord is open, a capped tally in memory fed by the Flux message events;
 *  - for the time Discord was closed, only what Discord's own stores hold: unread markers and
 *    mention counts.
 * It also follows whether the user is here (window focus, Discord's idle event) and shows the
 * small notice when he comes back.
 */

import * as DataStore from "@api/DataStore";
import { currentNotice, noticesQueue, popNotice, showNotice } from "@api/Notices";
import { ChannelStore, GuildChannelStore, GuildStore, React, ReadStateStore, RelationshipStore, SnowflakeUtils, UserGuildSettingsStore, UserStore } from "@webpack/common";

import { buildRecap, excerpt, formatDuration, isStockName, Line, Presence, PresenceEvent, presenceStep, Recap, RECAP_LIMITS } from "../logic";
import { EndedSession, getActive, getLastSession, getSilenced, isThroughPerson, onProfileEnd, throughPeople } from "../profiles";
import { settings } from "../settings";

const KEY_LAST_SEEN = "focus-last-seen";

/** Lines with their text: the ones that matter (direct, mention, reply, always-through) and the rest. */
const MAX_PRIORITY = 400;
const MAX_CHATTER = 1500;
/** Channel and time only, to count the messages of a busy channel past the lines kept. */
const MAX_STAMPS = 20_000;
const MAX_REACTIONS = 4000;
/** A server channel counts as used if it was read in the last 30 days. */
const USED_WITHIN = 30 * 24 * 60 * 60_000;

interface Stamp { channelId: string; ts: number; }

let priority: Line[] = [];
let chatter: Line[] = [];
let stamps: Stamp[] = [];
let reactions: Stamp[] = [];
/** Channels the user wrote in during this session. */
const written = new Set<string>();

let running = false;
let sessionStart = 0;
let periodStart = 0;
/** The period begins when Discord started: before that there are only counts. */
let includesClosed = true;
/** When Discord was last seen open before this session. */
let closedSince: number | null = null;
let startupDone = false;
let presence: Presence = { blurred: false, idle: false, awaySince: null };

let openPanel: () => void = () => { };
let lastSeenTimer: ReturnType<typeof setInterval> | undefined;
let startupTimer: ReturnType<typeof setTimeout> | undefined;
let removeEndListener: (() => void) | undefined;

function trim<T>(list: T[], max: number) {
    // in chunks: shifting one element off a long array on every message would cost more
    if (list.length > max + 200) list.splice(0, list.length - max);
}

/** Message text with <@id>, <#id> and custom emoji made readable (as Anteprima's pop-up does). */
function readable(content: string) {
    return content
        .replace(/<@!?(\d+)>/g, (m, id) => {
            const u = UserStore.getUser(id);
            return u ? "@" + (u.globalName || u.username) : m;
        })
        .replace(/<#(\d+)>/g, (m, id) => {
            const c = ChannelStore.getChannel(id);
            return c ? "#" + c.name : m;
        })
        .replace(/<a?(:\w+:)\d+>/g, "$1");
}

// ---- the tally -----------------------------------------------------------------

export function onMessageCreate({ message, optimistic }: { message: any; optimistic?: boolean; }) {
    if (!running || optimistic || !message?.author || !settings.store.recap) return;
    const me = UserStore.getCurrentUser();
    if (!me) return;
    if (message.author.id === me.id) {
        written.add(message.channel_id);
        return;
    }

    const channel = ChannelStore.getChannel(message.channel_id);
    if (!channel) return;
    // joins, pins, boosts: nothing was said
    if (!message.content && !message.attachments?.length && !message.embeds?.length && !message.sticker_items?.length) return;
    if (RelationshipStore.isBlocked(message.author.id)) return;

    const direct = channel.isPrivate();
    // the flux payload is the raw API object: mentions as user objects, the replied message inline
    const mention = !!message.mentions?.some((u: any) => (u.id ?? u) === me.id);
    const reply = message.referenced_message?.author?.id === me.id;
    const important = mention || reply || isThroughPerson(message.author.id);

    const muted = direct
        ? UserGuildSettingsStore.isChannelMuted(null!, channel.id)
        : UserGuildSettingsStore.isGuildOrCategoryOrChannelMuted(channel.guild_id, channel.id);
    if (muted && !important) return;

    const ts = Date.now();
    const line: Line = {
        id: message.id,
        channelId: channel.id,
        guildId: channel.guild_id ?? null,
        authorId: message.author.id,
        author: RelationshipStore.getNickname(message.author.id) || message.author.global_name || message.author.username || "",
        excerpt: excerpt(readable(message.content ?? "")),
        ts, mention, reply, direct
    };

    if (important || direct) {
        priority.push(line);
        trim(priority, MAX_PRIORITY);
    } else {
        chatter.push(line);
        trim(chatter, MAX_CHATTER);
    }
    stamps.push({ channelId: channel.id, ts });
    trim(stamps, MAX_STAMPS);
}

export function onReactionAdd({ channelId }: { channelId?: string; }) {
    if (!running || !channelId || !settings.store.recap) return;
    reactions.push({ channelId, ts: Date.now() });
    trim(reactions, MAX_REACTIONS);
}

/** A new period: what came before it is of no use any more. */
function startPeriod(since: number) {
    periodStart = Math.max(since, sessionStart);
    includesClosed = periodStart === sessionStart;
    priority = priority.filter(l => l.ts >= periodStart);
    chatter = chatter.filter(l => l.ts >= periodStart);
    stamps = stamps.filter(s => s.ts >= periodStart);
    reactions = reactions.filter(s => s.ts >= periodStart);
}

// ---- what Discord's stores know ------------------------------------------------

function isUsed(channelId: string): boolean {
    if (written.has(channelId)) return true;
    try {
        const channel = ChannelStore.getChannel(channelId);
        if (!channel?.guild_id) return false;
        if (UserGuildSettingsStore.isGuildOrCategoryOrChannelMuted(channel.guild_id, channelId)) return false;
        const ack = ReadStateStore.ackMessageId(channelId);
        return !!ack && Date.now() - SnowflakeUtils.extractTimestamp(ack) < USED_WITHIN;
    } catch {
        return false;
    }
}

function unreadDirects(): string[] {
    return ChannelStore.getSortedPrivateChannels()
        .filter(c => ReadStateStore.hasUnread(c.id) && !UserGuildSettingsStore.isChannelMuted(null!, c.id))
        .map(c => c.id);
}

/** A chat known only by a number: Discord's count, no message text. */
export interface CountRow {
    channelId: string;
    guildId: string | null;
    count: number;
    /** The oldest unread message, when Discord knows it. */
    jumpId: string | null;
}

/** Mentions Discord counts and the tally has no message for: Discord was closed, or it was @everyone or a role. */
function otherMentions(known: Line[]): CountRow[] {
    const mine = new Map<string, number>();
    for (const l of known) mine.set(l.channelId, (mine.get(l.channelId) ?? 0) + 1);

    const rows: CountRow[] = [];
    for (const channelId of ReadStateStore.getMentionChannelIds()) {
        const channel = ChannelStore.getChannel(channelId);
        // in a direct chat every unread message counts as a mention: those are the next section
        if (!channel?.guild_id) continue;
        const count = ReadStateStore.getMentionCount(channelId) - (mine.get(channelId) ?? 0);
        if (count > 0) rows.push({ channelId, guildId: channel.guild_id, count, jumpId: ReadStateStore.getOldestUnreadMessageId(channelId) });
    }
    return rows.sort((a, b) => b.count - a.count).slice(0, 20);
}

/** Used server channels Discord marks unread, for the time it was closed. */
function unreadChannels(skip: Set<string>): CountRow[] {
    const rows: CountRow[] = [];
    for (const guildId of Object.keys(GuildStore.getGuilds())) {
        if (UserGuildSettingsStore.isMuted(guildId)) continue;
        for (const channelId of GuildChannelStore.getSelectableChannelIds(guildId)) {
            if (skip.has(channelId) || !ReadStateStore.hasUnread(channelId) || !isUsed(channelId)) continue;
            rows.push({ channelId, guildId, count: ReadStateStore.getUnreadCount(channelId), jumpId: ReadStateStore.getOldestUnreadMessageId(channelId) });
        }
    }
    return rows.sort((a, b) => b.count - a.count).slice(0, RECAP_LIMITS.lively);
}

// ---- the recap -----------------------------------------------------------------

export interface RecapView {
    since: number;
    includesClosed: boolean;
    closedSince: number | null;
    recap: Recap;
    otherMentions: CountRow[];
    unreadChannels: CountRow[];
    /** Whose count the last section shows. */
    silencedBy: { name: string; stock: boolean; on: boolean; } | null;
}

function silencedNow(): { silenced: ReturnType<typeof getSilenced>; by: RecapView["silencedBy"]; } {
    const active = getActive();
    if (active) return { silenced: getSilenced(), by: { name: active.name, stock: isStockName(active), on: true } };
    const last = getLastSession();
    if (last && last.until >= periodStart) return { silenced: last.silenced, by: { name: last.name, stock: isStockName({ id: last.profileId, name: last.name }), on: false } };
    return { silenced: {}, by: null };
}

function tallyRecap(): { recap: Recap; by: RecapView["silencedBy"]; } {
    const { silenced, by } = silencedNow();
    const counts: Record<string, number> = {};
    for (const s of stamps) if (s.ts >= periodStart) counts[s.channelId] = (counts[s.channelId] ?? 0) + 1;

    const recap = buildRecap({
        since: periodStart,
        lines: [...priority, ...chatter],
        reactions,
        counts,
        through: throughPeople(),
        unreadDirects: unreadDirects(),
        isUsed,
        silenced
    });
    return { recap, by };
}

/** The recap of the current period, read now. */
export function currentRecap(): RecapView {
    const { recap, by } = tallyRecap();
    const shown = new Set(recap.lively.map(g => g.channelId));
    return {
        since: periodStart,
        includesClosed,
        closedSince,
        recap,
        otherMentions: otherMentions(recap.mentions),
        unreadChannels: includesClosed ? unreadChannels(shown) : [],
        silencedBy: by
    };
}

// ---- the small notice ----------------------------------------------------------

function offerCallback() {
    void popNotice();
    openPanel();
}

const offerPending = () => currentNotice?.callback === offerCallback || noticesQueue.some(n => n.callback === offerCallback);

/** Takes our notice away, shown or still waiting. Called when the panel opens and when the plugin stops. */
export function removeOffer() {
    for (let i = noticesQueue.length - 1; i >= 0; i--) if (noticesQueue[i].callback === offerCallback) noticesQueue.splice(i, 1);
    if (currentNotice?.callback === offerCallback) void popNotice();
}

function showOffer(text: string) {
    removeOffer();
    // a "tc-" class puts the text inside what the Lingua plugin translates
    showNotice({
        message: React.createElement("span", { className: "tc-focus-notice" }, text),
        buttonText: React.createElement("span", { className: "tc-focus-notice" }, "Open recap"),
        callback: offerCallback
    });
}

function offerAway(since: number, awayMs: number) {
    if (!settings.store.recap) return;
    // a notice nobody answered keeps its period: the new one covers both absences
    if (!offerPending()) startPeriod(since);
    const { totals } = tallyRecap().recap;
    if (totals.mentions + totals.chats + totals.silenced === 0) return;
    showOffer(`You were away ${formatDuration(awayMs)}. Mentions: ${totals.mentions} · Chats with news: ${totals.chats}`);
}

function offerAfterFocus(session: EndedSession) {
    if (!running || !settings.store.recap) return;
    const chats = Object.values(session.silenced).filter(s => s.count > 0);
    const messages = chats.reduce((n, s) => n + s.count, 0);
    if (!messages) return;
    if (!offerPending()) startPeriod(Math.max(periodStart, session.since));
    showOffer(`Focus was on for ${formatDuration(session.until - session.since)}. Messages silenced: ${messages} · Chats: ${chats.length}`);
}

function offerAtStart() {
    if (!running || !settings.store.recap || !settings.store.recapOnStart || offerPending()) return;
    let mentions = 0;
    for (const channelId of ReadStateStore.getMentionChannelIds()) {
        if (ChannelStore.getChannel(channelId)?.guild_id) mentions += ReadStateStore.getMentionCount(channelId);
    }
    const chats = unreadDirects().length;
    if (mentions + chats === 0) return;
    const numbers = `Mentions: ${mentions} · Chats with news: ${chats}`;
    showOffer(closedSince
        ? `Discord was closed for ${formatDuration(sessionStart - closedSince)}. ${numbers}`
        : `While Discord was closed. ${numbers}`);
}

// ---- here or away --------------------------------------------------------------

function step(event: PresenceEvent) {
    const { next, back } = presenceStep(presence, event);
    presence = next;
    if (back && back.awayMs >= Math.max(1, Number(settings.store.recapThreshold) || 30) * 60_000) {
        try {
            offerAway(back.since, back.awayMs);
        } catch { /* stores not ready: no notice this time */ }
    }
}

const onBlur = () => step({ type: "blur", at: Date.now() });
const onFocus = () => step({ type: "focus", at: Date.now() });

export function onIdle({ idle, idleSince }: { idle?: boolean; idleSince?: number; }) {
    if (!running) return;
    step(idle ? { type: "idle", at: Date.now(), since: typeof idleSince === "number" ? idleSince : undefined } : { type: "active", at: Date.now() });
}

export function onConnectionOpen() {
    // reconnections fire this again
    if (!running || startupDone) return;
    startupDone = true;
    // the read states settle a moment after the connection opens
    startupTimer = setTimeout(() => {
        try {
            offerAtStart();
        } catch { /* stores not ready: no notice this time */ }
    }, 8000);
}

export function startRecap(open: () => void) {
    running = true;
    openPanel = open;
    sessionStart = periodStart = Date.now();
    includesClosed = true;
    startupDone = false;

    const blurred = !document.hasFocus();
    presence = { blurred, idle: false, awaySince: blurred ? sessionStart : null };
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);

    void DataStore.get(KEY_LAST_SEEN).then(v => {
        closedSince = typeof v === "number" && v < sessionStart ? v : null;
        if (!running) return;
        // from here on the stored time is this session's
        void DataStore.set(KEY_LAST_SEEN, Date.now());
        lastSeenTimer = setInterval(() => void DataStore.set(KEY_LAST_SEEN, Date.now()), 120_000);
    });

    removeEndListener = onProfileEnd(offerAfterFocus);
}

export function stopRecap() {
    running = false;
    window.removeEventListener("blur", onBlur);
    window.removeEventListener("focus", onFocus);
    clearInterval(lastSeenTimer);
    clearTimeout(startupTimer);
    lastSeenTimer = startupTimer = undefined;
    removeEndListener?.();
    removeEndListener = undefined;
    removeOffer();
    priority = [];
    chatter = [];
    stamps = [];
    reactions = [];
    written.clear();
    closedSince = null;
    openPanel = () => { };
}
