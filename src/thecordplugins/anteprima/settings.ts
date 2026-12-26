/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { makeRange, OptionType } from "@utils/types";

export const settings = definePluginSettings({
    // ---- DM list
    dmPreview: {
        type: OptionType.BOOLEAN,
        description: "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived",
        default: true,
        restartNeeded: true
    },
    previewHideMuted: {
        type: OptionType.BOOLEAN,
        description: "No preview for muted DMs and groups",
        default: false
    },

    // ---- pop-ups
    popups: {
        type: OptionType.BOOLEAN,
        description: "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat",
        default: true
    },
    popupDirectMessages: {
        type: OptionType.BOOLEAN,
        description: "Pop-ups for direct messages",
        default: true
    },
    popupGroups: {
        type: OptionType.BOOLEAN,
        description: "Pop-ups for group DMs",
        default: true
    },
    popupServerMessages: {
        type: OptionType.SELECT,
        description: "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them",
        options: [
            { label: "None", value: "none" },
            { label: "Following the notification setting of each server and channel", value: "discord", default: true },
            { label: "Discord's setting, plus every message from a friend", value: "friends" }
        ]
    },
    popupLength: {
        type: OptionType.SLIDER,
        description: "Longest text shown in a pop-up, in characters (longer messages are cut)",
        default: 200,
        markers: makeRange(50, 500, 50),
        stickToMarkers: true
    },
    popupOnlyFocused: {
        type: OptionType.BOOLEAN,
        description: "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next",
        default: true
    },
    popupHideInStreamerMode: {
        type: OptionType.BOOLEAN,
        description: "No pop-ups in Streamer Mode",
        default: true
    },
    popupIgnoreUsers: {
        type: OptionType.STRING,
        description: "User IDs that never get a pop-up, separated by commas",
        default: ""
    },
});

/**
 * Settings of older versions folded into a dropdown. Called first thing in start():
 * the two switches "popupServers" (default on) and "popupFriendsInServers" became
 * popupServerMessages; three keys of even older versions are only removed.
 */
export function migrateSettings() {
    const old = settings.store as any;
    if (old.popupServers !== undefined || old.popupFriendsInServers !== undefined) {
        settings.store.popupServerMessages =
            old.popupServers === false ? "none"
                : old.popupFriendsInServers === true ? "friends"
                    : "discord";
        delete old.popupServers;
        delete old.popupFriendsInServers;
    }
    for (const key of ["popupRespectDnd", "popupDMs", "popupMentions"]) {
        if (old[key] !== undefined) delete old[key];
    }
}
