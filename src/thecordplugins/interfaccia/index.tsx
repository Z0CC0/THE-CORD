/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Interfaccia: Discord's interface as pieces to place as you please.
 *  - a layout is a JSON document (model.ts) that the engine turns into CSS under one class on <html> (engine.ts)
 *  - every selector that points at Discord is in anchors.ts; a piece that is not found gets no rule
 *  - built-in layouts (builtins.ts), the user's own in DataStore (store.ts)
 *  - a builder drawn over the live interface (builder.tsx) and a code view (settings.tsx)
 *  - "Keep this layout?" with a countdown, and a panic shortcut back to Discord's own layout (runtime.ts)
 * No webpack patch: Discord's code is not touched, only styled.
 */

import "./style.css";

import definePlugin from "@utils/types";

import { type AnchorId } from "./anchors";
import { closeBuilder, openBuilder } from "./builder";
import { comboFromEvent, recorder } from "./keys";
import { translations } from "./lang";
import { mountOverlay, unmountOverlay } from "./overlay";
import { applyLayout, check, type CheckRow, getHistory, type HistoryEntry, panic, refreshSoon, runtime, setConfirmSeconds, startRuntime, stopRuntime } from "./runtime";
import { settings } from "./settings";
import { allLayouts, loadStore } from "./store";

let started = false;

function onKeyDown(event: KeyboardEvent) {
    if (event.repeat || recorder.active) return;
    const combo = comboFromEvent(event);
    if (!combo) return;

    const act = (run: () => void) => {
        event.preventDefault();
        event.stopPropagation();
        run();
    };

    if (combo === (settings.store.panicKeybind || "ctrl+alt+shift+0")) return act(panic);
    if (settings.store.builderKeybind && combo === settings.store.builderKeybind) {
        return act(() => runtime.builderOpen ? closeBuilder() : openBuilder());
    }
    if (runtime.builderOpen) return;
    const target = allLayouts().find(l => l.keybind && l.keybind === combo);
    if (target) act(() => applyLayout(target.id, { reason: "shortcut" }));
}

/** Navigation swaps what is inside the chat: the pieces there are looked at again (the stylesheet does not change). */
const whenRunning = (reason: string) => () => {
    if (started) refreshSoon(reason);
};

export default definePlugin({
    name: "Interfaccia",
    description: "Rearrange Discord's interface as an app made of pieces: dock, resize, hide or float the server bar, the channel list, the chat, the members and the bars, with ready-made layouts, a builder over the live interface and a code view",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Appearance", "Customisation"],
    enabledByDefault: true,
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    flux: {
        CHANNEL_SELECT: whenRunning("navigation"),
        WINDOW_RESIZED: whenRunning("window resized"),
    },

    async start() {
        started = true;
        setConfirmSeconds(settings.store.confirmSeconds);
        await loadStore();
        // stop() may have run while the layouts were being read
        if (!started) return;
        window.addEventListener("keydown", onKeyDown, true);
        mountOverlay();
        startRuntime();
    },

    stop() {
        started = false;
        window.removeEventListener("keydown", onKeyDown, true);
        stopRuntime();
        unmountOverlay();
    },

    /** For the console: per anchor, which selector matched and the element's box. */
    check(): Record<AnchorId, CheckRow> {
        return check();
    },

    /** For the console: what the layout did and why (applied, cleared, reverted, anchors lost and back, class put back). */
    history(): HistoryEntry[] {
        return getHistory();
    },

    /** For the console: open the builder on the layout in use. */
    openBuilder() {
        openBuilder();
    },

    /** For the console: Discord's own layout, at once. */
    panic() {
        panic();
    },
});
