/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";

import { holdSettings } from "./aggiornamenti/settings";
import { backupSettings } from "./backup/settings";

export const settings = definePluginSettings({
    ...backupSettings,
    ...holdSettings
});
