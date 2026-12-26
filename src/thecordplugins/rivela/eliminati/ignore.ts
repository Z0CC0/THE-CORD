/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The shouldIgnore of Vencord's MessageLogger (src/plugins/messageLogger/index.tsx, GPL-3.0-or-later,
// commit 443688b), moved to its own file so the message cache (cache.ts) applies the same rules.

import { SUPPORT_CATEGORY_ID, VENBOT_USER_ID } from "@utils/constants";
import { ChannelStore, UserStore } from "@webpack/common";

import { settings } from "../settings";

export function shouldIgnoreMessage(message: any, isEdit = false): boolean {
    try {
        const { ignoreBots, ignoreSelf, ignoreUsers, ignoreChannels, ignoreGuilds, logEdits, logDeletes } = settings.store;
        const myId = UserStore.getCurrentUser().id;

        return ignoreBots && message.author?.bot ||
            ignoreSelf && message.author?.id === myId ||
            ignoreUsers.includes(message.author?.id) ||
            ignoreChannels.includes(message.channel_id) ||
            ignoreChannels.includes(ChannelStore.getChannel(message.channel_id)?.parent_id) ||
            (isEdit ? !logEdits : !logDeletes) ||
            ignoreGuilds.includes(ChannelStore.getChannel(message.channel_id)?.guild_id) ||
            // Ignore Venbot in the support channels
            (message.author?.id === VENBOT_USER_ID && ChannelStore.getChannel(message.channel_id)?.parent_id === SUPPORT_CATEGORY_ID);
    } catch (e) {
        return false;
    }
}
