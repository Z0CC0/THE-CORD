/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from customStream-Vencord by TopQ (https://github.com/MrTopQ/customStream-Vencord, GPL-3.0-or-later).
// Changes: this is the only messages module (the i18n proxy and ru.ts are gone, the Lingua plugin translates
// the screen from ../../lang). Every text is kept as the English key of the lang files; composed status
// texts were split into self-contained sentences (sentAgo, retries, pausedDetail) so each one is its own text
// node; the setting, toolbox and language entries are gone; GIF is mentioned; "Off" was added for the single
// slideshow control; countOf takes the maximum so that "of 50" is one text node.

import { pluralEn } from "./plural";

const images = (count: number) => `${count} ${pluralEn(count, "image", "images")}`;

export const en = {
    contextMenuItem: "Change stream preview",
    panelAria: "Stream preview",

    modalTitle: "Stream preview",
    modalSubtitle: "What people see before they join your stream",
    done: "Done",
    storedLocally: "Images are stored on this PC only.",
    storageFailed: "Storage failed to load, changes are not saved.",
    hotkeyOpens: (key: string) => `${key} opens this window.`,
    dropToAdd: (profile: string) => `Drop to add to ${profile}`,
    profileFull: (profile: string, max: number) => `"${profile}" already has ${max} images`,
    onlyImages: "Only PNG, JPEG, WebP and GIF files up to 8 MB can be added",
    added: (count: number, skipped: number, over: number) => {
        const notes = [skipped && `${skipped} skipped`, over && `${over} over the limit`].filter(Boolean).join(", ");
        return `Added ${images(count)}${notes ? ` (${notes})` : ""}`;
    },
    readFailed: "Could not read one of the files",

    howItWorks: "Discord uploads the preview when you go live and then every 5 minutes. Anyone who hovers over your stream or opens your voice channel gets the latest upload, though their copy can be up to 2 minutes old.",
    notLive: "Not live",
    live: "Live",
    livePreviewOff: "Live, preview off",
    streamPaused: "Stream paused",
    uploadFailed: "Upload failed",
    offlineReplaceOff: "Replacement is off, so viewers will see a frame of your screen.",
    offlineNoImages: "Add an image and it becomes your stream preview.",
    offlineFirst: (label: string) => `When you go live, Discord sends ${label} in the first few seconds.`,
    previewOffDetail: "Stream previews are turned off for this stream, so Discord sends nothing.",
    viewersSee: (label: string) => `Viewers see ${label}`,
    viewersSeeScreen: "Viewers see your screen",
    pausedDetail: "The streamed window is minimized or hidden, so Discord has no frame to send.",
    failedNoPreview: (rateLimited: boolean) => `Viewers see no preview yet${rateLimited ? ", Discord's rate limit kicked in" : ""}.`,
    retries: (retryIn: string | null) => `Discord retries ${retryIn ? `in ${retryIn}` : "any moment now"}.`,
    retryNote: (retryIn: string | null, rateLimited: boolean) =>
        `${rateLimited ? "A repeat upload hit Discord's rate limit" : "The last upload failed"}, next try ${retryIn ? `in ${retryIn}` : "any moment now"}.`,
    sending: (label: string | null) => (label ? `Sending ${label}…` : "Sending the first preview…"),
    connecting: "The stream is connecting, the preview goes out right after.",
    nextUpdate: (inTime: string | null, upcoming: string | null) =>
        `Next update ${inTime ? `in ${inTime}` : "any moment now"}${upcoming ? `, ${upcoming} goes next` : ""}.`,
    nextUpdateUnknown: (upcoming: string | null) => `Next update within 5 minutes${upcoming ? `, ${upcoming} goes next` : ""}.`,
    sentAgo: (ago: string) => `Sent ${ago} ago.`,
    deletedImage: "an image you deleted",
    imageFromProfile: (label: string, profile: string) => `${label} from ${profile}`,

    captionViewersSee: "Viewers see",
    captionGoesFirst: "Goes out first",
    captionSending: "Sending now",
    yourScreen: "Your screen",
    liveBadge: "Live",

    slideshow: "Slideshow",
    slideshowOff: "Off",
    inOrder: "In order",
    shuffle: "Random",
    noteSlideshowOff: "The same image every time",
    noteInOrder: "Left to right, then again",
    noteShuffle: "No repeats until all are shown",
    orderAria: "Slideshow",

    profilesAria: "Profiles",
    profileNamePlaceholder: "Profile name",
    profileLimit: (max: number) => `You can have up to ${max} profiles`,
    newProfile: "New profile",
    doubleClickRename: "Double-click to rename",
    renameProfile: (profile: string) => `Rename "${profile}"`,
    deleteProfileButton: (profile: string) => `Delete "${profile}"`,
    deleteProfileTitle: (profile: string) => `Delete "${profile}"?`,
    deleteProfileBody: "The profile is empty, nothing else is removed.",
    delete: "Delete",
    cancel: "Cancel",

    imageAria: (n: number) => `Image ${n}`,
    tagLive: "Live",
    tagNext: "Next",
    tagSending: "Sending",
    tagSelected: "Selected",
    select: "Select",
    deselect: "Deselect",
    view: "View",
    download: (size: string) => `Download (${size})`,
    selectedCount: (count: number) => `${count} selected`,
    deleteImagesTitle: (count: number) => `Delete ${images(count)}?`,
    deleteImagesBody: "They are removed from this PC and cannot be restored.",
    deleteAll: "Delete all",
    deleteAllTitle: (profile: string) => `Delete all images in "${profile}"?`,
    deleteAllBody: (count: number) => `${images(count)} will be removed from this PC and cannot be restored.`,
    countOf: (max: number) => `of ${max}`,
    hintSendNext: "Click to send next, drag to reorder",
    hintUse: "Click to use it, drag to reorder",
    adding: "Adding…",
    addImages: "Add images",
    emptyTitle: "Add your first image",
    emptyNote: "PNG, JPEG, WebP or GIF. You can also drop files here or paste with Ctrl+V.",
    gifNote: "GIFs are sent as their first frame.",

    lightboxAria: (n: number, total: number) => `Image ${n} of ${total}`,
    close: "Close",
    previous: "Previous",
    next: "Next"
};

export type Messages = typeof en;

/** Same name as in the original plugin, so the components read as there. */
export const T: Messages = en;
