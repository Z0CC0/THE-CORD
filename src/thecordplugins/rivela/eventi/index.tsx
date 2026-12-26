/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Event log: who joins, leaves, moves, mutes or streams in the voice channels
 * you can see; friends added, removed, blocked and requests; servers you join
 * or leave and, when Discord sends them, members who join, leave, get banned
 * or timed out. Ported from Testcord's EventLogs (GPL-3.0-or-later), see log.ts.
 * Opens from the plugin settings or by right clicking a server or a channel.
 */

import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
import { Menu } from "@webpack/common";

import { definePart } from "../part";
import { settings } from "../settings";
import { openEventLogModal } from "./EventLogModal";
import { handlers, start, stop } from "./log";

function item(guildId?: string) {
    return (
        <Menu.MenuItem
            id="tc-rivela-events"
            label="Event log"
            action={() => openEventLogModal(guildId)}
        />
    );
}

const channelContextPatch: NavContextMenuPatchCallback = (children, { channel }) => {
    if (!settings.store.eventLog || !channel?.id) return;
    const group = findGroupChildrenByChildId("mark-channel-read", children) ?? children;
    group.push(item(channel.guild_id ?? undefined));
};

const guildContextPatch: NavContextMenuPatchCallback = (children, { guild }) => {
    if (!settings.store.eventLog || !guild?.id) return;
    const group = findGroupChildrenByChildId("privacy", children) ?? children;
    group.push(item(guild.id));
};

export const eventLog = definePart({
    contextMenus: {
        "channel-context": channelContextPatch,
        "thread-context": channelContextPatch,
        "user-context": channelContextPatch,
        "gdm-context": channelContextPatch,
        "guild-context": guildContextPatch,
    },

    flux: handlers,

    start() {
        start();
    },

    stop() {
        stop();
    },
});
