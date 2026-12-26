/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Backup of settings and data to a folder or a git repository.
 * This file only decides when the automatic backup runs:
 *  - a few minutes after the settings last changed, and never more than once an hour;
 *  - a little after the start, if changes were left without a backup last time or the last
 *    backup is older than the chosen number of days.
 * Nothing runs until a folder has been chosen in the panel.
 */

import "./style.css";

import { SettingsStore } from "@api/Settings";
import { Logger } from "@utils/Logger";
import { Patch } from "@utils/types";
import { showToast } from "@webpack/common";

import { isAutomaticBlocked, isBackupRunning, onBackupDone, runBackup } from "./collect";
import { Native, nativeAvailable, readOptions } from "./nativeShim";

const logger = new Logger("Sistema/backup");

/** How long the settings must stay still before a backup starts. */
const QUIET_MS = 5 * 60_000;
/** At most one automatic backup in this time. */
const MIN_GAP_MS = 60 * 60_000;
const START_DELAY_MS = 90_000;
const DAY_MS = 24 * 60 * 60_000;

export const backupPatches: Omit<Patch, "plugin">[] = [];

let started = false;
let changeTimer: ReturnType<typeof setTimeout> | undefined;
let startTimer: ReturnType<typeof setTimeout> | undefined;
let stopListening: (() => void) | undefined;
/** When the last backup to the folder ended, whoever started it. */
let lastBackupAt = 0;
let dirtyMarked = false;
let failureShown = false;

async function automaticBackup() {
    changeTimer = undefined;
    if (!started || !readOptions().automatic || isAutomaticBlocked()) return;
    if (isBackupRunning()) return schedule();

    try {
        if (!(await Native.backupGetStatus()).folder) return;
        const result = await runBackup("automatic");
        if (result.ok || failureShown) return;
        // once per session: the panel keeps the details
        failureShown = true;
        logger.error("Automatic backup failed", result);
        showToast({ text: "The automatic backup failed. Open the settings of the Sistema plugin to see why.", variant: "critical" });
    } catch (error) {
        logger.error("Automatic backup failed", error);
    }
}

function schedule() {
    if (!started) return;
    clearTimeout(changeTimer);
    const wait = Math.max(QUIET_MS, lastBackupAt + MIN_GAP_MS - Date.now());
    changeTimer = setTimeout(() => void automaticBackup(), wait);
}

function onSettingsChange() {
    // options with an onChange fire even while the plugin is off, and so does this listener while it is being removed
    if (!started || !readOptions().automatic || isAutomaticBlocked()) return;
    if (!dirtyMarked) {
        dirtyMarked = true;
        // remembered by the main process, so a change made right before closing Discord is picked up at the next start
        void Native.backupMarkDirty().catch(() => { });
    }
    schedule();
}

async function checkAtStart() {
    startTimer = undefined;
    if (!started) return;
    try {
        const status = await Native.backupGetStatus();
        if (status.last) lastBackupAt = Math.max(lastBackupAt, status.last.at);

        const options = readOptions();
        if (!status.folder || !options.automatic) return;
        const old = !status.last || Date.now() - status.last.at > options.maxAgeDays * DAY_MS;
        if (status.dirtySince !== null || old) await automaticBackup();
    } catch (error) {
        logger.error("Could not check the last backup", error);
    }
}

export function startBackup() {
    if (started || !nativeAvailable()) return;
    started = true;
    dirtyMarked = false;
    failureShown = false;

    SettingsStore.addGlobalChangeListener(onSettingsChange);
    stopListening = onBackupDone(result => {
        if (!result.ok) return;
        lastBackupAt = result.last.at;
        dirtyMarked = false;
    });
    startTimer = setTimeout(() => void checkAtStart(), START_DELAY_MS);
}

export function stopBackup() {
    if (!started) return;
    started = false;

    SettingsStore.removeGlobalChangeListener(onSettingsChange);
    stopListening?.();
    stopListening = undefined;
    clearTimeout(changeTimer);
    clearTimeout(startTimer);
    changeTimer = startTimer = undefined;
}
