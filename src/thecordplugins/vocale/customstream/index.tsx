/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from customStream-Vencord by TopQ (https://github.com/MrTopQ/customStream-Vencord, GPL-3.0-or-later).
// Changes: this is a feature group of the Vocale plugin, not a plugin of its own: definePlugin, the patches
// (kept verbatim in ../index.tsx, each gated by the customPreview option), the account panel patch (Vocale
// renders this button from the patch it already has), managedStyle (style.css is imported by ../index.tsx),
// toolboxActions and the i18n proxy are gone. What is left here: the gallery modal, the hotkey, the
// stream-context item for your own stream, the flux handlers and start / stop, exported for ../index.tsx.
// A stop that lands while the library is still loading wins over the rest of the start.

import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
import { ImageIcon } from "@components/Icons";
import { closeModal, Menu, openModal, UserStore } from "@webpack/common";

import { GalleryModal } from "./components/GalleryModal";
import { captureFrame, FrameSource, PLACEHOLDER_FRAME, VideoFrame } from "./frames";
import { registerHotkey, unregisterHotkey } from "./hotkey";
import { getActiveProfile, getProfiles, loadLibrary, unloadLibrary } from "./library";
import { T } from "./locales/en";
import {
    isOwnStreamEvent,
    onStreamEnded,
    onUploaderStarted,
    onUploaderStopped,
    onVideoStateChanged,
    startOnAir,
    stopOnAir,
    streamKeyOf,
    willSendCustom
} from "./onAir";
import { DEFAULT_HOTKEY, settings, unwatchSettings, watchSettings } from "./settings";
import { forgetAllThumbs, warmThumbs } from "./thumbs";
import { logger } from "./utils";

export { StreamPreviewPanelButton } from "./components/PanelButton";
export { ensureCustomThumbnail, isOwnStreamEvent, onUploadDone, onUploadFailed, pickThumbnail, willSendCustom } from "./onAir";

const GALLERY_MODAL_KEY = "tc-vocale-preview-gallery";
let galleryOpen = false;

export function openGallery() {
    if (galleryOpen) return;
    galleryOpen = true;
    openModal(props => <GalleryModal rootProps={props} />, {
        modalKey: GALLERY_MODAL_KEY,
        onCloseCallback: () => { galleryOpen = false; }
    });
}

export function toggleGallery() {
    if (!galleryOpen) {
        openGallery();
        return;
    }
    closeModal(GALLERY_MODAL_KEY);
    galleryOpen = false;
}

/** "Change stream preview" on the context menu of your own stream. */
export const changePreviewContextPatch: NavContextMenuPatchCallback = (children, { stream }: { stream?: { ownerId: string; }; }) => {
    if (!settings.store.customPreview) return;
    if (!stream || stream.ownerId !== UserStore.getCurrentUser()?.id) return;

    const item = (
        <Menu.MenuItem
            id="tc-vocale-change-preview"
            label={T.contextMenuItem}
            icon={ImageIcon}
            action={openGallery}
        />
    );

    const group = findGroupChildrenByChildId(["fullscreen", "popout"], children);
    if (group) group.push(item);
    else children.push(<Menu.MenuSeparator />, item);
};

export function nextPreviewFrame(source: FrameSource, streamId: string): Promise<VideoFrame> {
    return willSendCustom() ? Promise.resolve(PLACEHOLDER_FRAME) : captureFrame(source, streamId);
}

/** Merged into the flux handlers of the Vocale plugin. */
export const customStreamFlux = {
    RTC_CONNECTION_VIDEO(event: { guildId?: string | null; channelId: string; userId: string; streamId?: string | null; context?: string; }) {
        if (event.context !== "stream" || event.streamId == null || event.userId !== UserStore.getCurrentUser()?.id) return;
        onUploaderStarted(streamKeyOf(event.guildId, event.channelId, event.userId));
    },
    STREAM_DELETE(event: { streamKey?: string; }) {
        if (isOwnStreamEvent(event)) onStreamEnded();
    },
    STREAM_STOP(event: { streamKey?: string; }) {
        if (isOwnStreamEvent(event)) onStreamEnded();
    },
    CONNECTION_OPEN: onUploaderStopped,
    LOGOUT: onStreamEnded,
    MEDIA_ENGINE_VIDEO_STATE_CHANGED({ videoState }: { videoState?: string; }) {
        onVideoStateChanged(videoState === "paused");
    }
};

let running = false;
let startRun = 0;

export async function startCustomStream() {
    const run = ++startRun;
    running = true;
    registerHotkey(() => settings.store.previewGalleryHotkey || DEFAULT_HOTKEY, toggleGallery);
    watchSettings();

    await loadLibrary();
    if (run !== startRun) {
        // stopped while loading: the load has just marked the storage ready again after unloadLibrary.
        // A newer start owns the library now, if there is one
        if (!running) unloadLibrary();
        return;
    }
    await startOnAir();
    if (run !== startRun) return;

    const active = getActiveProfile();
    logger.info(`Stream preview: ${getProfiles().length} profiles, "${active.name}" is active with ${active.images.length} images`);

    const others = getProfiles().filter(profile => profile.id !== active.id);
    void warmThumbs([...active.images, ...others.flatMap(profile => profile.images)]);
}

export function stopCustomStream() {
    running = false;
    startRun++;
    unregisterHotkey();
    unwatchSettings();
    stopOnAir();
    unloadLibrary();
    forgetAllThumbs();
    closeModal(GALLERY_MODAL_KEY);
    galleryOpen = false;
}
