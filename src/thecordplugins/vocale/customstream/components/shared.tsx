/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from customStream-Vencord by TopQ (https://github.com/MrTopQ/customStream-Vencord, GPL-3.0-or-later).
// Changes: messages from ../locales/en instead of the i18n proxy; the Vocale settings keys are watched
// (customPreview, previewSlideshow) and replaceEnabled comes from customPreview.

import { ApplicationStreamingStore, useEffect, useState, useStateFromStores } from "@webpack/common";

import { findImage, getActiveProfile, libraryChanged, StoredImage } from "../library";
import { T } from "../locales/en";
import { airChanged, getPendingImage, getSentImage, getUpcomingIndex, getUploader } from "../onAir";
import { UploaderState } from "../schedule";
import { settings } from "../settings";
import { loadThumb, peekThumb } from "../thumbs";
import { cl, logger, useEmitter } from "../utils";

export function Thumb({ image, className }: { image: StoredImage; className?: string; }) {
    const [url, setUrl] = useState(() => peekThumb(image.id));

    useEffect(() => {
        const ready = peekThumb(image.id);
        setUrl(ready);
        if (ready) return;

        let alive = true;
        loadThumb(image).then(
            next => alive && setUrl(next),
            error => logger.error("Could not render a thumbnail", error)
        );
        return () => { alive = false; };
    }, [image.id]);

    return url
        ? <img src={url} className={cl("thumb", className)} alt="" draggable={false} decoding="async" />
        : <div className={cl("thumb", "thumb-pending", className)} />;
}

/** One text node per sentence, so the Lingua plugin can translate each one. */
export function Sentences({ parts }: { parts: readonly string[]; }) {
    return (
        <>
            {parts.map((part, i) => (
                <span key={i}>{i > 0 && " "}{part}</span>
            ))}
        </>
    );
}

export interface AirView {
    live: boolean;
    connecting: boolean;
    previewDisabled: boolean;
    replaceEnabled: boolean;
    imageCount: number;
    uploader: UploaderState;
    sentImage: StoredImage | null;
    sentLabel: string | null;
    pendingImage: StoredImage | null;
    pendingLabel: string | null;
    upcomingImage: StoredImage | null;
    upcomingIndex: number;
    upcomingLabel: string | null;
    shownImage: StoredImage | null;
}

function labelFor(image: StoredImage | null, activeProfileId: string): string | null {
    if (!image) return null;

    const found = findImage(image.id);
    if (!found) return T.deletedImage;
    if (found.profile.id === activeProfileId) return `#${found.index + 1}`;
    return T.imageFromProfile(`#${found.index + 1}`, found.profile.name);
}

export function useAirView(): AirView {
    useEmitter(airChanged);
    useEmitter(libraryChanged);
    const { customPreview: replaceEnabled } = settings.use(["customPreview", "previewSlideshow"]);

    const live = useStateFromStores([ApplicationStreamingStore], () => ApplicationStreamingStore.getCurrentUserActiveStream() != null);
    const connecting = useStateFromStores([ApplicationStreamingStore], () => (ApplicationStreamingStore.getCurrentUserActiveStream() as { state?: string; } | null)?.state === "CONNECTING");
    const previewDisabled = useStateFromStores(
        [ApplicationStreamingStore],
        () => ApplicationStreamingStore.getStreamerActiveStreamMetadata()?.previewDisabled === true
    );

    const profile = getActiveProfile();
    const uploader = getUploader();
    const upcomingIndex = getUpcomingIndex(profile);
    const upcomingImage = profile.images[upcomingIndex] ?? null;
    const sentImage = getSentImage();
    const pendingImage = getPendingImage();
    const hasSent = live && uploader.sentAt > 0;
    const isSending = live && !hasSent && pendingImage != null;

    return {
        live,
        connecting,
        previewDisabled,
        replaceEnabled,
        imageCount: profile.images.length,
        uploader,
        sentImage,
        sentLabel: labelFor(sentImage, profile.id),
        pendingImage,
        pendingLabel: labelFor(pendingImage, profile.id),
        upcomingImage,
        upcomingIndex,
        upcomingLabel: upcomingImage ? `#${upcomingIndex + 1}` : null,
        shownImage: hasSent ? sentImage : isSending ? pendingImage : replaceEnabled ? upcomingImage : null
    };
}
