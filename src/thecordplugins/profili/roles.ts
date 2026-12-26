/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's AlwaysExpandRoles plugin (src/plugins/alwaysExpandRoles, GPL-3.0-or-later).
// Changes: patches only, applied when profilePopout is "roles"; settings migration dropped.

import type { Patch } from "@utils/types";

import { settings } from "./settings";

/** Role list of profile popouts starts expanded. */
export const rolesPatches: Omit<Patch, "plugin">[] = [
    {
        find: "hasDeveloperContextMenu:",
        predicate: () => settings.store.profilePopout === "roles",
        replacement: [
            {
                match: /(?<=\?\i\.current\[\i\].{0,100}?)useState\(!1\)/,
                replace: "useState(!0)"
            },
            {
                // Fix not calculating non-expanded roles because the above patch makes the default "expanded",
                // which makes the collapse button never show up and calculation never occur
                match: /(?<=useLayoutEffect\(\(\)=>\{if\()\i/,
                replace: "false"
            }
        ]
    }
];
