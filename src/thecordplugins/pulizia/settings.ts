/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";

import { refresh } from "./runtime";

// every switch also drives two run-time filters (notices, pop-ups) and the CSS classes: those follow at once
const onChange = () => refresh();

export const settings = definePluginSettings({
    quests: {
        type: OptionType.BOOLEAN,
        description: "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests",
        default: true,
        restartNeeded: true,
        onChange
    },
    nitro: {
        type: OptionType.BOOLEAN,
        description: "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings",
        default: true,
        restartNeeded: true,
        onChange
    },
    shop: {
        type: OptionType.BOOLEAN,
        description: "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges",
        default: true,
        restartNeeded: true,
        onChange
    },
    lockedEmojis: {
        type: OptionType.BOOLEAN,
        description: "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use",
        default: true,
        restartNeeded: true
    },
    serverBoosts: {
        type: OptionType.BOOLEAN,
        description: "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched",
        default: false,
        restartNeeded: true,
        onChange
    },
    appsAndActivities: {
        type: OptionType.BOOLEAN,
        description: "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work",
        default: false,
        restartNeeded: true,
        onChange
    },
    otherNotices: {
        type: OptionType.BOOLEAN,
        description: "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts",
        default: true,
        onChange
    }
});
