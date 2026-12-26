/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The decisions of Focus and Recap, with no import from Discord or the engine: this file runs
 * as it is under tsx, which is how the schedule, the "is this message quiet" table and the
 * recap ranking are proven outside Discord.
 */

// ---- profiles ----------------------------------------------------------------

/** Minutes from midnight, local time. `from` after `to` means the range crosses midnight. */
export interface TimeRange {
    from: number;
    to: number;
}

export interface Schedule {
    on: boolean;
    /** 0 = Sunday ... 6 = Saturday, as Date.getDay(). The day a range starts on. */
    days: number[];
    ranges: TimeRange[];
}

export interface Profile {
    id: string;
    name: string;
    /** Every server is quiet, whatever `guilds` and `channels` say. */
    allServers: boolean;
    /** Every direct message and group is quiet, whatever `directs` says. */
    allDirect: boolean;
    guilds: string[];
    channels: string[];
    directs: string[];
    /** User ids that are never silenced. */
    people: string[];
    /** A message containing one of these is never silenced. */
    words: string[];
    schedule: Schedule;
}

/** Names of the three examples: shown translated as long as the user has not renamed them. */
export const STOCK_NAMES: Record<string, string> = {
    "stock-work": "Work",
    "stock-game": "Game",
    "stock-night": "Night"
};

export const isStockName = (p: Pick<Profile, "id" | "name">) => STOCK_NAMES[p.id] === p.name;

export function emptyProfile(id: string, name: string): Profile {
    return {
        id, name,
        allServers: false, allDirect: false,
        guilds: [], channels: [], directs: [],
        people: [], words: [],
        schedule: { on: false, days: [0, 1, 2, 3, 4, 5, 6], ranges: [{ from: 9 * 60, to: 18 * 60 }] }
    };
}

/** The examples a new user starts with: none is on, none has its schedule on. */
export function stockProfiles(): Profile[] {
    return [
        {
            ...emptyProfile("stock-work", STOCK_NAMES["stock-work"]),
            allServers: true,
            schedule: { on: false, days: [1, 2, 3, 4, 5], ranges: [{ from: 9 * 60, to: 13 * 60 }, { from: 14 * 60, to: 18 * 60 }] }
        },
        {
            ...emptyProfile("stock-game", STOCK_NAMES["stock-game"]),
            allServers: true, allDirect: true,
            schedule: { on: false, days: [0, 1, 2, 3, 4, 5, 6], ranges: [{ from: 21 * 60, to: 23 * 60 }] }
        },
        {
            ...emptyProfile("stock-night", STOCK_NAMES["stock-night"]),
            allServers: true, allDirect: true,
            schedule: { on: false, days: [0, 1, 2, 3, 4, 5, 6], ranges: [{ from: 23 * 60, to: 7 * 60 }] }
        }
    ];
}

const strings = (v: unknown): string[] => Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && x.length > 0))] : [];
const minute = (v: unknown) => typeof v === "number" && Number.isFinite(v) ? Math.min(1439, Math.max(0, Math.round(v))) : 0;

/** What was read from disk, made safe: a profile saved by an older version or damaged by hand still loads. */
export function sanitizeProfile(raw: any, fallbackId: string): Profile {
    const base = emptyProfile(typeof raw?.id === "string" && raw.id ? raw.id : fallbackId, typeof raw?.name === "string" ? raw.name.slice(0, 40) : "");
    const s = raw?.schedule ?? {};
    return {
        ...base,
        allServers: raw?.allServers === true,
        allDirect: raw?.allDirect === true,
        guilds: strings(raw?.guilds),
        channels: strings(raw?.channels),
        directs: strings(raw?.directs),
        people: strings(raw?.people),
        words: strings(raw?.words).map(w => w.trim()).filter(Boolean),
        schedule: {
            on: s.on === true,
            days: Array.isArray(s.days) ? [...new Set<number>(s.days.filter((d: unknown) => Number.isInteger(d) && (d as number) >= 0 && (d as number) <= 6))].sort() : base.schedule.days,
            ranges: Array.isArray(s.ranges) ? s.ranges.slice(0, 8).map((r: any) => ({ from: minute(r?.from), to: minute(r?.to) })) : base.schedule.ranges
        }
    };
}

// ---- schedule ----------------------------------------------------------------

/**
 * Is the schedule on at this moment. A range belongs to the day it starts on: Friday 23:00-07:00
 * covers Saturday until 07:00 even when Saturday is not ticked. `from` equal to `to` is the whole day.
 */
export function scheduleActiveAt(schedule: Schedule, at: Date): boolean {
    if (!schedule.on || !schedule.days.length) return false;
    const now = at.getHours() * 60 + at.getMinutes();
    const today = at.getDay();
    const yesterday = (today + 6) % 7;

    return schedule.ranges.some(({ from, to }) => {
        if (from === to) return schedule.days.includes(today);
        if (from < to) return schedule.days.includes(today) && now >= from && now < to;
        return (schedule.days.includes(today) && now >= from) || (schedule.days.includes(yesterday) && now < to);
    });
}

/** The profile the schedules ask for right now: the first in the list whose schedule is on. */
export function scheduledProfileId(profiles: Profile[], at: Date): string | null {
    return profiles.find(p => scheduleActiveAt(p.schedule, at))?.id ?? null;
}

export interface FocusSwitch {
    activeId: string | null;
    /** Who turned the active profile on. */
    source: "manual" | "schedule" | null;
    /** What the schedules asked for the last time we looked. */
    lastScheduledId: string | null;
}

/**
 * The schedule acts only when what it asks for changes, never on every tick: so a profile the user
 * turns off inside its hours stays off until the next range begins, and one turned on by hand is
 * not ended by a schedule that did not start it.
 */
export function applySchedule(state: FocusSwitch, scheduledId: string | null): FocusSwitch {
    if (scheduledId === state.lastScheduledId) return state;
    if (scheduledId) return { activeId: scheduledId, source: "schedule", lastScheduledId: scheduledId };
    const endsActive = state.source === "schedule" && state.activeId === state.lastScheduledId;
    return endsActive
        ? { activeId: null, source: null, lastScheduledId: null }
        : { ...state, lastScheduledId: null };
}

// ---- is this message quiet -----------------------------------------------------

export interface MessageFacts {
    channelId: string;
    /** Parent channel of a thread or forum post. */
    parentId?: string | null;
    guildId?: string | null;
    /** A direct message or a group. */
    direct: boolean;
    authorId: string;
    content: string;
}

export type Verdict =
    /** no profile is on */
    | "off"
    /** the profile does not list this chat */
    | "not-listed"
    | "through-person"
    | "through-word"
    | "quiet";

const WORD_CHAR = /[\p{L}\p{N}_]/u;
const LATIN_EDGE = /^[\p{Script=Latin}\p{N}]$/u;

/**
 * Whole words for words that start or end with a Latin letter or a digit ("ok" does not match
 * "book"); plain containment otherwise, since Chinese or Japanese text has no spaces between words.
 */
export function containsWord(content: string, word: string): boolean {
    const text = content.toLocaleLowerCase();
    const w = word.trim().toLocaleLowerCase();
    if (!w) return false;

    const first = [...w][0], last = [...w].at(-1)!;
    for (let i = text.indexOf(w); i !== -1; i = text.indexOf(w, i + 1)) {
        const before = [...text.slice(0, i)].at(-1);
        const after = [...text.slice(i + w.length)][0];
        const cutBefore = LATIN_EDGE.test(first) && before !== undefined && WORD_CHAR.test(before);
        const cutAfter = LATIN_EDGE.test(last) && after !== undefined && WORD_CHAR.test(after);
        if (!cutBefore && !cutAfter) return true;
    }
    return false;
}

export function chatIsListed(profile: Profile, m: Pick<MessageFacts, "channelId" | "parentId" | "guildId" | "direct">): boolean {
    if (m.direct) return profile.allDirect || profile.directs.includes(m.channelId);
    return profile.allServers
        || (!!m.guildId && profile.guilds.includes(m.guildId))
        || profile.channels.includes(m.channelId)
        || (!!m.parentId && profile.channels.includes(m.parentId));
}

export function judge(profile: Profile | null | undefined, m: MessageFacts): Verdict {
    if (!profile) return "off";
    if (!chatIsListed(profile, m)) return "not-listed";
    if (profile.people.includes(m.authorId)) return "through-person";
    if (profile.words.some(w => containsWord(m.content, w))) return "through-word";
    return "quiet";
}

// ---- recap -------------------------------------------------------------------

/** One message as the tally keeps it. */
export interface Line {
    id: string;
    channelId: string;
    guildId: string | null;
    authorId: string;
    author: string;
    excerpt: string;
    ts: number;
    /** Mentions the user by name. */
    mention: boolean;
    /** Answers one of the user's messages. */
    reply: boolean;
    direct: boolean;
}

export interface ChatGroup {
    channelId: string;
    guildId: string | null;
    /** Messages since the start of the period; 0 when only Discord's unread marker is known. */
    count: number;
    reactions: number;
    lastTs: number;
    /** First lines of the period, oldest first. */
    lines: Line[];
}

export interface SilencedChat {
    count: number;
    firstId: string;
    guildId: string | null;
}

export interface SilencedRow extends SilencedChat {
    channelId: string;
}

export interface RecapInput {
    since: number;
    /** Every message kept by the tally, any order. */
    lines: Line[];
    /** One entry per reaction seen. */
    reactions: Array<{ channelId: string; ts: number; }>;
    /** Messages per channel since the start of the period, when the tally counted more than the lines it kept. */
    counts: Record<string, number>;
    /** People on any always-through list. */
    through: string[];
    /** Direct messages and groups Discord marks unread right now. */
    unreadDirects: string[];
    /** Server channels the user actually uses. */
    isUsed(channelId: string): boolean;
    silenced: Record<string, SilencedChat>;
}

export interface Recap {
    mentions: Line[];
    directs: ChatGroup[];
    through: Line[];
    lively: ChatGroup[];
    silenced: SilencedRow[];
    /** For the small notice. */
    totals: { mentions: number; chats: number; silenced: number; };
}

export const RECAP_LIMITS = {
    mentions: 40,
    through: 30,
    lively: 6,
    linesPerChat: 3,
    /** A server channel with fewer messages than this is not a conversation. */
    livelyMin: 3
};

function group(lines: Line[], reactions: RecapInput["reactions"], counts: Record<string, number>): Map<string, ChatGroup> {
    const groups = new Map<string, ChatGroup>();
    for (const l of lines) {
        let g = groups.get(l.channelId);
        if (!g) groups.set(l.channelId, g = { channelId: l.channelId, guildId: l.guildId, count: 0, reactions: 0, lastTs: 0, lines: [] });
        g.count++;
        g.lastTs = Math.max(g.lastTs, l.ts);
        if (g.lines.length < RECAP_LIMITS.linesPerChat) g.lines.push(l);
    }
    for (const r of reactions) {
        const g = groups.get(r.channelId);
        if (g) g.reactions++;
    }
    for (const g of groups.values()) g.count = Math.max(g.count, counts[g.channelId] ?? 0);
    return groups;
}

/**
 * The recap, in the order it is shown. A message appears once: under mentions and replies if it is
 * one, else inside its direct chat, else under the always-through people.
 */
export function buildRecap(input: RecapInput): Recap {
    const lines = input.lines.filter(l => l.ts >= input.since).sort((a, b) => a.ts - b.ts);
    const reactions = input.reactions.filter(r => r.ts >= input.since);
    const groups = group(lines, reactions, input.counts);

    const allMentions = lines.filter(l => l.mention || l.reply);
    const mentions = allMentions.slice(-RECAP_LIMITS.mentions).reverse();
    const used = new Set(allMentions.map(l => l.id));

    const unread = new Set(input.unreadDirects);
    const directs: ChatGroup[] = input.unreadDirects
        .map(id => groups.get(id) ?? { channelId: id, guildId: null, count: 0, reactions: 0, lastTs: 0, lines: [] })
        .sort((a, b) => b.lastTs - a.lastTs);

    const throughSet = new Set(input.through);
    const through = lines
        .filter(l => throughSet.has(l.authorId) && !used.has(l.id) && !(l.direct && unread.has(l.channelId)))
        .slice(-RECAP_LIMITS.through)
        .reverse();

    const candidates = [...groups.values()].filter(g => g.guildId !== null && g.count >= RECAP_LIMITS.livelyMin && input.isUsed(g.channelId));
    const lively = candidates
        .sort((a, b) => (b.count + b.reactions) - (a.count + a.reactions) || b.lastTs - a.lastTs)
        .slice(0, RECAP_LIMITS.lively);

    const silenced = Object.entries(input.silenced)
        .map(([channelId, s]) => ({ channelId, ...s }))
        .filter(s => s.count > 0)
        .sort((a, b) => b.count - a.count);

    const newsChats = new Set<string>(input.unreadDirects);
    for (const g of groups.values()) if (g.guildId !== null && input.isUsed(g.channelId)) newsChats.add(g.channelId);

    return {
        mentions, directs, through, lively, silenced,
        totals: {
            mentions: allMentions.length,
            chats: newsChats.size,
            silenced: silenced.reduce((n, s) => n + s.count, 0)
        }
    };
}

// ---- away ----------------------------------------------------------------------

export interface Presence {
    /** Discord is not the active window. */
    blurred: boolean;
    /** The PC has been idle long enough for Discord to say so. */
    idle: boolean;
    /** Since when the user is away; null while he is here. */
    awaySince: number | null;
}

export type PresenceEvent =
    | { type: "blur"; at: number; }
    | { type: "focus"; at: number; }
    | { type: "idle"; at: number; since?: number; }
    | { type: "active"; at: number; };

/**
 * Away = Discord not focused or the PC idle. Back = focused and not idle. Returns the new state and,
 * when the user has just come back, how long he was away and since when.
 */
export function presenceStep(p: Presence, e: PresenceEvent): { next: Presence; back?: { since: number; awayMs: number; }; } {
    const next = { ...p };
    if (e.type === "blur") next.blurred = true;
    if (e.type === "focus") next.blurred = false;
    if (e.type === "idle") next.idle = true;
    if (e.type === "active") next.idle = false;

    if (next.blurred || next.idle) {
        // Discord reports idle minutes late, with the moment the PC was last used
        const start = e.type === "idle" && e.since !== undefined ? Math.min(e.since, e.at) : e.at;
        next.awaySince = p.awaySince === null ? start : Math.min(p.awaySince, start);
        return { next };
    }
    next.awaySince = null;
    return p.awaySince === null ? { next } : { next, back: { since: p.awaySince, awayMs: e.at - p.awaySince } };
}

// ---- text ----------------------------------------------------------------------

/** One line of a message: whitespace collapsed, cut at `max` characters. */
export function excerpt(content: string, max = 140): string {
    const flat = content.replace(/\s+/g, " ").trim();
    return flat.length > max ? flat.slice(0, max - 1).trimEnd() + "…" : flat;
}

/** "45 min", "2 h", "3 d": one unit, so every language needs one rule per unit and no plural. */
export function formatDuration(ms: number): string {
    const minutes = Math.max(1, Math.round(ms / 60_000));
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.round(minutes / 60);
    if (hours < 48) return `${hours} h`;
    return `${Math.round(hours / 24)} d`;
}

export function formatClock(minutes: number): string {
    return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

export function parseClock(text: string): number | null {
    const m = /^(\d{1,2}):(\d{2})$/.exec(text.trim());
    if (!m) return null;
    const h = Number(m[1]), min = Number(m[2]);
    return h < 24 && min < 60 ? h * 60 + min : null;
}
