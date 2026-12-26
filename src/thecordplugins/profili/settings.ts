/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";

import { OpenFinderButton } from "./usernames/FinderModal";

export const enum TimeoutDisplay {
    Tooltip = "tooltip",
    Inline = "inline"
}

export const settings = definePluginSettings({
    // ---- profile popouts (roles.ts and expandProfiles.ts, one patch set per value)
    profilePopout: {
        type: OptionType.SELECT,
        description: "What opens when you click a name or an avatar",
        options: [
            { label: "Discord's popout", value: "normal" },
            { label: "Popout with every role shown", value: "roles", default: true },
            { label: "The full profile instead of the popout", value: "full" }
        ],
        restartNeeded: true
    },

    // ---- free username finder (./usernames)
    usernameFinder: {
        type: OptionType.COMPONENT,
        description: "",
        component: OpenFinderButton
    },

    // ---- platform indicators (desktop / mobile / web / console / VR)
    platformIndicators: {
        type: OptionType.BOOLEAN,
        description: "Show which platform people are on (desktop, mobile, web, console, VR)",
        default: true,
        restartNeeded: true
    },
    indicatorsInMemberList: {
        type: OptionType.BOOLEAN,
        description: "Show platform indicators in the member list",
        default: true,
        restartNeeded: true
    },
    indicatorsInProfiles: {
        type: OptionType.BOOLEAN,
        description: "Show platform indicators in user profiles, as badges",
        default: true,
        restartNeeded: true
    },
    indicatorsInMessages: {
        type: OptionType.BOOLEAN,
        description: "Show platform indicators next to the name in messages",
        default: true,
        restartNeeded: true
    },
    colorMobileIndicator: {
        type: OptionType.BOOLEAN,
        description: "Make the mobile indicator match the color of the user status",
        default: true,
        restartNeeded: true
    },

    // ---- timeout duration
    timeoutDuration: {
        type: OptionType.BOOLEAN,
        description: "Show how much longer a timed out member's timeout will last",
        default: true,
        restartNeeded: true
    },
    timeoutDisplay: {
        type: OptionType.SELECT,
        description: "Where to show the timeout duration",
        options: [
            { label: "In the tooltip", value: TimeoutDisplay.Tooltip },
            { label: "Next to the timeout icon", value: TimeoutDisplay.Inline, default: true }
        ]
    },

    // ---- implicit relationships (Friends tab)
    implicitRelationships: {
        type: OptionType.BOOLEAN,
        description: "Show an Implicit section in the Friends tab: people you talk to often but are not friends with",
        default: true,
        restartNeeded: true
    },
    sortByAffinity: {
        type: OptionType.BOOLEAN,
        description: "Sort implicit relationships by how much you interact with them",
        default: true,
        restartNeeded: true
    }
});

/**
 * Settings of older versions folded into a dropdown. Called first thing in start():
 * the two switches "expandRoles" (default on) and "expandProfiles" became profilePopout.
 */
export function migrateSettings() {
    const old = settings.store as any;
    if (old.expandRoles === undefined && old.expandProfiles === undefined) return;
    settings.store.profilePopout =
        old.expandProfiles === true ? "full"
            : (old.expandRoles ?? true) === true ? "roles"
                : "normal";
    delete old.expandRoles;
    delete old.expandProfiles;
}
