/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The profiles, which one is on, and what it has silenced so far. Kept in DataStore:
 *  - "focus-profiles": the list
 *  - "focus-state": the profile that is on, who turned it on, the per-chat count of silenced messages
 */

import * as DataStore from "@api/DataStore";
import { useForceUpdater } from "@utils/react";
import { useEffect } from "@webpack/common";

import { applySchedule, FocusSwitch, Profile, sanitizeProfile, scheduledProfileId, SilencedChat, stockProfiles } from "./logic";

const KEY_PROFILES = "focus-profiles";
const KEY_STATE = "focus-state";

interface FocusState extends FocusSwitch {
    /** When the active profile was turned on. */
    since: number;
    /** The profile the keybind turns back on. */
    lastUsedId: string | null;
    silenced: Record<string, SilencedChat>;
}

/** A profile that has ended, kept so the recap can still say what it silenced. */
export interface EndedSession {
    name: string;
    profileId: string;
    since: number;
    until: number;
    silenced: Record<string, SilencedChat>;
}

const blankState = (): FocusState => ({ activeId: null, source: null, lastScheduledId: null, since: 0, lastUsedId: null, silenced: {} });

let profiles: Profile[] = stockProfiles();
let state: FocusState = blankState();
let lastSession: EndedSession | null = null;
let loading: Promise<void> | null = null;
let loaded = false;
/** False while the plugin is stopped: the saved profile stays saved, but nothing is silenced. */
let running = false;

const listeners = new Set<() => void>();
const endListeners = new Set<(session: EndedSession) => void>();
let saveTimer: ReturnType<typeof setTimeout> | undefined;
let scheduleTimer: ReturnType<typeof setInterval> | undefined;

/** Ids of the last messages counted: Discord and the Anteprima pop-up both ask about the same message. */
const counted: string[] = [];

function emit() {
    for (const l of listeners) l();
}

function saveStateSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => void DataStore.set(KEY_STATE, state), 3000);
}

export const getProfiles = () => profiles;
export const getActive = (): Profile | null => running && state.activeId ? profiles.find(p => p.id === state.activeId) ?? null : null;
export const getActiveSince = () => state.since;
export const getSilenced = () => state.silenced;
export const getLastSession = () => lastSession;
export const silencedTotal = () => Object.values(state.silenced).reduce((n, s) => n + s.count, 0);

/** Every person on an always-through list, whatever the profile. */
export function throughPeople(): string[] {
    return [...new Set(profiles.flatMap(p => p.people))];
}

export const isThroughPerson = (userId: string) => profiles.some(p => p.people.includes(userId));

/** Called when a profile ends with what it silenced. Returns the function that removes the listener. */
export function onProfileEnd(listener: (session: EndedSession) => void) {
    endListeners.add(listener);
    return () => void endListeners.delete(listener);
}

function switchTo(next: FocusSwitch) {
    const previous = getActive();
    const changed = next.activeId !== state.activeId;

    if (changed && previous) {
        lastSession = { name: previous.name, profileId: previous.id, since: state.since, until: Date.now(), silenced: state.silenced };
    }
    state = { ...state, ...next };
    if (changed) {
        state.since = next.activeId ? Date.now() : 0;
        state.silenced = {};
        counted.length = 0;
        if (next.activeId) state.lastUsedId = next.activeId;
    }
    void DataStore.set(KEY_STATE, state);
    emit();
    if (changed && previous && lastSession) for (const l of endListeners) l(lastSession);
}

/** Turns a profile on by hand, or Focus off with null. */
export function setActive(id: string | null) {
    if (id !== null && !profiles.some(p => p.id === id)) return;
    if (id === state.activeId) return;
    switchTo({ activeId: id, source: id ? "manual" : null, lastScheduledId: state.lastScheduledId });
}

/** The keybind: off if a profile is on, else the profile used last (the first one the first time). */
export function toggleLast(): Profile | null {
    if (state.activeId) {
        setActive(null);
        return null;
    }
    const target = profiles.find(p => p.id === state.lastUsedId) ?? profiles[0];
    if (target) setActive(target.id);
    return getActive();
}

export function checkSchedule() {
    const next = applySchedule(state, scheduledProfileId(profiles, new Date()));
    if (next !== state) switchTo(next);
}

export function saveProfiles(next: Profile[]) {
    profiles = next.map((p, i) => sanitizeProfile(p, `profile-${Date.now()}-${i}`));
    void DataStore.set(KEY_PROFILES, profiles);
    // the active profile may have been deleted
    if (state.activeId && !profiles.some(p => p.id === state.activeId)) switchTo({ activeId: null, source: null, lastScheduledId: state.lastScheduledId });
    else emit();
    checkSchedule();
}

export function noteSilenced(messageId: string, channelId: string, guildId: string | null) {
    if (counted.includes(messageId)) return;
    counted.push(messageId);
    if (counted.length > 200) counted.shift();

    const chat = state.silenced[channelId];
    if (chat) chat.count++;
    else state.silenced[channelId] = { count: 1, firstId: messageId, guildId };
    saveStateSoon();
    emit();
}

/** Reads profiles and state from disk once. The settings panel calls it too: it can open while the plugin is off. */
export function ensureLoaded(): Promise<void> {
    return loading ??= (async () => {
        const [savedProfiles, savedState] = await Promise.all([DataStore.get(KEY_PROFILES), DataStore.get(KEY_STATE)]);
        if (Array.isArray(savedProfiles)) profiles = savedProfiles.map((p, i) => sanitizeProfile(p, `profile-${i}`));
        if (savedState && typeof savedState === "object") {
            state = { ...blankState(), ...savedState, silenced: { ...savedState.silenced } };
            if (state.activeId && !profiles.some(p => p.id === state.activeId)) state = { ...state, activeId: null, source: null, silenced: {} };
        }
        loaded = true;
        emit();
    })();
}

export async function startProfiles() {
    running = true;
    await ensureLoaded();
    if (!running) return;
    emit();
    checkSchedule();
    clearInterval(scheduleTimer);
    scheduleTimer = setInterval(checkSchedule, 20_000);
}

export function stopProfiles() {
    running = false;
    clearInterval(scheduleTimer);
    scheduleTimer = undefined;
    if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = undefined;
        if (loaded) void DataStore.set(KEY_STATE, state);
    }
    emit();
}

/** Re-renders the component on every change of the profiles or of the active one. */
export function useFocus() {
    const update = useForceUpdater();
    useEffect(() => {
        listeners.add(update);
        return () => void listeners.delete(update);
    }, []);
    return { profiles, active: getActive(), silenced: silencedTotal(), loaded };
}
