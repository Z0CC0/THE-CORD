/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";

import { ProfilesPanel } from "./ui/ProfilesPanel";

export const settings = definePluginSettings({
    // ---- focus
    focus: {
        type: OptionType.BOOLEAN,
        description: "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring",
        default: true,
        restartNeeded: true
    },
    profiles: {
        type: OptionType.COMPONENT,
        description: "Your Focus profiles",
        component: ProfilesPanel
    },
    focusKeybind: {
        type: OptionType.STRING,
        description: "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none",
        default: "alt+f"
    },

    // ---- recap
    recap: {
        type: OptionType.BOOLEAN,
        description: "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)",
        default: true
    },
    recapThreshold: {
        type: OptionType.NUMBER,
        description: "Minutes away (Discord not in front, or the PC idle) before a recap is offered",
        default: 30,
        isValid: (v: number) => (Number.isFinite(v) && v >= 1) || "At least 1 minute"
    },
    recapOnStart: {
        type: OptionType.BOOLEAN,
        description: "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages",
        default: true
    },
    recapKeybind: {
        type: OptionType.STRING,
        description: "Keybind that opens the recap, e.g. Alt+R. Empty for none",
        default: "alt+r"
    }
});
