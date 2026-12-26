/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's AlwaysExpandProfiles plugin (src/equicordplugins/alwaysExpandProfiles, GPL-3.0-or-later).
// Changes: patch only, applied when profilePopout is "full".
// Note: the profile popout module lives in a lazy chunk that is not part of the local bundle
// snapshot of 2026-10-27, so this patch could not be tested against it; Equicord main ships the
// identical patch on 2026-10-28.

import type { Patch } from "@utils/types";

import { settings } from "./settings";

/** Profile popouts open straight away as the full profile modal. */
export const expandProfilesPatches: Omit<Patch, "plugin">[] = [
    {
        find: '"view-profile"',
        predicate: () => settings.store.profilePopout === "full",
        replacement: {
            match: /function (\i)\(\i?\)\{.{0,45}\(0,\i\.openUserProfileModal.{0,300}(?=return)/,
            replace: "$&return $1();"
        },
        all: true
    }
];
