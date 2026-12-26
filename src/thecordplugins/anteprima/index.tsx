/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Anteprima: read a message before opening the chat.
 *  - last message and its age under each DM (peek.tsx, from Equicord's MessagePeek)
 *  - pop-up inside Discord with who wrote and what (popup.ts)
 */

import "./style.css";

import definePlugin from "@utils/types";

import { translations } from "./lang";
import { fetchLastMessages, getSubText, renderTimestamp } from "./peek";
import { onMessageCreate } from "./popup";
import { migrateSettings, settings } from "./settings";

export default definePlugin({
    name: "Anteprima",
    description: "Last message under each DM, and a pop-up inside Discord with the text of new messages",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Chat", "Notifications"],
    enabledByDefault: true,
    dependencies: ["MemberListDecoratorsAPI"],
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    patches: [
        {
            // from Equicord's MessagePeek
            find: "PrivateChannel.renderAvatar",
            predicate: () => settings.store.dmPreview,
            replacement: {
                match: /,subText:\i\.isSystemDM\(\).{0,700}:null,(?=name:)/,
                replace: ",subText:$self.getSubText(arguments[0]),"
            }
        }
    ],

    flux: {
        MESSAGE_CREATE: onMessageCreate
    },

    start() {
        migrateSettings();
        if (settings.store.dmPreview) void fetchLastMessages();
    },

    renderMemberListDecorator({ channel, type }) {
        // only the DM list: the same hook draws the member list of servers
        if (!settings.store.dmPreview || type !== "dm") return null;
        return renderTimestamp(channel);
    },

    getSubText,
});
