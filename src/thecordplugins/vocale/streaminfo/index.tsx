/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's CustomRPC (src/plugins/customRPC, GPL-3.0-or-later), the copy shipped in Testcord
// (with presets). What others see about your stream comes from your activity (Discord's LocalActivityStore
// adds the shared game while you are Live), so this is how the stream info gets changed.
// Changes: a feature group of the Vocale plugin, not a plugin of its own: definePlugin, toolboxActions and
// settingsAboutComponent are gone (the warning cards and the preview are drawn by ./RpcSettings.tsx); the
// options live in ../settings.ts (enablePresence became streamInfo, config became streamInfoConfig). THE CORD
// additions: streamInfoWhen (show the activity only while you are Live) and two timestamp modes, LIVE (since
// you went Live) and AGO (started N minutes ago). Your Live state is followed through the change listener of
// ApplicationStreamingStore, not through stream events. setRpc lets only the last call send, builds the
// activity only when it goes out and does nothing while Vocale is stopped; the CUSTOM timestamp loop follows
// the options (CustomRPC started it once, at plugin start).

import { getUserSettingLazy } from "@api/UserSettings";
import { isTruthy } from "@utils/guards";
import { Logger } from "@utils/Logger";
import { Activity } from "@vencord/discord-types";
import { ActivityType } from "@vencord/discord-types/enums";
import { findByCodeLazy, findComponentByCodeLazy } from "@webpack";
import { ApplicationAssetUtils, ApplicationStreamingStore, FluxDispatcher } from "@webpack/common";

import { settings } from "../settings";

export const useProfileThemeStyle = findByCodeLazy("profileThemeStyle:", "--profile-gradient-primary-color");
export const ActivityView = findComponentByCodeLazy(".party?(0", "USER_PROFILE_ACTIVITY");

export const ShowCurrentGame = getUserSettingLazy<boolean>("status", "showCurrentGame")!;

async function getApplicationAsset(key: string): Promise<string> {
    try {
        return (await ApplicationAssetUtils.fetchAssetIds(settings.store.appID!, [key]))[0];
    } catch (e) {
        new Logger("CustomRPC").warn("Failed to fetch application asset ID", e);
        return key;
    }
}

export const enum TimestampMode {
    NONE,
    NOW,
    TIME,
    CUSTOM,
    // THE CORD additions
    LIVE,
    AGO,
}

export interface RpcConfig {
    appID?: string;
    appName?: string;
    details?: string;
    detailsURL?: string;
    state?: string;
    stateURL?: string;
    type?: ActivityType;
    streamLink?: string;
    timestampMode?: TimestampMode;
    startTime?: number;
    endTime?: number;
    startMinutesAgo?: number;
    imageBig?: string;
    imageBigURL?: string;
    imageBigTooltip?: string;
    imageSmall?: string;
    imageSmallURL?: string;
    imageSmallTooltip?: string;
    buttonOneText?: string;
    buttonOneURL?: string;
    buttonTwoText?: string;
    buttonTwoURL?: string;
    partySize?: number;
    partyMaxSize?: number;
}

/** The settings keys a preset saves and loads (the Vocale settings hold much more than these). */
export const RPC_CONFIG_KEYS: Array<keyof RpcConfig> = [
    "appID", "appName", "details", "detailsURL", "state", "stateURL", "type", "streamLink",
    "timestampMode", "startTime", "endTime", "startMinutesAgo",
    "imageBig", "imageBigURL", "imageBigTooltip", "imageSmall", "imageSmallURL", "imageSmallTooltip",
    "buttonOneText", "buttonOneURL", "buttonTwoText", "buttonTwoURL", "partySize", "partyMaxSize"
];

// ---- THE CORD: Live state, for streamInfoWhen and the LIVE / AGO timestamps
let liveSince: number | null = null;
let agoAnchor: number | null = null;

function isLive() {
    return ApplicationStreamingStore.getCurrentUserActiveStream() != null;
}

/**
 * Change listener of ApplicationStreamingStore (the store also changes for other people's streams):
 * refreshes the activity only when your own Live state changed. A listener on the store, not on the four
 * stream events, so a stream that drops without STREAM_DELETE still ends the Live state here.
 */
function onStreamStateChanged() {
    const live = isLive();
    if (live === (liveSince != null)) return;
    liveSince = live ? Date.now() : null;
    if (settings.store.streamInfo) void setRpc();
}

/** AGO counts from the moment the activity is set up; changing the minutes starts it again. */
export function resetAgoAnchor() {
    agoAnchor = null;
}

/** @param goingOut true only for the activity that is sent: the preview must not fix the AGO anchor. */
export async function createActivity(goingOut = false): Promise<Activity | undefined> {
    const {
        appID,
        appName,
        details,
        detailsURL,
        state,
        stateURL,
        type,
        streamLink,
        startTime,
        endTime,
        startMinutesAgo,
        imageBig,
        imageBigURL,
        imageBigTooltip,
        imageSmall,
        imageSmallURL,
        imageSmallTooltip,
        buttonOneText,
        buttonOneURL,
        buttonTwoText,
        buttonTwoURL,
        partyMaxSize,
        partySize,
        timestampMode
    } = settings.store;

    if (!appName) return;

    const activity: Activity = {
        application_id: appID || "0",
        name: appName,
        state,
        details,
        type: type ?? ActivityType.PLAYING,
        flags: 1 << 0,
    };

    if (type === ActivityType.STREAMING) activity.url = streamLink;

    switch (timestampMode) {
        case TimestampMode.NOW:
            activity.timestamps = {
                start: Date.now()
            };
            break;
        case TimestampMode.TIME:
            activity.timestamps = {
                start: Date.now() - (new Date().getHours() * 3600 + new Date().getMinutes() * 60 + new Date().getSeconds()) * 1000
            };
            break;
        case TimestampMode.CUSTOM:
            if (startTime || endTime) {
                activity.timestamps = {};
                if (startTime && endTime && endTime > startTime) {
                    // no loop runs while the activity is not going out (the preview): count from now, not from 1970
                    const anchor = getLoopAnchor() || Date.now();
                    activity.timestamps.start = anchor;
                    activity.timestamps.end = anchor + (endTime - startTime);
                } else {
                    if (startTime) activity.timestamps.start = startTime;
                    if (endTime) activity.timestamps.end = endTime;
                }
            }
            break;
        case TimestampMode.LIVE:
            if (liveSince != null) activity.timestamps = { start: liveSince };
            break;
        case TimestampMode.AGO: {
            const start = agoAnchor ?? Date.now() - (startMinutesAgo ?? 0) * 60_000;
            if (goingOut) agoAnchor = start;
            activity.timestamps = { start };
            break;
        }
        case TimestampMode.NONE:
        default:
            break;
    }

    if (detailsURL) {
        activity.details_url = detailsURL;
    }

    if (stateURL) {
        activity.state_url = stateURL;
    }

    if (buttonOneText) {
        activity.buttons = [
            buttonOneText,
            buttonTwoText
        ].filter(isTruthy);

        activity.metadata = {
            button_urls: [
                buttonOneURL,
                buttonTwoURL
            ].filter(isTruthy)
        };
    }

    if (imageBig) {
        activity.assets = {
            large_image: await getApplicationAsset(imageBig),
            large_text: imageBigTooltip || undefined,
            large_url: imageBigURL || undefined
        };
    }

    if (imageSmall) {
        activity.assets = {
            ...activity.assets,
            small_image: await getApplicationAsset(imageSmall),
            small_text: imageSmallTooltip || undefined,
            small_url: imageSmallURL || undefined
        };
    }

    if (partyMaxSize && partySize) {
        activity.party = {
            size: [partySize, partyMaxSize]
        };
    }

    for (const k in activity) {
        if (k === "type") continue;
        const v = activity[k];
        if (!v || v.length === 0)
            delete activity[k];
    }

    return activity;
}

function sendActivity(activity: Activity | null) {
    FluxDispatcher.dispatch({
        type: "LOCAL_ACTIVITY_UPDATE",
        activity,
        socketId: "CustomRPC",
    });
}

// the options' onChange reaches setRpc while Vocale is stopped too
let running = false;
// each call waits for its own asset lookups: without this an older "on" could land after a newer "off"
let rpcRun = 0;

export async function setRpc(disable?: boolean) {
    if (!running) return;
    const run = ++rpcRun;

    const hidden = !settings.store.streamInfo || (settings.store.streamInfoWhen === "live" && !isLive());
    // a forced refresh (the off / on pair after an edit) leaves the AGO count and the loop as they are
    if (disable === undefined) {
        if (hidden) agoAnchor = null;
        syncTimestampLoop(!hidden);
    }

    // always one tick later, also when turning off: this can be called from inside a Flux dispatch
    const activity = await ((disable ?? hidden) ? null : createActivity(true));
    if (run !== rpcRun) return;

    sendActivity(activity ?? null);
}

let loopInterval: ReturnType<typeof setInterval> | undefined;
let loopAnchor = 0;
let loopDuration = 0;

function getLoopAnchor() {
    return loopAnchor;
}

/** Runs the loop only while a CUSTOM start / end pair is going out, and starts it over when the pair changes. */
function syncTimestampLoop(goingOut: boolean) {
    const { timestampMode, startTime, endTime } = settings.store;
    const duration = goingOut && timestampMode === TimestampMode.CUSTOM && startTime && endTime ? endTime - startTime : 0;
    if (duration <= 0) {
        stopTimestampLoop();
        return;
    }
    if (loopInterval !== undefined && duration === loopDuration) return;

    stopTimestampLoop();
    loopDuration = duration;
    loopAnchor = Date.now();

    loopInterval = setInterval(() => {

        if (Date.now() >= loopAnchor + duration) {
            loopAnchor = Date.now();
            setRpc();
        }
    }, 1000);
}

function stopTimestampLoop() {
    if (loopInterval !== undefined) {
        clearInterval(loopInterval);
        loopInterval = undefined;
    }
    loopAnchor = 0;
    loopDuration = 0;
}

export function startStreamInfo() {
    running = true;
    liveSince = isLive() ? Date.now() : null;
    agoAnchor = null;
    // FluxStore change listener, as the engine does on ThemeStore (src/api/Themes.ts, initQuickCssThemeStore)
    ApplicationStreamingStore.addChangeListener(onStreamStateChanged);
    void setRpc();
}

export function stopStreamInfo() {
    ApplicationStreamingStore.removeChangeListener(onStreamStateChanged);
    stopTimestampLoop();
    running = false;
    // nothing still waiting for its assets may send after this
    rpcRun++;
    sendActivity(null);
}

/**
 * Discord hides buttons on your own Rich Presence for some reason. This patch disables that behaviour
 * (CustomRPC's patch, verbatim).
 */
export const streamInfoPatches = [
    {
        find: ".USER_PROFILE_ACTIVITY_BUTTONS),",
        replacement: {
            match: /.getId\(\)===\i.id/,
            replace: "$& && false"
        },
    }
];
