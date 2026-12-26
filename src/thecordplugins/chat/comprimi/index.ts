/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Comprimi: images and videos over the upload limit are shrunk so they fit, and land in the message box
 * as ordinary attachments. Nothing is sent, nothing is uploaded by this code.
 *
 * Two hooks, both taken from Equicord's FileUpload plugin (src/equicordplugins/fileUpload/index.tsx,
 * GPL-3.0-or-later):
 *  - the patch on Discord's size check, so its "your files are too powerful" window does not come up
 *    for files this part is about to shrink;
 *  - an interceptor on UPLOAD_ATTACHMENT_ADD_FILES, the action every attached file goes through (drop,
 *    paste, file picker), where the files over the limit are taken out and put in our list.
 * The copies go back in through UploadHandler.promptToUpload, Discord's own attach function.
 */

import { Logger } from "@utils/Logger";
import { Patch } from "@utils/types";
import { DraftType, FluxDispatcher, SelectedChannelStore, showToast } from "@webpack/common";

import { settings } from "../settings";
import { closeWindow, openWindow } from "./CompressModal";
import { cancelAll, enqueue, isOurs, windowHooks } from "./job";
import { getLimit } from "./limit";
import { canShrink, kindOf } from "./maths";

const logger = new Logger("Chat/Comprimi");

let running = false;

/** Files Discord would have refused and did not because of us: they must not reach the upload as they are. */
const taken = new WeakSet<File>();

export const comprimiPatches: Omit<Patch, "plugin">[] = [
    {
        // Equicord's patch, with the list of files handed to our function instead of a plain yes or no
        find: "#{intl::UPLOAD_AREA_TOO_LARGE_HELP_PREMIUM_TIER_1}",
        replacement: {
            match: /(?<=#{intl::UPLOAD_AREA_TOO_LARGE_HELP}.{0,250})Array\.from\((\i)\)\.some/,
            replace: "$self.comprimiTakes($1)?false:$&"
        },
        predicate: () => settings.store.compressFiles
    }
];

let lastTold = 0;

/** One plain sentence when a file is over the limit and is not of a kind that can be shrunk. */
function tellCannot(files: File[]) {
    const now = Date.now();
    if (now - lastTold < 3000) return;
    lastTold = now;
    const onlyGifs = files.every(f => kindOf(f.name, f.type) === "gif");
    showToast({
        text: onlyGifs ? "Animated GIFs cannot be shrunk to fit the upload limit" : "Only images and videos can be shrunk to fit the upload limit",
        duration: 5000,
        position: "bottom"
    });
}

/**
 * Called from inside Discord's size check with the files being attached. True = "leave them to me": the
 * check answers that nothing is too big, the files go on to UPLOAD_ATTACHMENT_ADD_FILES and are caught there.
 * The check does not say which chat the files are for; the open one is right except for pop-out windows,
 * and the interceptor decides again with the real one.
 */
export function comprimiTakes(files: Iterable<File> | ArrayLike<File>): boolean {
    try {
        if (!running || !settings.store.compressFiles) return false;

        const limit = getLimit(SelectedChannelStore.getChannelId() ?? "").bytes;
        const over = Array.from(files).filter(f => f instanceof File && !isOurs(f) && f.size > limit);
        if (!over.length) return false;

        if (!over.some(f => canShrink(kindOf(f.name, f.type)))) {
            // nothing here can be shrunk: Discord shows its own window
            tellCannot(over);
            return false;
        }
        for (const file of over) taken.add(file);
        return true;
    } catch (err) {
        logger.error("Size check hook failed", err);
        return false;
    }
}

function intercept(event: any) {
    if (event?.type !== "UPLOAD_ATTACHMENT_ADD_FILES") return;

    try {
        if (!settings.store.compressFiles) return;

        const { channelId, draftType, files } = event;
        if (typeof channelId !== "string" || !Array.isArray(files) || !files.length) return;
        // the message box and the first message of a forum post; files of slash commands and of bot windows
        // are tied to a field and cannot be attached again later
        if (draftType !== DraftType.ChannelMessage && draftType !== DraftType.FirstThreadMessage) return;

        const limit = getLimit(channelId);
        const stay: unknown[] = [];
        const ours: File[] = [];
        const cannot: File[] = [];

        for (const item of files) {
            const file = item?.file;
            if (!(file instanceof File) || item.isThumbnail || isOurs(file) || file.size <= limit.bytes) {
                stay.push(item);
            } else if (canShrink(kindOf(file.name, file.type)) || taken.has(file)) {
                ours.push(file);
            } else {
                // not ours to judge: Discord deals with it as it does without this part
                stay.push(item);
                cannot.push(file);
            }
        }

        if (cannot.length) tellCannot(cannot);
        if (!ours.length) return;

        // the action goes on with the files that fit, as Equicord's FileUpload does
        event.files = stay;
        // not in the middle of a dispatch: the window opens right after it
        setTimeout(() => {
            if (running) enqueue(ours, channelId, draftType, limit);
        }, 0);
    } catch (err) {
        logger.error("Attach hook failed", err);
    }
}

export function startComprimi() {
    if (running) return;
    running = true;
    windowHooks.open = openWindow;
    windowHooks.close = closeWindow;
    FluxDispatcher.addInterceptor(intercept);
}

export function stopComprimi() {
    if (!running) return;
    running = false;

    // the dispatcher has no call to take an interceptor out (same as Equicord's FileUpload)
    const interceptors = FluxDispatcher._interceptors;
    const at = Array.isArray(interceptors) ? interceptors.indexOf(intercept) : -1;
    if (at > -1) interceptors.splice(at, 1);

    cancelAll();
}
