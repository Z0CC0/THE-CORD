/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's MessageTranslate plugin (src/equicordplugins/messageTranslate/index.tsx,
// GPL-3.0-or-later). Changes: only the filters that decide which incoming messages get translated
// (shouldTranslate) and the per-channel toggle remain here; the toggle is a checkbox in the channel menu that
// speaks for that channel only (translatedChannels and ignoredChannels lists), whatever Auto Translate says.
// Icon, chat bar button, modal and accessory are Vencord's Translate plugin (TranslateIcon.tsx,
// TranslateModal.tsx, TranslationAccessory.tsx).

import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
import { classNameFactory } from "@utils/css";
import { Channel, Message } from "@vencord/discord-types";
import { ChannelStore, Menu, UserStore } from "@webpack/common";

import { getIgnoredUsers, isChannelTranslated, setChannelTranslation, settings } from "../settings";
import { hasTranslatableText } from "./utils";

export const cl = classNameFactory("tc-chat-");

// ---- which incoming messages get translated automatically

export function shouldTranslate(message: Message): boolean {
    if (!message?.content || typeof message.content !== "string") return false;
    if (!isChannelTranslated(message.channel_id, ChannelStore.getChannel(message.channel_id)?.guild_id)) return false;
    if (!hasTranslatableText(message.content)) return false;

    if (settings.store.skipOwnMessages) {
        const me = UserStore.getCurrentUser()?.id;
        if (me && message.author?.id === me) return false;
    }
    if (settings.store.skipBotMessages && message.author?.bot) return false;

    if (message.author && getIgnoredUsers().has(message.author.id)) return false;

    return true;
}

// ---- per-channel toggle: channel menu

export const channelContextPatch: NavContextMenuPatchCallback = (children, { channel }: { channel?: Channel; }) => {
    // a category (type 4) has no messages: the switch would do nothing there
    if (!channel?.id || channel.type === 4) return;

    const onHere = isChannelTranslated(channel.id, channel.guild_id);
    const group = findGroupChildrenByChildId("mark-channel-read", children) ?? children;
    group.push(
        <Menu.MenuCheckboxItem
            id="tc-chat-auto-translate"
            label="Auto translate here"
            checked={onHere}
            action={() => setChannelTranslation(channel.id, channel.guild_id, !onHere)}
        />
    );
};

/** The user menu carries a channel both in the DM list and in the member list: only DMs get the item. */
export const dmContextPatch: NavContextMenuPatchCallback = (children, props: { channel?: Channel; }) => {
    if (!props.channel?.isDM?.()) return;
    channelContextPatch(children, props);
};
