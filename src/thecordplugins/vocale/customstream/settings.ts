/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from customStream-Vencord by TopQ (https://github.com/MrTopQ/customStream-Vencord, GPL-3.0-or-later).
// Changes: no definePluginSettings here and no language option (Lingua translates the screen); the options
// are part of the Vocale plugin (../settings.ts: customPreview, previewSlideshow, previewGalleryHotkey,
// previewPanelButton). The two slideshow switches became one select, read through slideshowEnabled() and
// slideshowRandom(). The prefix listener watches the Vocale settings.

import { SettingsStore } from "@api/Settings";

import { settings } from "../settings";
import { createEmitter } from "./utils";

export { settings };
export const DEFAULT_HOTKEY = "Alt+1";

export const settingsChanged = createEmitter();

/** replaceEnabled of the original plugin. */
export function replaceEnabled(): boolean {
    return settings.store.customPreview;
}

/** slideshowEnabled of the original plugin: "order" or "random". */
export function slideshowEnabled(): boolean {
    return settings.store.previewSlideshow !== "off";
}

/** slideshowRandom of the original plugin. */
export function slideshowRandom(): boolean {
    return settings.store.previewSlideshow === "random";
}

const SETTINGS_PREFIX = "plugins.Vocale";

function onSettingsChange() {
    settingsChanged.emit();
}

export function watchSettings() {
    SettingsStore.addPrefixChangeListener(SETTINGS_PREFIX, onSettingsChange);
}

export function unwatchSettings() {
    SettingsStore.removePrefixChangeListener(SETTINGS_PREFIX, onSettingsChange);
}
