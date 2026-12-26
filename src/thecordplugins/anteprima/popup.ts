/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Pop-up inside Discord for a new message, through the engine's notification
 * API (position and duration are in THE CORD settings, Notifications).
 * Which messages get one follows Equicord's ToastNotifications
 * (src/equicordplugins/toastNotifications/index.tsx, GPL-3.0-or-later), reduced.
 */

import { showNotification } from "@api/Notifications";
import { isPluginEnabled } from "@api/PluginManager";
import { Channel, Message } from "@vencord/discord-types";
import { UserNotificationSetting } from "@vencord/discord-types/enums";
import { ChannelStore, GuildMemberStore, GuildStore, IconUtils, NavigationRouter, React, RelationshipStore, SelectedChannelStore, StreamerModeStore, UserGuildSettingsStore, UserStore } from "@webpack/common";

import { isMessageQuiet } from "../focus/quiet";
import { describeMessage } from "./peek";
import { settings } from "./settings";

const ids = (s: string) => s.split(",").map(x => x.trim()).filter(Boolean);

function shouldPopup(message: Message, channel: Channel) {
    const me = UserStore.getCurrentUser();
    const s = settings.store;

    if (!s.popups || !message.author || message.author.id === me.id) return false;
    if (channel.id === SelectedChannelStore.getChannelId()) return false;
    // Do Not Disturb is not checked on purpose: a chat with notifications on gets its pop-up anyway
    if (s.popupOnlyFocused && !document.hasFocus()) return false;
    if (s.popupHideInStreamerMode && StreamerModeStore.enabled) return false;
    if (ids(s.popupIgnoreUsers).includes(message.author.id)) return false;
    if (RelationshipStore.isBlocked(message.author.id)) return false;

    if (!channel.guild_id) {
        if (UserGuildSettingsStore.isChannelMuted(null!, channel.id)) return false;
        return channel.isMultiUserDM() ? s.popupGroups : s.popupDirectMessages;
    }

    const mode = s.popupServerMessages;
    if (mode === "none") return false;
    const friend = mode === "friends" && RelationshipStore.isFriend(message.author.id);
    return serverNotifies(message, channel, me.id, friend);
}

/**
 * What Discord itself would do: the notification setting of the channel, its category or the
 * server. A friend's message wins over "only mentions" and "nothing", never over a mute.
 */
function serverNotifies(message: Message, channel: Channel, myId: string, friend: boolean) {
    const guildId = channel.guild_id;
    if (UserGuildSettingsStore.isGuildOrCategoryOrChannelMuted(guildId, channel.id)) return false;

    const level = UserGuildSettingsStore.resolvedMessageNotifications(channel);
    if (level === UserNotificationSetting.ALL_MESSAGES) return true;
    if (friend) return true;
    if (level === UserNotificationSetting.NO_MESSAGES) return false;

    // only mentions; the flux payload is the raw API object: snake_case, mentions as user objects
    const raw = message as any;
    if (raw.mentions?.some((u: any) => (u.id ?? u) === myId)) return true;
    if (raw.mention_everyone && !UserGuildSettingsStore.isSuppressEveryoneEnabled(guildId)) return true;
    if (raw.mention_roles?.length && !UserGuildSettingsStore.isSuppressRolesEnabled(guildId)) {
        const myRoles = GuildMemberStore.getMember(guildId, myId)?.roles ?? [];
        return raw.mention_roles.some((r: string) => myRoles.includes(r));
    }
    return false;
}

/** Message text with <@id>, <#id> and custom emoji made readable. */
function readable(content: string) {
    return content
        .replace(/<@!?(\d+)>/g, (m, id) => {
            const u = UserStore.getUser(id);
            return u ? "@" + (u.globalName || u.username) : m;
        })
        .replace(/<#(\d+)>/g, (m, id) => {
            const c = ChannelStore.getChannel(id);
            return c ? "#" + c.name : m;
        })
        .replace(/<a?(:\w+:)\d+>/g, "$1");
}

function cut(text: string, max: number) {
    return text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text;
}

function title(message: Message, channel: Channel) {
    const author = RelationshipStore.getNickname(message.author.id) || (message.author as any).global_name || message.author.globalName || message.author.username;
    if (!channel.guild_id) return channel.isMultiUserDM() ? `${author} in ${channel.name || "group"}` : author;
    const guild = GuildStore.getGuild(channel.guild_id);
    return `${author} in #${channel.name}${guild ? " · " + guild.name : ""}`;
}

function firstImage(message: any): string | undefined {
    const a = message.attachments?.find((a: any) => /^image\//.test(a.content_type ?? ""));
    if (a) return a.proxy_url || a.url;
    const e = message.embeds?.find((e: any) => e.thumbnail || e.image);
    return e?.thumbnail?.proxy_url ?? e?.image?.proxy_url ?? e?.thumbnail?.url ?? e?.image?.url;
}

/**
 * Pop-ups show one at a time, 5 s each, and the queue has no limit: a busy chat used to leave minutes
 * of them behind, still showing after you had opened it. So: one waiting pop-up per chat, five in all.
 */
const MAX_WAITING = 5;
const waiting = new Map<string, ReturnType<typeof setTimeout>>();

function release(channelId: string) {
    clearTimeout(waiting.get(channelId));
    waiting.delete(channelId);
}

export function onMessageCreate({ message, optimistic }: { message: Message; optimistic?: boolean; }) {
    if (optimistic) return;
    const channel = ChannelStore.getChannel(message.channel_id);
    if (!channel || !shouldPopup(message, channel)) return;
    // a Focus profile keeps this chat silent: asked last, because a yes is counted as a silenced message
    if (isPluginEnabled("Focus") && isMessageQuiet(message)) return;
    if (waiting.has(channel.id) || waiting.size >= MAX_WAITING) return;

    const text = cut(message.content ? readable(message.content) : describeMessage(message) ?? "", settings.store.popupLength);
    const image = firstImage(message);
    // joins, pins, boosts, calls: nothing to show but a title
    if (!text && !image) return;

    // released when the pop-up closes; the timer is for the case the close never reports back
    waiting.set(channel.id, setTimeout(() => waiting.delete(channel.id), 60_000));

    void showNotification({
        title: title(message, channel),
        body: text,
        // same text, in a "markup" class so the Lingua plugin leaves it alone
        richBody: React.createElement("span", { className: "tc-anteprima-markup" }, text),
        icon: IconUtils.getUserAvatarURL(message.author as any, false, 64),
        image,
        noPersist: true,
        onClose: () => release(channel.id),
        onClick: () => NavigationRouter.transitionTo(`/channels/${channel.guild_id ?? "@me"}/${channel.id}/${message.id}`)
    });
}
