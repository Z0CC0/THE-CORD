/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ChannelStore, UserStore } from "@webpack/common";

import { judge } from "./logic";
import { getActive, noteSilenced } from "./profiles";
import { settings } from "./settings";

/** The part of a message this needs: both the Flux payload (raw API object) and a Message record have it. */
interface AnyMessage {
    id: string;
    channel_id: string;
    author?: { id: string; } | null;
    content?: string | null;
}

/**
 * Is this message quiet right now: a profile is on, it lists the chat, and neither the author nor a
 * word lets it through. Ask only for a message that is about to notify: a yes is counted as silenced.
 * Other plugins that show their own pop-ups (Anteprima) ask here.
 */
export function isMessageQuiet(message: AnyMessage | null | undefined): boolean {
    try {
        if (!message?.author || !settings.store.focus) return false;
        const profile = getActive();
        if (!profile) return false;
        if (message.author.id === UserStore.getCurrentUser()?.id) return false;

        const channel = ChannelStore.getChannel(message.channel_id);
        if (!channel) return false;

        const verdict = judge(profile, {
            channelId: channel.id,
            parentId: channel.isThread() ? channel.parent_id : null,
            guildId: channel.guild_id ?? null,
            direct: channel.isPrivate(),
            authorId: message.author.id,
            content: message.content ?? ""
        });
        if (verdict !== "quiet") return false;

        noteSilenced(message.id, channel.id, channel.guild_id ?? null);
        return true;
    } catch {
        // never the reason a notification is lost
        return false;
    }
}
