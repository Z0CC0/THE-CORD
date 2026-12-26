/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// THE CORD: the stream info row of the stream preview gallery. The streamInfo switch and the streamInfoWhen
// select are one segmented control Off / Always / Only while Live (same look as the slideshow row); the
// CustomRPC fields open under it. StreamInfoSettings draws the same row on the plugin settings page, where it
// shows only while the gallery cannot be opened (Custom Preview off).

import { useState } from "@webpack/common";

import { cl } from "../customstream/utils";
import { settings } from "../settings";
import { RPCSettings } from "./RpcSettings";

const MODES = [
    { value: "off", label: "Off", note: "Others see what Discord detects, or nothing" },
    { value: "always", label: "Always", note: "Others see your activity, even when you are not streaming" },
    { value: "live", label: "Only while Live", note: "Your activity appears when you go Live and goes away when you stop" }
] as const;

export function StreamInfoControls() {
    const { streamInfo, streamInfoWhen } = settings.use(["streamInfo", "streamInfoWhen"]);
    const current = !streamInfo ? MODES[0] : MODES.find(mode => mode.value === streamInfoWhen) ?? MODES[1];
    const [open, setOpen] = useState(false);

    // each write refreshes the activity through the onChange of its option (../settings.ts)
    function pick(value: typeof MODES[number]["value"]) {
        if (value === "off") {
            settings.store.streamInfo = false;
        } else {
            settings.store.streamInfoWhen = value;
            settings.store.streamInfo = true;
        }
    }

    return (
        <div className={cl("options")}>
            <div className={cl("option")}>
                <span className={cl("option-text")}>
                    <span className={cl("option-title")}>Stream info</span>
                    <span className={cl("option-note")}>{current.note}</span>
                </span>
                <div className={cl("segmented")} role="radiogroup" aria-label="Stream info">
                    {MODES.map(mode => (
                        <button
                            key={mode.value}
                            type="button"
                            role="radio"
                            aria-checked={current.value === mode.value}
                            className={cl("segment", { "segment-active": current.value === mode.value })}
                            onClick={() => pick(mode.value)}
                        >
                            {mode.label}
                        </button>
                    ))}
                </div>
                <div className={cl("segmented")}>
                    <button
                        type="button"
                        aria-expanded={open}
                        className={cl("segment", { "segment-active": open })}
                        onClick={() => setOpen(!open)}
                    >
                        {open ? "Hide fields" : "Edit info"}
                    </button>
                </div>
            </div>
            {open && (
                <div className="tc-vocale-info-panel">
                    <RPCSettings />
                </div>
            )}
        </div>
    );
}

/** The row on the plugin settings page; the wrapper carries the colours the gallery root defines. */
export function StreamInfoSettings() {
    return (
        <div className={cl("root")}>
            <StreamInfoControls />
        </div>
    );
}
