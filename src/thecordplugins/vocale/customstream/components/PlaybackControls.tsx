/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from customStream-Vencord by TopQ (https://github.com/MrTopQ/customStream-Vencord, GPL-3.0-or-later).
// Changes: the "Use my images" switch is gone (it is the Custom Preview option of the plugin and needs a
// restart, the gallery only exists while it is on); the Slideshow switch and the Order segmented control
// became one segmented control Off / In order / Random bound to the previewSlideshow select of Vocale.

import { T } from "../locales/en";
import { settings } from "../settings";
import { cl } from "../utils";

const MODES = [
    { value: "off", label: T.slideshowOff, note: T.noteSlideshowOff },
    { value: "order", label: T.inOrder, note: T.noteInOrder },
    { value: "random", label: T.shuffle, note: T.noteShuffle }
] as const;

export function PlaybackControls() {
    const { previewSlideshow } = settings.use(["previewSlideshow"]);
    const current = MODES.find(mode => mode.value === previewSlideshow) ?? MODES[0];

    return (
        <div className={cl("options")}>
            <div className={cl("option")}>
                <span className={cl("option-text")}>
                    <span className={cl("option-title")}>{T.slideshow}</span>
                    <span className={cl("option-note")}>{current.note}</span>
                </span>
                <div className={cl("segmented")} role="radiogroup" aria-label={T.orderAria}>
                    {MODES.map(mode => (
                        <button
                            key={mode.value}
                            type="button"
                            role="radio"
                            aria-checked={current.value === mode.value}
                            className={cl("segment", { "segment-active": current.value === mode.value })}
                            onClick={() => { settings.store.previewSlideshow = mode.value; }}
                        >
                            {mode.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
