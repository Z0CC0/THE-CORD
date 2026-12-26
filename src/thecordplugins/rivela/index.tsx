/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Rivela: shows what Discord hides or forgets. Four Vencord plugins
 * (GPL-3.0-or-later, commit 443688b) and two Testcord plugins merged in one,
 * each behind its own switch:
 *  - eliminati/  MessageLogger: deleted and edited messages stay in chat
 *                while Discord still has them in memory
 *  - registro/   MessageLoggerTestcord (Testcord): every deleted and edited
 *                message of every chat kept in a database on this PC, shown
 *                again in chat after a restart, with ghost pings, saved
 *                attachments, search, backups, silent delete and anti-antilog;
 *                runs next to eliminati/ as it did next to MessageLogger
 *  - canali/     ShowHiddenChannels: channels you are not allowed to see
 *  - utenti/     ValidUser: names instead of IDs in mentions
 *  - risposte/   ValidReply: replies whose original "could not be loaded"
 *  - eventi/     EventLogs (Testcord): voice, friend and server events kept
 *                on this PC, without the message part registro/ already does
 */

import "./style.css";

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import definePlugin, { Patch } from "@utils/types";

import { hiddenChannels } from "./canali";
import { deletedMessages } from "./eliminati";
import { eventLog } from "./eventi";
import { translations } from "./lang";
import { messageLog } from "./registro";
import { unloadedReplies } from "./risposte";
import { migrateSettings, settings } from "./settings";
import { unknownUsers } from "./utenti";

/** The part's patches apply only when its switch is on (read at startup, hence restartNeeded). */
function gate(on: () => boolean, patches: Omit<Patch, "plugin">[]) {
    return patches.map(p => ({ ...p, predicate: p.predicate ? () => on() && p.predicate!() : on }));
}

/** Two parts can add to the same menu: their callbacks run one after the other. */
function mergeMenus(...maps: Record<string, NavContextMenuPatchCallback>[]) {
    const out: Record<string, NavContextMenuPatchCallback> = {};
    for (const map of maps) {
        for (const [id, fn] of Object.entries(map)) {
            const prev = out[id];
            out[id] = prev ? (children, ...args) => { prev(children, ...args); fn(children, ...args); } : fn;
        }
    }
    return out;
}

const { patches: deletedPatches, start: deletedStart, contextMenus: deletedMenus, ...deletedMembers } = deletedMessages;
const { patches: hiddenPatches, ...hiddenMembers } = hiddenChannels;
const { patches: usersPatches, ...usersMembers } = unknownUsers;
const { patches: repliesPatches, ...repliesMembers } = unloadedReplies;
const { contextMenus: eventMenus, flux: eventFlux, start: eventsStart, stop: eventsStop } = eventLog;
const { patches: logPatches, flux: logFlux, start: logStart, stop: logStop, commands: logCommands, ...logMembers } = messageLog;

/** Two parts can listen to the same event: their handlers run one after the other. */
function mergeFlux(...maps: Record<string, (payload: any) => void>[]) {
    const out: Record<string, (payload: any) => void> = {};
    for (const map of maps) {
        for (const [type, fn] of Object.entries(map)) {
            const prev = out[type];
            out[type] = prev ? payload => { prev(payload); fn(payload); } : fn;
        }
    }
    return out;
}

export default definePlugin({
    name: "Rivela",
    description: "Deleted and edited messages, kept in chat and in a searchable log on this PC, hidden channels, names instead of IDs, replies that could not be loaded, and a log of voice, friend and server events",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Chat", "Servers", "Utility"],
    enabledByDefault: true,
    dependencies: ["MessageUpdaterAPI"],
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    patches: [
        ...gate(() => settings.store.deletedMessages, deletedPatches),
        // after MessageLogger's: Testcord's logger patches the same modules on top of them
        ...gate(() => settings.store.deletedMessages && settings.store.messageLog, logPatches),
        ...gate(() => settings.store.hiddenChannels, hiddenPatches),
        ...gate(() => settings.store.fixMentions, usersPatches),
        ...gate(() => settings.store.fixReplies, repliesPatches),
    ],

    contextMenus: mergeMenus(deletedMenus, eventMenus),

    flux: mergeFlux(logFlux as any, eventFlux as any),

    commands: logCommands,

    start() {
        // before deletedStart, which picks the stylesheet from deleteStyle
        migrateSettings();
        deletedStart?.call(this);
        void logStart.call(this);
        eventsStart.call(this);
    },

    stop() {
        eventsStop.call(this);
        logStop.call(this);
    },

    ...deletedMembers,
    ...hiddenMembers,
    ...usersMembers,
    ...repliesMembers,
    ...logMembers,
});
