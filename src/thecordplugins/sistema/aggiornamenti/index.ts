/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Discord updates only after you confirm: the renderer half.
 *
 * The holding itself happens in the main process (native.ts). Here: the reminder that an update is
 * waiting, with its two choices, and the note about a new web build. No webpack patch, no request
 * to Discord: the main process is asked over IPC what it knows.
 */

import { showNotification } from "@api/Notifications";
import { Settings } from "@api/Settings";
import type { Patch } from "@utils/types";

import { confirmUpdate, LATER_HOURS, Native, recordWebBuild } from "./hold";

export const holdPatches: Omit<Patch, "plugin">[] = [];

/** The main process learns about a waiting update a few seconds after Discord starts. */
const FIRST_LOOK = 20_000;
const LOOK_EVERY = 30 * 60_000;

let running = false;
let firstLook: ReturnType<typeof setTimeout> | undefined;
let lookTimer: ReturnType<typeof setInterval> | undefined;
let reminderOpen = false;

function options() {
    return Settings.plugins.Sistema ?? {};
}

async function look() {
    if (!running || !Native || reminderOpen || !options().holdDiscordUpdates) return;

    let status: Awaited<ReturnType<typeof Native.holdStatus>>;
    try {
        status = await Native.holdStatus();
    } catch {
        return;
    }
    if (!running || reminderOpen || status.reason !== "holding" || !status.pending || status.snoozedUntil) return;

    reminderOpen = true;
    void showNotification({
        title: "Discord update waiting",
        body: status.pending.host
            ? `Discord ${status.pending.host} is held back, you have ${status.host}. Click to choose: update now or later.`
            : "Newer native modules for Discord are held back. Click to choose: update now or later.",
        permanent: true,
        noPersist: true,
        onClick: () => confirmUpdate(status),
        // clicked or dismissed, it has been seen: ask again tomorrow, not at the next look
        onClose: () => {
            reminderOpen = false;
            void Native?.holdSnooze(LATER_HOURS).catch(() => { });
        }
    });
}

async function noteWebBuild() {
    let seen: Awaited<ReturnType<typeof recordWebBuild>>;
    try {
        seen = await recordWebBuild();
    } catch {
        return;
    }
    if (!running || !seen?.previous || !options().warnWebBuildChange) return;

    void showNotification({
        title: "New Discord web build",
        body: `Discord loaded web build ${seen.current.build}, it was ${seen.previous}. If part of the interface looks off, this is the likely cause.`,
        noPersist: true
    });
}

export function startHold() {
    running = true;
    void noteWebBuild();
    if (!Native) return;

    firstLook = setTimeout(() => void look(), FIRST_LOOK);
    lookTimer = setInterval(() => void look(), LOOK_EVERY);
}

export function stopHold() {
    running = false;
    clearTimeout(firstLook);
    clearInterval(lookTimer);
    firstLook = lookTimer = undefined;
}
