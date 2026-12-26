/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The status of the hold in the plugin's settings, with "Check now" and "Update now".
// Each line is one text node: the Lingua plugin translates them whole (lang/).

import { useSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { Flex } from "@components/Flex";
import { Paragraph } from "@components/Paragraph";
import { Margins } from "@utils/margins";
import { useEffect, useState } from "@webpack/common";

import { confirmUpdate, Native, recordWebBuild, type WebBuild } from "./hold";
import type { HoldStatus } from "./native";

function day(time: number) {
    return new Date(time).toLocaleDateString();
}

function stateLine(status: HoldStatus): string {
    switch (status.reason) {
        case "unsupported": return "Not available here: the hold was written and checked only for Discord on Windows x64.";
        case "off": return "The hold is off: Discord updates by itself.";
        case "restart": return "Turned on. Restart Discord to start holding.";
        case "not-loaded": return "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.";
        case "released": return "Update allowed: Discord installs it at its next start.";
        case "expired": return "The hold has ended by itself after the maximum number of days: Discord updates by itself.";
        case "unsafe": return "Not holding: this install is in the middle of an update, so Discord's updater is left alone.";
        case "holding": return `Holding Discord ${status.host}.`;
    }
}

function waitingLine(status: HoldStatus): string {
    const { pending } = status;
    if (!pending) {
        return status.lastCheck
            ? `No update waiting, checked on ${new Date(status.lastCheck).toLocaleString()}.`
            : "No update waiting that is known of: Discord's update server has not been asked yet.";
    }

    const what = pending.host ? `Discord ${pending.host}` : "newer native modules";
    return status.expiresAt
        ? `Waiting: ${what}, first seen on ${day(pending.since)}. The hold ends by itself on ${day(status.expiresAt)}.`
        : `Waiting: ${what}, first seen on ${day(pending.since)}.`;
}

function webLine(web: WebBuild | null): string {
    return web
        ? `Web interface: build ${web.build}, loaded here since ${day(web.since)}. It is not held: every start or reload of Discord loads the newest one.`
        : "Web interface: not held, every start or reload of Discord loads the newest one.";
}

export function HoldPanel() {
    // the switch above changes what the main process answers
    const { holdDiscordUpdates, holdMaxDays } = useSettings(["plugins.Sistema.holdDiscordUpdates", "plugins.Sistema.holdMaxDays"]).plugins.Sistema ?? {};
    const [status, setStatus] = useState<HoldStatus | null>(null);
    const [web, setWeb] = useState<WebBuild | null>(null);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        let alive = true;
        Native?.holdStatus().then(s => alive && setStatus(s)).catch(() => { });
        recordWebBuild().then(seen => alive && setWeb(seen?.current ?? null)).catch(() => { });
        return () => {
            alive = false;
        };
    }, [holdDiscordUpdates, holdMaxDays]);

    const native = Native;
    if (!native || !status) {
        return <Paragraph>{native ? "Reading the state of the hold" : "Not available here: the hold was written and checked only for Discord on Windows x64."}</Paragraph>;
    }

    const supported = status.reason !== "unsupported";
    const on = supported && status.reason !== "off";

    const check = async () => {
        setBusy(true);
        try {
            setStatus(await native.holdCheck());
        } catch {
            // the lines keep what they showed
        }
        setBusy(false);
    };

    return (
        <div>
            <Paragraph>{stateLine(status)}</Paragraph>
            {on && <Paragraph className={Margins.top8}>{waitingLine(status)}</Paragraph>}
            {on && status.lastCheckError && (
                <Paragraph className={Margins.top8}>{`Discord's update server could not be asked: ${status.lastCheckError}`}</Paragraph>
            )}
            <Paragraph className={Margins.top8}>{webLine(web)}</Paragraph>
            {status.webLive && web && (
                <Paragraph className={Margins.top8}>
                    {status.webLive === web.hash
                        ? "The newest web build is the one you are running."
                        : "A newer web build is out: the next start or reload of Discord loads it."}
                </Paragraph>
            )}
            {supported && (
                <Flex gap="0.5em" className={Margins.top8}>
                    <Button size="small" variant="secondary" disabled={busy} onClick={check}>Check now</Button>
                    {status.reason === "holding" && status.pending && (
                        <Button size="small" onClick={() => confirmUpdate(status)}>Update now</Button>
                    )}
                </Flex>
            )}
        </div>
    );
}
