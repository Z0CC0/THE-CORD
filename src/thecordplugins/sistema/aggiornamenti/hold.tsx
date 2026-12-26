/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// What the reminder and the settings panel share. Must not import ../settings (see settings.ts).

import { DataStore } from "@api/index";
import { Paragraph } from "@components/Paragraph";
import { Margins } from "@utils/margins";
import { relaunch } from "@utils/native";
import type { PluginNative } from "@utils/types";
import { Alerts, showToast } from "@webpack/common";

import type { HoldStatus } from "./native";

export const Native = IS_DISCORD_DESKTOP
    ? VencordNative.pluginHelpers.Sistema as PluginNative<typeof import("./native")> | undefined
    : undefined;

const WEB_BUILD_KEY = "sistema-hold-web-build";
export const LATER_HOURS = 24;

/** The web interface this window is running, and since when this PC has been getting it. */
export interface WebBuild {
    build: string;
    hash: string;
    since: number;
}

/** Build number and hash Discord writes into its page (window.GLOBAL_ENV: BUILD_NUMBER, VERSION_HASH). */
function runningWebBuild(): { build: string; hash: string; } | null {
    const env = window.GLOBAL_ENV;
    const build = env?.BUILD_NUMBER;
    const hash = env?.VERSION_HASH;
    if (build == null || typeof hash !== "string") return null;
    return { build: String(build), hash };
}

/** Remembers the running web build; `previous` is the build of the last start when it was a different one. */
export async function recordWebBuild(): Promise<{ current: WebBuild; previous: string | null; } | null> {
    const running = runningWebBuild();
    if (!running) return null;

    const saved = await DataStore.get<WebBuild>(WEB_BUILD_KEY);
    if (saved?.hash === running.hash) return { current: saved, previous: null };

    const current: WebBuild = { ...running, since: Date.now() };
    await DataStore.set(WEB_BUILD_KEY, current);
    return { current, previous: saved?.build ?? null };
}

function replacementText(status: HoldStatus) {
    return status.pending?.host
        ? `Discord ${status.pending.host} will replace ${status.host}.`
        : "Newer native modules will replace the ones you have.";
}

/** The two choices. "Update now" lifts the hold and restarts Discord, which then updates itself on its splash screen. */
export function confirmUpdate(status: HoldStatus) {
    Alerts.show({
        title: "Update Discord now?",
        body: (
            <>
                <Paragraph>{replacementText(status)}</Paragraph>
                <Paragraph className={Margins.top8}>
                    Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.
                </Paragraph>
                <Paragraph className={Margins.top8}>
                    The restart also loads the newest web interface, as every start of Discord does.
                </Paragraph>
            </>
        ),
        confirmText: "Update now",
        cancelText: "Later",
        onConfirm: async () => {
            let lifted = false;
            try {
                lifted = await Native?.holdRelease() ?? false;
            } catch {
                // reported below
            }
            if (lifted) relaunch();
            else showToast({ text: "The hold could not be lifted. Turn the option off to update.", variant: "critical", duration: 6000, position: "bottom" });
        },
        onCancel: () => void Native?.holdSnooze(LATER_HOURS).catch(() => { })
    });
}
