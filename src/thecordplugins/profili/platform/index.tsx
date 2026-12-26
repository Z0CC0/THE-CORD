/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's PlatformIndicators plugin (src/plugins/platformIndicators, GPL-3.0-or-later).
// Changes: settings moved to ../settings (platformIndicators toggle, indicatorsIn* locations,
// colorMobileIndicator), class prefix tc-profili-, icons split into ./icons.tsx, patches gated
// by platformIndicators && colorMobileIndicator.

import { addProfileBadge, BadgePosition, BadgeUserArgs, ProfileBadge, removeProfileBadge } from "@api/Badges";
import { addMemberListDecorator, removeMemberListDecorator } from "@api/MemberListDecorators";
import { addMessageDecoration, removeMessageDecoration } from "@api/MessageDecorations";
import type { Patch } from "@utils/types";
import { ClientStatusMap, DiscordPlatform, OnlineStatus, User } from "@vencord/discord-types";
import { filters, findStoreLazy, mapMangledModuleLazy } from "@webpack";
import { AuthenticationStore, PresenceStore, UserStore, useStateFromStores } from "@webpack/common";

import { settings } from "../settings";
import { PlatformIcons } from "./icons";

interface Session {
    sessionId: string;
    status: string;
    active: boolean;
    clientInfo: {
        version: number;
        os: string;
        client: string;
    };
}

const SessionsStore = findStoreLazy("SessionsStore") as {
    getSessions(): Record<string, Session>;
};
const { useStatusFillColor } = mapMangledModuleLazy([".5625*", "translate"], {
    useStatusFillColor: filters.byCode(".hex")
});

const platformNames: Partial<Record<DiscordPlatform, string>> = {
    embedded: "Embedded (Console or Game)",
    vr: "VR"
};

function getPlatformTooltip(platform: DiscordPlatform): string {
    return platformNames[platform] ?? platform.charAt(0).toUpperCase() + platform.slice(1);
}

const PlatformIcon = ({ platform, status, small }: { platform: DiscordPlatform; status: OnlineStatus; small: boolean; }) => {
    const Icon = PlatformIcons[platform] ?? PlatformIcons.desktop;
    return <Icon color={useStatusFillColor(status)} tooltip={getPlatformTooltip(platform)} small={small} />;
};

/** Our own sessions: Discord does not keep the current user's client status in PresenceStore. */
function getOwnStatus() {
    const sessions = SessionsStore.getSessions();
    if (typeof sessions !== "object") return null;

    const sortedSessions = Object.values(sessions).sort(({ status: a }, { status: b }) => {
        if (a === b) return 0;
        if (a === "online") return 1;
        if (b === "online") return -1;
        if (a === "idle") return 1;
        if (b === "idle") return -1;
        return 0;
    });

    return Object.values(sortedSessions).reduce((acc, curr) => {
        if (curr.clientInfo.client !== "unknown")
            acc[curr.clientInfo.client] = curr.status;
        return acc;
    }, {} as ClientStatusMap);
}

function getBadges({ userId }: BadgeUserArgs): ProfileBadge[] {
    const user = UserStore.getUser(userId);
    if (!user || user.bot) return [];

    const status = user.id === AuthenticationStore.getId()
        ? getOwnStatus()
        : PresenceStore.getClientStatus(user.id);
    if (!status) return [];

    return Object.entries(status).map(([platform, status]) => ({
        key: `tc-profili-platform-${platform}`,
        id: `tc-profili-platform-${platform}`,
        component: () => (
            <span key={platform} className="tc-profili-platform">
                <PlatformIcon
                    platform={platform as DiscordPlatform}
                    status={status}
                    small={false}
                />
            </span>
        ),
    }));
}

const badge: ProfileBadge = {
    id: "tc_profili_platform_wrapper",
    getBadges,
    position: BadgePosition.START,
};

function PlatformIndicators({ statusMap, small }: { statusMap: ClientStatusMap; small: boolean; }) {
    const icons = Object.entries(statusMap).map(([platform, status]) => (
        <PlatformIcon
            key={platform}
            platform={platform as DiscordPlatform}
            status={status}
            small={small}
        />
    ));
    if (!icons.length) return null;

    return (
        <span className="tc-profili-platform" style={{ gap: "2px" }}>
            {icons}
        </span>
    );
}

function CurrentUserPlatformIndicators({ small }: { small: boolean; }) {
    const statusMap = useStateFromStores([SessionsStore], getOwnStatus);
    return statusMap ? <PlatformIndicators statusMap={statusMap} small={small} /> : null;
}

function OtherUserPlatformIndicators({ user, small = false }: { user: User; small?: boolean; }) {
    const statusMap = useStateFromStores([PresenceStore], () => PresenceStore.getClientStatus(user.id));
    return statusMap ? <PlatformIndicators statusMap={statusMap} small={small} /> : null;
}

function renderPlatformIndicators(user: User, small: boolean) {
    if (!user || user.bot) return null;
    if (user.id === AuthenticationStore.getId()) return <CurrentUserPlatformIndicators small={small} />;
    return <OtherUserPlatformIndicators user={user} small={small} />;
}

// where the indicators go, each behind its own setting
const locations = {
    indicatorsInMemberList: {
        onEnable: () => addMemberListDecorator("tc-profili-platform", ({ user }) => renderPlatformIndicators(user, true)),
        onDisable: () => removeMemberListDecorator("tc-profili-platform")
    },
    indicatorsInProfiles: {
        onEnable: () => addProfileBadge(badge),
        onDisable: () => removeProfileBadge(badge)
    },
    indicatorsInMessages: {
        onEnable: () => addMessageDecoration("tc-profili-platform", props => renderPlatformIndicators(props.message?.author, false)),
        onDisable: () => removeMessageDecoration("tc-profili-platform")
    }
} as const;

export function startPlatformIndicators() {
    if (!settings.store.platformIndicators) return;
    for (const [key, location] of Object.entries(locations)) {
        if (settings.store[key]) location.onEnable();
    }
}

export function stopPlatformIndicators() {
    for (const location of Object.values(locations)) location.onDisable();
}

const colorMobile = () => settings.store.platformIndicators && settings.store.colorMobileIndicator;

/** Make the mobile status mask / size / colour apply whatever the status is, not only when online. */
export const platformPatches: Omit<Patch, "plugin">[] = [
    {
        find: ".Masks.STATUS_ONLINE_MOBILE",
        predicate: colorMobile,
        replacement: [
            {
                // Return the STATUS_ONLINE_MOBILE mask if the user is on mobile, no matter the status
                match: /\.STATUS_TYPING;switch(?=.+?(if\(\i\)return \i\.\i\.Masks\.STATUS_ONLINE_MOBILE))/,
                replace: ".STATUS_TYPING;$1;switch"
            },
            {
                // Return the STATUS_ONLINE_MOBILE mask if the user is on mobile, no matter the status
                match: /switch\(\i\)\{case \i\.\i\.ONLINE:(if\(\i\)return\{[^}]+\})/,
                replace: "$1;$&"
            }
        ]
    },
    {
        find: ".AVATAR_STATUS_MOBILE_16;",
        predicate: colorMobile,
        replacement: [
            {
                // Return the AVATAR_STATUS_MOBILE size mask if the user is on mobile, no matter the status
                match: /\i===\i\.\i\.ONLINE&&(?=.{0,70}\.AVATAR_STATUS_MOBILE_16;)/,
                replace: ""
            },
            {
                // Fix sizes for mobile indicators which aren't online
                match: /(?<=\(\i\.status,)(\i)(?=,\{.{0,15}isMobile:(\i))/,
                replace: '$2?"online":$1'
            },
            {
                // Make isMobile true no matter the status
                match: /(?<=\i&&!\i)&&\i===\i\.\i\.ONLINE/,
                replace: ""
            }
        ]
    },
    {
        find: "}isMobileOnline(",
        predicate: colorMobile,
        replacement: {
            // Make isMobileOnline return true no matter what is the user status
            match: /(?<=\i\[\i\.\i\.MOBILE\])===\i\.\i\.ONLINE/,
            replace: "!= null"
        }
    }
];
