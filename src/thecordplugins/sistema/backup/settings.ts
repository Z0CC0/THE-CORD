/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Backup of settings and data to a folder or a git repository.
// Only the definitions: this file must not import ../settings (that file imports this one).
// The folder and the repository address are not options: the main process keeps them (native.ts).

import { OptionType, SettingsDefinition } from "@utils/types";

import { BackupPanel } from "./BackupPanel";

export const backupSettings = {
    backupPanel: {
        type: OptionType.COMPONENT,
        component: BackupPanel
    },
    backupAutomatic: {
        type: OptionType.BOOLEAN,
        displayName: "Automatic backup",
        description: "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder",
        default: true
    },
    backupMaxAgeDays: {
        type: OptionType.NUMBER,
        displayName: "Days before a backup is old",
        description: "When Discord starts, back up if the last backup is older than this many days",
        default: 3
    },
    backupPush: {
        type: OptionType.BOOLEAN,
        displayName: "Send to the repository",
        description: "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder",
        default: true
    },
    backupIncludeSecrets: {
        type: OptionType.BOOLEAN,
        displayName: "Include keys and passwords",
        description: "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC",
        default: false
    },
    backupIncludeLargeData: {
        type: OptionType.BOOLEAN,
        displayName: "Include large data",
        description: "Also save the data entries bigger than the limit below (for example many saved images)",
        default: false
    },
    backupLargeLimitMb: {
        type: OptionType.NUMBER,
        displayName: "Size limit of a data entry (MB)",
        description: "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB",
        default: 10
    },
    backupIncludeMessageLog: {
        type: OptionType.BOOLEAN,
        displayName: "Include Rivela's logs",
        description: "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included",
        default: false
    }
} satisfies SettingsDefinition;
