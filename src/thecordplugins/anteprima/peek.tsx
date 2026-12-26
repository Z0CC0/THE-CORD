/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord src/equicordplugins/messagePeek/index.tsx (GPL-3.0-or-later), commit eddb3fc.
// Removed: the BetterActivities and ShowMeYourName hooks and the attachment icons (not in this engine);
// attachments are described in words instead.

import ErrorBoundary from "@components/ErrorBoundary";
import { classNameFactory } from "@utils/css";
import { classes } from "@utils/misc";
import { Activity, ApplicationStream, Channel, Message, OnlineStatus, User } from "@vencord/discord-types";
import { MessageFlags } from "@vencord/discord-types/enums";
import { findByCodeLazy, findByPropsLazy, findComponentByCodeLazy, findCssClassesLazy } from "@webpack";
import { ChannelStore, MessageStore, Parser, RelationshipStore, SnowflakeUtils, UserGuildSettingsStore, UserStore, useStateFromStores } from "@webpack/common";

import { settings } from "./settings";

export const cl = classNameFactory("tc-anteprima-");

const PrivateChannelClasses = findCssClassesLazy("subtext", "channel", "interactive");
const ActivityClasses = findCssClassesLazy("textWithIconContainer", "icon", "truncated", "container", "textXs");
const MessageActions = findByPropsLazy("fetchMessages", "sendMessage");

const hasRelevantActivity: (props: ActivityCheckProps) => boolean = findByCodeLazy(".OFFLINE||", ".INVISIBLE)return!1");
const ActivityText: React.ComponentType<ActivityTextProps> = findComponentByCodeLazy('"ActivityStatus"');

const ONE_HOUR_MS = 60 * 60 * 1000;

interface ActivityCheckProps {
    activities: Activity[] | null;
    status: OnlineStatus;
    applicationStream: ApplicationStream | null;
    voiceChannel: Channel | null;
}

interface ActivityTextProps {
    user: User;
    activities: Activity[] | null;
    applicationStream: ApplicationStream | null;
    voiceChannel: Channel | null;
}

export interface PrivateChannelProps extends ActivityCheckProps {
    channel: Channel;
    user: User;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function attachmentKind(contentType = "") {
    if (contentType === "image/gif") return "GIF";
    if (contentType.startsWith("image/")) return "image";
    if (contentType.startsWith("video/")) return "video";
    return "file";
}

/** What a message contains, in words, when it has no text: "a GIF", "2 images", "voice message"... */
export function describeMessage(message: Message): string | null {
    if (message.flags & MessageFlags.IS_VOICE_MESSAGE) return "voice message";

    if (message.attachments?.length) {
        const kinds = message.attachments.map(a => attachmentKind(a.content_type));
        const same = kinds.every(k => k === kinds[0]);
        return same ? plural(kinds.length, kinds[0]) : plural(kinds.length, "file");
    }

    if (message.stickerItems?.length) return `sticker ${message.stickerItems[0].name}`;
    if (message.embeds?.length) return "link";
    return null;
}

function formatRelativeTime(timestamp: number): string {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days >= 365) return `${Math.floor(days / 365)}y`;
    if (days >= 30) return `${Math.floor(days / 30)}mo`;
    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    return `${Math.max(1, minutes)}m`;
}

function PreviewContent({ channel }: { channel: Channel; }) {
    const lastMessage = useStateFromStores([MessageStore], () => MessageStore.getLastMessage(channel.id) as Message | undefined);

    if (channel.isSystemDM()) return <>Official Discord Message</>;

    if (!lastMessage) {
        if (channel.isMultiUserDM()) return <>{channel.recipients.length + 1} Members</>;
        return null;
    }

    // what users wrote goes in a "markup" class, which the Lingua plugin never translates
    const isGif = /https?:\/\/(\S+\.gif|tenor\.com|giphy\.com|klipy\.com)/i.test(lastMessage.content);
    const text = lastMessage.content && !isGif
        ? <span className={cl("markup")}>{Parser.parseInlineReply(lastMessage.content)}</span>
        : isGif ? "GIF" : describeMessage(lastMessage);
    if (!text) return null;

    const author = lastMessage.author.id === UserStore.getCurrentUser()?.id
        ? "You"
        : <span className={cl("markup")}>{RelationshipStore.getNickname(lastMessage.author.id) || lastMessage.author.globalName || lastMessage.author.username}</span>;

    return (
        <div className={classes(ActivityClasses.container, ActivityClasses.textXs, cl("preview"))}>
            <span className={ActivityClasses.truncated}>{author}: {text}</span>
        </div>
    );
}

export function Timestamp({ channel }: { channel: Channel; }) {
    const lastMessage = useStateFromStores([MessageStore], () => MessageStore.getLastMessage(channel.id) as Message | undefined);
    if (!lastMessage) return null;
    return <span className={cl("timestamp")}>{formatRelativeTime(SnowflakeUtils.extractTimestamp(lastMessage.id))}</span>;
}

const isMuted = (channel: Channel) => settings.store.previewHideMuted && UserGuildSettingsStore.isChannelMuted(null!, channel.id);

export function renderTimestamp(channel?: Channel) {
    if (!channel || isMuted(channel)) return null;
    return <ErrorBoundary noop><Timestamp channel={channel} /></ErrorBoundary>;
}

export function getSubText(props: PrivateChannelProps) {
    const { channel, user, activities, status, applicationStream, voiceChannel } = props;
    const hasActivity = hasRelevantActivity({ activities, status, applicationStream, voiceChannel });
    const activity = <ActivityText user={user} activities={activities} voiceChannel={voiceChannel} applicationStream={applicationStream} />;

    if (isMuted(channel)) return hasActivity ? activity : null;

    // a playing/streaming status wins over a message older than an hour
    const lastMessage = MessageStore.getLastMessage(channel.id) as Message | undefined;
    if (hasActivity && (!lastMessage || Date.now() - SnowflakeUtils.extractTimestamp(lastMessage.id) > ONE_HOUR_MS))
        return activity;

    return (
        <div className={PrivateChannelClasses.subtext}>
            <ErrorBoundary noop>
                <PreviewContent channel={channel} />
            </ErrorBoundary>
        </div>
    );
}

/** The DM list only knows the last message of chats opened in this session: fetch it for the first 25. */
export async function fetchLastMessages() {
    const channels = ChannelStore.getSortedPrivateChannels()
        .slice(0, 25)
        .filter(c => !MessageStore.getLastMessage(c.id));

    for (let i = 0; i < channels.length; i += 5) {
        await Promise.allSettled(
            channels.slice(i, i + 5).map(channel => MessageActions.fetchMessages({ channelId: channel.id, limit: 1 }))
        );
        if (i + 5 < channels.length) await new Promise(r => setTimeout(r, 3000));
    }
}
