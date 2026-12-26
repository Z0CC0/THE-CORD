/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Discord updates only after you confirm: the options.
// Only the definitions: this file must not import ../settings (that file imports this one).
// The main process reads holdDiscordUpdates and holdMaxDays by these names (native.ts, option()).

import { OptionType, type SettingsDefinition } from "@utils/types";

import { HoldPanel } from "./HoldPanel";

export const holdSettings = {
    holdDiscordUpdates: {
        type: OptionType.BOOLEAN,
        description: "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held",
        default: false,
        restartNeeded: true
    },
    holdMaxDays: {
        type: OptionType.SLIDER,
        description: "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end",
        default: 14,
        markers: [1, 3, 7, 14, 21, 30],
        stickToMarkers: true
    },
    holdPanel: {
        type: OptionType.COMPONENT,
        component: HoldPanel
    },
    warnWebBuildChange: {
        type: OptionType.BOOLEAN,
        description: "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)",
        default: false
    }
} satisfies SettingsDefinition;
