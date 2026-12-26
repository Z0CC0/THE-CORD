/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Libreria: one place for every image, video, GIF, file and link that passed through your
 * chats. Discord's search looks in one server at a time; this is a gallery across all of them.
 *  - collecting (collector.ts, extract.ts): only from what the client already received, no request
 *  - storage (db.ts): an IndexedDB of its own, on this PC, with caps by count and by age
 *  - the window (LibraryModal.tsx): Media, Links and Files, filters that combine, only what is
 *    visible is drawn and loaded
 *  - expired links (links.ts): renewed only for what is on screen, a few at a time
 */

import ErrorBoundary from "@components/ErrorBoundary";
import definePlugin from "@utils/types";
import { findComponentByCodeLazy } from "@webpack";

import { channelOpened, collect, collectHistory, isRunning, markDeleted, startCollector, stopCollector } from "./collector";
import { translations } from "./lang";
import { closeLibrary, openLibrary } from "./LibraryModal";
import { setRenewalActive } from "./links";
import { channelMenuPatch, userMenuPatch } from "./menus";
import { LibraryIcon } from "./parts";
import { settings } from "./settings";

// Same find as Vencord's VencordToolbox (src/plugins/vencordToolbox/index.tsx): the icon button of Discord's title bar
const HeaderBarIcon = findComponentByCodeLazy(".HEADER_BAR_BADGE_BOTTOM,", 'position:"bottom"');

function ToolbarButton() {
    const { toolbarButton } = settings.use(["toolbarButton"]);
    // the patch outlives a plugin turned off until the restart
    if (!toolbarButton || !isRunning()) return null;
    return <HeaderBarIcon icon={LibraryIcon} tooltip="Library" onClick={() => openLibrary()} />;
}

export default definePlugin({
    name: "Libreria",
    description: "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Media", "Chat", "Utility"],
    enabledByDefault: true,
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    contextMenus: {
        "channel-context": channelMenuPatch,
        "thread-context": channelMenuPatch,
        "gdm-context": channelMenuPatch,
        "user-context": userMenuPatch,
    },

    patches: [
        // The button goes first among the icons at the right of the title bar, where the inbox is.
        // The module is found the way Vencord's VencordToolbox finds it. That plugin swaps the Fragment
        // for a wrapper of its own; this one adds a child, and accepts a line where such a wrapper already
        // took the Fragment's place, so the two patches work together in either order.
        {
            find: '?"BACK_FORWARD_NAVIGATION":',
            replacement: {
                match: /(?<=trailing:.{0,50}?(?:\i\.Fragment|Vencord\.Plugins\.plugins\["\w+"\]\.\w+),\{children:\[)/,
                replace: "$self.renderToolbarButton(),"
            }
        }
    ],

    flux: {
        MESSAGE_CREATE({ message, channelId, optimistic }: { message: any; channelId?: string; optimistic?: boolean; }) {
            // the copy shown while your own message is being sent: the real one follows
            if (!optimistic) collect(message, channelId, true);
        },
        MESSAGE_UPDATE({ message }: { message: any; }) {
            collect(message, undefined, true);
        },
        LOAD_MESSAGES_SUCCESS({ channelId, messages }: { channelId?: string; messages?: unknown; }) {
            collectHistory(channelId, messages);
        },
        // mlDeleted: the Rivela plugin hiding a logged message from the chat, not a deletion
        MESSAGE_DELETE({ channelId, id, mlDeleted }: { channelId?: string; id?: string; mlDeleted?: boolean; }) {
            if (!mlDeleted) markDeleted(channelId, [id]);
        },
        MESSAGE_DELETE_BULK({ channelId, ids, mlDeleted }: { channelId?: string; ids?: string[]; mlDeleted?: boolean; }) {
            if (!mlDeleted) markDeleted(channelId, ids);
        },
        CHANNEL_SELECT({ channelId }: { channelId?: string | null; }) {
            channelOpened(channelId);
        },
    },

    start() {
        startCollector();
    },

    stop() {
        closeLibrary();
        setRenewalActive(false);
        stopCollector();
    },

    renderToolbarButton() {
        return (
            <ErrorBoundary noop key="tc-lib-toolbar">
                <ToolbarButton />
            </ErrorBoundary>
        );
    },

    /** From the console: Vencord.Plugins.plugins.Libreria.open() */
    open: openLibrary,
});
