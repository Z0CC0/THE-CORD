/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Scam shield: the three options. Only the definitions: this file must not import ../settings
// (that file imports this one); the code that reads them is in state.ts.

import { OptionType, SettingsDefinition } from "@utils/types";

export const scudoSettings = {
    scamShield: {
        type: OptionType.BOOLEAN,
        description: "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere",
        default: true,
        // the line under messages follows the switch at once; the confirmation on click is a patch
        restartNeeded: true
    },
    scamShieldFiles: {
        type: OptionType.BOOLEAN,
        description: "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)",
        default: true
    },
    scamShieldTrusted: {
        type: OptionType.STRING,
        description: "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)",
        default: ""
    }
} satisfies SettingsDefinition;
