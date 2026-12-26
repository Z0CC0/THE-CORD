/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Vocale: things about voice channels.
 *  - stream preview: right click someone who is Live to see a snapshot of
 *    their screen share, without joining the channel (adapted from Vencord's
 *    BiggerStreamPreview, GPL-3.0-or-later). The snapshot is the periodic
 *    thumbnail Discord already serves; it only exists while they are Live.
 *  - custom stream preview: send your own image as your stream preview
 *    instead of a frame of your screen, with profiles, slideshow and a
 *    gallery that shows what viewers see (adapted from customStream-Vencord
 *    by TopQ, GPL-3.0-or-later; code in ./customstream).
 *  - fake voice states: Testcord's FakeVoicePremium (GPL-3.0-or-later), the
 *    plugin the user had on in Testcord, copied line by line into ./fakevoice:
 *    fake mute, deafen, camera, stream and activity, cut mic, presets with one
 *    button each, device and voice channel menus, keybinds, slash commands.
 *    The buttons sit in the user panel through the patch that makes room for
 *    them, from Equicord's UserAreaAPI (src/equicordplugins/_api/userArea.ts,
 *    GPL-3.0-or-later), since this engine has no UserAreaAPI.
 */

import "./customstream/style.css";

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import ErrorBoundary from "@components/ErrorBoundary";
import { ScreenshareIcon } from "@components/Icons";
import { openImageModal } from "@utils/discord";
import definePlugin from "@utils/types";
import { ApplicationStream, Stream, User } from "@vencord/discord-types";
import { findByCodeLazy, findCssClassesLazy } from "@webpack";
import { ApplicationStreamingStore, ApplicationStreamPreviewStore, Menu, React, showToast } from "@webpack/common";

import {
    changePreviewContextPatch,
    customStreamFlux,
    ensureCustomThumbnail,
    isOwnStreamEvent,
    nextPreviewFrame,
    onUploadDone,
    onUploadFailed,
    openGallery,
    pickThumbnail,
    startCustomStream,
    stopCustomStream,
    StreamPreviewPanelButton,
    willSendCustom
} from "./customstream";
import { logger } from "./customstream/utils";
import {
    fakeIconClass,
    fakeVoiceCommands,
    fakeVoiceContextMenus,
    fakeVoiceFlux,
    fakeVoicePatches,
    FakeVoiceUserAreaButtons,
    selfFake,
    selfViewPatches,
    shouldOpenEmbeddedActivity,
    shouldOpenStreamPip,
    startFakeVoice,
    stopFakeVoice,
    toggle
} from "./fakevoice";
import { translations } from "./lang";
import { settings } from "./settings";
import { startStreamInfo, stopStreamInfo, streamInfoPatches } from "./streaminfo";

// ---- stream preview ------------------------------------------------------

/*
 * Discord's own fetch action for a stream preview (the function that
 * dispatches STREAM_PREVIEW_FETCH_START; the quoted string occurs once in
 * the bundle of 2026-10-27). Change from Vencord's BiggerStreamPreview: in
 * this Discord build ApplicationStreamPreviewStore.getPreviewURL is
 * synchronous and only reads a cache that Discord fills when its own hover
 * component calls this action, so without calling it first the URL is
 * undefined unless the stream was hovered a moment ago, and nothing opens.
 * We copy Discord's flow: fetch (the action itself skips the request when
 * the cache is fresh, a fetch is in flight or it failed five times), then
 * read the store.
 */
const fetchStreamPreview = findByCodeLazy('"STREAM_PREVIEW_FETCH_START"') as
    (guildId: string | null, channelId: string, ownerId: string) => Promise<void>;

const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

async function viewPreview({ guildId, channelId, ownerId }: ApplicationStream | Stream) {
    try {
        await fetchStreamPreview(guildId, channelId, ownerId);
    } catch (error) {
        logger.error("Stream preview fetch failed", error);
    }

    let url = ApplicationStreamPreviewStore.getPreviewURL(guildId, channelId, ownerId);
    // a fetch started by Discord's hover component may still be in flight
    for (let i = 0; !url && i < 10 && ApplicationStreamPreviewStore.getIsPreviewLoading(guildId, channelId, ownerId); i++) {
        await sleep(200);
        url = ApplicationStreamPreviewStore.getPreviewURL(guildId, channelId, ownerId);
    }

    if (!url) {
        // Discord only has a preview after the streamer's first upload, a few seconds after going live
        showToast({ text: "No stream preview available yet", variant: "critical" });
        return;
    }
    openImageModal({ url, height: 720, width: 1280 });
}

function addPreviewItem(children: Array<React.ReactNode>, userId: string | bigint) {
    const stream = ApplicationStreamingStore.getAnyStreamForUser(userId);
    if (!stream) return;

    children.push(
        <Menu.MenuSeparator />,
        <Menu.MenuItem
            id="tc-vocale-stream-preview"
            label="View stream preview"
            icon={ScreenshareIcon}
            leadingAccessory={{ type: "icon", icon: ScreenshareIcon }}
            action={() => viewPreview(stream)}
        />
    );
}

const userContextPatch: NavContextMenuPatchCallback = (children, { user }: { user?: User; }) => {
    if (settings.store.streamPreview && user) addPreviewItem(children, user.id);
};

const streamContextPatch: NavContextMenuPatchCallback = (children, props: { stream: Stream; }) => {
    if (settings.store.streamPreview && props.stream) addPreviewItem(children, props.stream.ownerId);
    // "Change stream preview" on your own stream (custom stream preview)
    changePreviewContextPatch(children, props);
};

// the class Discord gives the icons of the account panel (from Equicord's UserAreaAPI,
// src/equicordplugins/_api/userArea.ts, GPL-3.0-or-later): Testcord hands it to the
// user area buttons as iconForeground
const accountClasses = findCssClassesLazy("iconForeground", "accountPopoutButtonWrapper");

/** The buttons of the account panel, from the one patch on that module. */
const UserAreaButtons = ErrorBoundary.wrap(({ nameplate }: { nameplate?: unknown; }) => {
    const { userAreaButton } = settings.use(["userAreaButton"]);
    return (
        <>
            {userAreaButton && <FakeVoiceUserAreaButtons nameplate={nameplate} iconForeground={accountClasses.iconForeground} hideTooltips={false} />}
            <StreamPreviewPanelButton nameplate={nameplate} onOpen={openGallery} />
        </>
    );
}, { noop: true });

/** Older Vocale settings (port of FakeMuteDeafen) to FakeVoicePremium's, once. */
function migrateFakeVoiceSettings() {
    const store = settings.store as any;
    const hadOldLayout = store.contextMenuItems !== undefined || store.combinedContextItem !== undefined
        || store.slashCommands !== undefined;
    if (!hadOldLayout) return;

    // the device menu option: older "contextMenu" + "combinedContextItem", then "contextMenuItems"
    const oldMenu = store.contextMenuItems
        ?? (store.combinedContextItem !== undefined && store.contextMenu === false ? "none" : "separate");
    store.deviceContextMenu = oldMenu !== "none";
    store.contextMenu = true;
    // the old plugin kept the fake state in memory: these were leftovers and false, while
    // in FakeVoicePremium they choose what the button fakes. Testcord values this migration keeps:
    // mute and deafen on, stream, game and camera off
    store.fakeMute = true;
    store.fakeDeafen = true;
    store.fakeStream = false;
    store.fakeGame = false;
    store.fakeCam = false;
    // Testcord keybinds, when the old Vocale defaults were still there
    if (store.muteKeybind === "ctrl+j") store.muteKeybind = "ctrl+y";
    if (store.deafenKeybind === "ctrl+l") store.deafenKeybind = "ctrl+u";
    delete store.contextMenuItems;
    delete store.combinedContextItem;
    delete store.slashCommands;
}

/**
 * One feature group's start or stop. A group that throws (a webpack find gone stale) must not take the
 * other groups down, nor what the engine does after start() and stop(): commands, flux, context menus.
 */
function guarded(what: string, run: () => void) {
    try {
        run();
    } catch (error) {
        logger.error(`${what} failed`, error);
    }
}

export default definePlugin({
    name: "Vocale",
    description: "Stream preview without joining, your own image as your stream preview, and fake mute / deafen (others see the icon, your audio is untouched)",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Voice", "Media", "Privacy"],
    enabledByDefault: true,
    // the fake voice slash commands need the commands engine loaded
    // UserSettingsAPI: the stream info reads the "share your activity" setting (CustomRPC needs it too)
    dependencies: ["CommandsAPI", "UserSettingsAPI"],
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    contextMenus: {
        "user-context": userContextPatch,
        "stream-context": streamContextPatch,
        ...fakeVoiceContextMenus,
    },

    commands: fakeVoiceCommands,

    patches: [
        // fake voice states (Testcord's FakeVoicePremium, see ./fakevoice)
        ...fakeVoicePatches,
        ...selfViewPatches,
        // stream info: show the buttons of your own activity (CustomRPC, see ./streaminfo)
        ...streamInfoPatches,
        {
            // user panel: put our buttons before mute / deafen / settings
            // (patch from Equicord's UserAreaAPI, verified on the Discord bundle of 2026-10-27)
            find: "#{intl::USER_PROFILE_ACCOUNT_POPOUT_BUTTON_A11Y_LABEL}",
            predicate: () => settings.store.userAreaButton || settings.store.previewPanelButton,
            replacement: [
                {
                    match: /children:\[(?=.{0,50}accountContainerRef:\i)/,
                    replace: "children:[$self.renderUserAreaButton(arguments[0]),"
                },
                {
                    // keep the panel from shrinking the name when there is one button more
                    match: /(?<=\{ref:\i,)style:(\i)/,
                    replace: "style:{...$1,minWidth:0}"
                }
            ]
        },
        {
            // custom stream preview: swap the image Discord uploads as the preview
            // of your stream (patches from customStream-Vencord by TopQ, verified one
            // by one on the Discord bundle of 2026-10-27: every match is unique, the
            // {thumbnail:x} one matches twice on purpose, the embedded and the web upload)
            find: '"ApplicationStreamPreviewUploadManager"',
            predicate: () => settings.store.customPreview,
            replacement: [
                {
                    match: /(\i)\.getNextVideoOutputFrame\((\i)\)\.then\(/,
                    replace: "$self.nextPreviewFrame($1,$2).then("
                },
                {
                    match: /if\(!(\i)\)try\{(?=.{0,300}?nextPreviewFrame)/,
                    replace: "if(!$1||$self.willSendCustom())try{"
                },
                {
                    match: /(\i)\?(\i)\.start\(6e4,(\i)\):\2\.start\(3e5,\3\)/,
                    replace: "($self.onUploadDone(),$1&&!$self.willSendCustom())?$2.start(6e4,$3):$2.start(3e5,$3)"
                },
                {
                    match: /subscribe\("STREAM_DELETE",(\i)\)/,
                    replace: 'subscribe("STREAM_DELETE",e=>$self.isOwnStreamEvent(e)&&$1())'
                },
                {
                    match: /(\i)\.toDataURL\("image\/jpeg"\)/,
                    replace: '$self.pickThumbnail(()=>$1.toDataURL("image/jpeg"))'
                },
                {
                    match: /\{thumbnail:(\i)\}/g,
                    replace: "{thumbnail:$self.ensureCustomThumbnail($1)}"
                },
                {
                    match: /"Failed to post stream preview",(\i)\)/,
                    replace: "$&,$self.onUploadFailed($1)"
                }
            ]
        }
    ],

    // the two groups share no event, so a spread loses no handler; the engine's own wrapper then sees
    // each handler's return value and catches the rejections of the async one
    flux: { ...customStreamFlux, ...fakeVoiceFlux },

    // used by the fake voice patches
    toggle,
    shouldOpenEmbeddedActivity,
    shouldOpenStreamPip,
    selfFake,
    fakeIconClass,

    renderUserAreaButton(props: { nameplate?: unknown; }) {
        return <UserAreaButtons key="tc-vocale-user-area" nameplate={props?.nameplate} />;
    },

    // used by the custom stream preview patches
    pickThumbnail,
    ensureCustomThumbnail,
    onUploadFailed,
    onUploadDone,
    willSendCustom,
    isOwnStreamEvent,
    nextPreviewFrame,

    start() {
        migrateFakeVoiceSettings();
        guarded("Fake voice start", startFakeVoice);

        // custom stream preview: gallery, hotkey, image library (the patches
        // are gated by the same option, so nothing to do when it is off)
        if (settings.store.customPreview) {
            startCustomStream().catch(error => logger.error("Custom stream preview start failed", error));
        }

        // stream info: the activity others see (setRpc sends nothing when the option is off)
        guarded("Stream info start", startStreamInfo);
    },

    stop() {
        guarded("Fake voice stop", stopFakeVoice);
        guarded("Custom stream preview stop", stopCustomStream);
        guarded("Stream info stop", stopStreamInfo);
    },
});
