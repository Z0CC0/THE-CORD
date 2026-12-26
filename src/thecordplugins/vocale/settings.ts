/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";

import { type FakeVoicePreset, PresetSettings } from "./fakevoice/presets";
import { RpcConfig, setRpc } from "./streaminfo";
import { StreamInfoSettings } from "./streaminfo/Controls";

export const settings = definePluginSettings({
    // ---- stream preview
    streamPreview: {
        type: OptionType.BOOLEAN,
        description: "Right click someone who is Live to see a snapshot of their screen share, without joining",
        default: true
    },

    // ---- custom stream preview (your own image instead of a frame of your screen)
    customPreview: {
        type: OptionType.BOOLEAN,
        description: "Send your own image as the stream preview instead of a frame of your screen",
        default: true,
        restartNeeded: true
    },
    previewSlideshow: {
        type: OptionType.SELECT,
        description: "Which image goes out each time Discord refreshes the preview (every 5 minutes)",
        options: [
            { label: "Same image every time", value: "off", default: true },
            { label: "Next image every 5 minutes, in order", value: "order" },
            { label: "Random, no repeats until all were shown", value: "random" }
        ]
    },
    previewGalleryHotkey: {
        type: OptionType.STRING,
        description: "Hotkey that opens and closes the stream preview gallery, e.g. Alt+1 or Ctrl+Shift+S",
        default: "Alt+1"
    },
    previewPanelButton: {
        type: OptionType.BOOLEAN,
        description: "Show a stream preview button next to your avatar in the account panel",
        default: true,
        restartNeeded: true
    },

    // ---- stream info (Vencord's CustomRPC, GPL-3.0-or-later, see ./streaminfo): what others
    // see about your stream comes from your activity: what you stream, two lines of description,
    // since when, images and buttons. enablePresence of CustomRPC became streamInfo, config became
    // streamInfoConfig; streamInfoWhen is a THE CORD addition
    // all three are drawn by the stream preview gallery (streaminfo/Controls.tsx), not the settings page;
    // only while the gallery cannot be opened (Custom Preview off) the same row shows on the settings page,
    // so an activity left on always has a switch
    streamInfo: {
        type: OptionType.BOOLEAN,
        hidden: true,
        description: "Show your own activity: what you are streaming, a description and since when, even when you are not streaming",
        default: false,
        // not setRpc(!v): this also fires on writes from code, and forcing it on would skip streamInfoWhen
        onChange: () => setRpc()
    },
    streamInfoWhen: {
        type: OptionType.SELECT,
        hidden: true,
        description: "When the activity shows",
        options: [
            { label: "Always", value: "always", default: true },
            { label: "Only while you are Live", value: "live" }
        ],
        onChange: () => setRpc()
    },
    streamInfoConfig: {
        type: OptionType.COMPONENT,
        hidden: galleryReachable,
        description: "",
        component: StreamInfoSettings
    },

    // ---- fake voice states (Testcord's FakeVoicePremium settings, GPL-3.0-or-later;
    // same keys, descriptions and defaults; userAreaButton needs a restart here because
    // THE CORD draws the button from its own user panel patch)
    fakeMute: {
        description: "Make everyone believe you're muted (you can still speak)",
        type: OptionType.BOOLEAN,
        default: true,
    },
    fakeDeafen: {
        description: "Make everyone believe you're deafened (you can still hear)",
        type: OptionType.BOOLEAN,
        default: true,
    },
    fakeStream: {
        description: "Make everyone believe you're streaming (when you're not)",
        type: OptionType.BOOLEAN,
        default: true,
    },
    fakeGame: {
        description: "Make everyone believe you're in an activity (when you're not)",
        type: OptionType.BOOLEAN,
        default: true,
    },
    fakeCam: {
        description: "Make everyone believe your camera is on (even if it's not)",
        type: OptionType.BOOLEAN,
        default: false,
    },
    cutMicTransmission: {
        description: "Locally mute your microphone while Fake Voice is enabled so no mic input is transmitted",
        type: OptionType.BOOLEAN,
        default: false,
    },
    autoMute: {
        description: "Automatically fake mute when fake deafened (matches real Discord behavior)",
        type: OptionType.BOOLEAN,
        default: true,
    },
    userAreaButton: {
        description: "Show the Fake Voice toggle button in the user area",
        type: OptionType.BOOLEAN,
        default: true,
        restartNeeded: true
    },
    showFakeOnSelf: {
        description: "Show your fake mute and deafen next to your own name in the voice channel, in orange (THE CORD addition)",
        type: OptionType.BOOLEAN,
        default: true,
    },
    contextMenu: {
        description: "Show Fake Voice options in the voice channel context menu",
        type: OptionType.BOOLEAN,
        default: true,
    },
    deviceContextMenu: {
        description: "Show fake mute/deafen/camera toggles in the audio & video device context menus",
        type: OptionType.BOOLEAN,
        default: true,
    },
    muteKeybind: {
        description: "⌨️ Keybind for toggling fake mute only (format: modifier+key, e.g. 'ctrl+j')",
        type: OptionType.STRING,
        default: "ctrl+j",
    },
    deafenKeybind: {
        description: "⌨️ Keybind for toggling fake deafen (+ fake mute if auto-mute is on) (e.g. 'ctrl+l')",
        type: OptionType.STRING,
        default: "ctrl+l",
    },
    presets: {
        type: OptionType.COMPONENT,
        description: "",
        component: PresetSettings,
    },
}).withPrivateSettings<{ presets: FakeVoicePreset[]; } & RpcConfig>();

/** Every way into the stream preview gallery asks for Custom Preview. */
function galleryReachable(): boolean {
    return settings.store.customPreview;
}
