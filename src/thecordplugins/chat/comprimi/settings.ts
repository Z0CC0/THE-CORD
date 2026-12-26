/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Compression of files over the upload limit.
// Only the definitions: this file must not import ../settings (that file imports this one).

import { OptionType, SettingsDefinition } from "@utils/types";

export const comprimiSettings = {
    compressFiles: {
        type: OptionType.BOOLEAN,
        description: "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box",
        default: true,
        restartNeeded: true
    },
    compressWithoutAsking: {
        type: OptionType.BOOLEAN,
        description: "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)",
        default: false
    },
    compressLimit: {
        type: OptionType.NUMBER,
        description: "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read",
        default: 0
    }
} satisfies SettingsDefinition;
