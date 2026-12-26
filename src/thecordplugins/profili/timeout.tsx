/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's ShowTimeoutDuration plugin (src/plugins/showTimeoutDuration, GPL-3.0-or-later).
// Changes: settings moved to ../settings (timeoutDuration toggle, timeoutDisplay select),
// class prefix tc-profili-, patch gated by the timeoutDuration setting.

import ErrorBoundary from "@components/ErrorBoundary";
import { Paragraph } from "@components/Paragraph";
import { TooltipContainer } from "@components/TooltipContainer";
import { getIntlMessage } from "@utils/discord";
import { canonicalizeMatch } from "@utils/patches";
import type { Patch } from "@utils/types";
import { Message } from "@vencord/discord-types";
import { findComponentLazy } from "@webpack";
import { ChannelStore, GuildMemberStore } from "@webpack/common";
import { ReactNode } from "react";

import { settings, TimeoutDisplay } from "./settings";

// Discord's own countdown component (the one the "communication disabled" tooltip uses)
const countDownFilter = canonicalizeMatch(/#{intl::MAX_AGE_NEVER}/);
const CountDown = findComponentLazy(m => m.prototype?.render && countDownFilter.test(m.prototype.render.toString()));

function renderTimeout(message: Message, inline: boolean) {
    const guildId = ChannelStore.getChannel(message.channel_id)?.guild_id;
    if (!guildId) return null;

    const member = GuildMemberStore.getMember(guildId, message.author.id);
    if (!member?.communicationDisabledUntil) return null;

    const countdown = () => (
        <CountDown
            deadline={new Date(member.communicationDisabledUntil!)}
            showUnits
            stopAtOneSec
        />
    );

    return inline
        ? countdown()
        : getIntlMessage("GUILD_ENABLE_COMMUNICATION_TIME_REMAINING", {
            username: message.author.username,
            countdown
        });
}

/** Replaces the tooltip around the timeout icon in messages ($self.TimeoutTooltip). */
export const TimeoutTooltip = ErrorBoundary.wrap(({ message, children, text }: { message: Message; children: ReactNode; text: ReactNode; }) => {
    if (settings.store.timeoutDisplay === TimeoutDisplay.Tooltip)
        return <TooltipContainer text={renderTimeout(message, false)}>{children}</TooltipContainer>;

    return (
        <div className="tc-profili-timeout">
            <TooltipContainer text={text}>{children}</TooltipContainer>
            <Paragraph size="md" style={{ color: "var(--status-danger, var(--text-default))" }}>
                {renderTimeout(message, true)} timeout remaining
            </Paragraph>
        </div>
    );
}, { noop: true });

export const timeoutPatches: Omit<Patch, "plugin">[] = [
    {
        find: "#{intl::GUILD_COMMUNICATION_DISABLED_ICON_TOOLTIP_BODY}",
        predicate: () => settings.store.timeoutDuration,
        replacement: [
            {
                match: /\i\.\i,{(text:.{0,30}#{intl::GUILD_COMMUNICATION_DISABLED_ICON_TOOLTIP_BODY}\))/,
                replace: "$self.TimeoutTooltip,{message:arguments[0].message,$1"
            }
        ]
    }
];
