/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Options of Vencord's SpotifyCrack and SpotifyControls plugins (GPL-3.0-or-later), merged.

import { definePluginSettings } from "@api/Settings";
import { disableStyle, enableStyle } from "@api/Styles";
import { OptionType } from "@utils/types";

import { applyMatchBackground } from "./background";
import hoverOnlyStyle from "./hoverOnly.css?managed";

export function toggleHoverControls(value: boolean) {
    (value ? enableStyle : disableStyle)(hoverOnlyStyle);
}

export const settings = definePluginSettings({
    // ---- voice
    noSpotifyAutoPause: {
        type: OptionType.BOOLEAN,
        description: "Don't pause Spotify when you talk in a voice channel for more than 30 seconds",
        default: true,
        restartNeeded: true
    },
    keepSpotifyActivityOnIdle: {
        type: OptionType.BOOLEAN,
        description: "Keep showing what you listen to in your status while you are idle",
        default: false,
        restartNeeded: true
    },

    // ---- player
    player: {
        type: OptionType.BOOLEAN,
        description: "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)",
        default: true
    },
    hoverControls: {
        type: OptionType.BOOLEAN,
        description: "Show the player buttons only when the mouse is over it",
        default: false,
        onChange: v => toggleHoverControls(v)
    },
    matchBackground: {
        type: OptionType.BOOLEAN,
        description: "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast",
        default: true,
        onChange: () => applyMatchBackground()
    },
    mediaKeysFallback: {
        type: OptionType.BOOLEAN,
        description: "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)",
        default: true
    },
    previousButtonRestartsTrack: {
        type: OptionType.BOOLEAN,
        description: "Previous restarts the current track if it has been playing for more than 3 seconds",
        default: true
    },
    useSpotifyUris: {
        type: OptionType.BOOLEAN,
        description: "Open links in the Spotify app instead of the browser",
        default: false
    }
});
