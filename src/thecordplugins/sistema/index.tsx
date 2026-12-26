/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Sistema: what keeps THE CORD itself safe.
 *  - backup: settings and data to a folder or a git repository, and back (backup/)
 *  - aggiornamenti: Discord updates only after you confirm (aggiornamenti/)
 */

import definePlugin from "@utils/types";

import { holdPatches, startHold, stopHold } from "./aggiornamenti";
import { backupPatches, startBackup, stopBackup } from "./backup";
import { translations } from "./lang";
import { settings } from "./settings";

export default definePlugin({
    name: "Sistema",
    description: "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Utility"],
    enabledByDefault: true,
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    patches: [
        ...backupPatches,
        ...holdPatches
    ],

    start() {
        startBackup();
        startHold();
    },

    stop() {
        stopHold();
        stopBackup();
    }
});
