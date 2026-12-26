/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/* Names of chats and people as the user knows them, read from Discord's stores. */

import { classNameFactory } from "@utils/css";
import { ChannelStore, GuildStore, RelationshipStore, UserStore } from "@webpack/common";

// "markup" in a class name keeps the Lingua plugin away from text people wrote: names, excerpts
export const cl = classNameFactory("tc-focus-");

export function userName(userId: string): string {
    const user = UserStore.getUser(userId);
    return RelationshipStore.getNickname(userId) || user?.globalName || user?.username || userId;
}

export interface ChatName {
    name: string;
    /** The server of a channel. */
    place?: string;
}

export function chatName(channelId: string): ChatName {
    const channel = ChannelStore.getChannel(channelId);
    if (!channel) return { name: channelId };
    if (channel.guild_id) return { name: "#" + channel.name, place: GuildStore.getGuild(channel.guild_id)?.name };
    if (channel.isDM()) return { name: userName(channel.getRecipientId()!) };
    return { name: channel.name || channel.recipients.map(userName).join(", ") };
}
