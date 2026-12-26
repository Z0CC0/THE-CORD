/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The upload limit of this user in this channel.
//
// Discord's own sum is max(what the user's Nitro gives, what the server's boosts give). Its window that
// refuses a file uses a higher number (never under 20 MB) because it may convert images on its own while
// uploading, so that number is not the one a file must fit: the server answers with the real one.
// The user's part comes from Discord's getUserMaxFileSize (found the way Equicord's FileUpload plugin finds
// it, src/equicordplugins/fileUpload/index.tsx, GPL-3.0-or-later); the server's part from its features,
// as that plugin does.

import { findByPropsLazy } from "@webpack";
import { ChannelStore, GuildStore, UserStore } from "@webpack/common";

import { settings } from "../settings";
import { FALLBACK_LIMIT, MIB } from "./maths";

const FileLimits = findByPropsLazy("getUserMaxFileSize");

export interface Limit {
    bytes: number;
    /** "discord": read from Discord. "manual": the option. "fallback": could not be read, 10 MB assumed. */
    source: "discord" | "manual" | "fallback";
}

function discordLimit(channelId: string): number | null {
    try {
        const user = Number(FileLimits.getUserMaxFileSize(UserStore.getCurrentUser()));
        if (!Number.isFinite(user) || user <= 0) return null;

        let server = 0;
        const guildId = ChannelStore.getChannel(channelId)?.guild_id;
        const features: any = guildId ? GuildStore.getGuild(guildId)?.features : null;
        const has = (name: string) => features instanceof Set ? features.has(name) : Array.isArray(features) && features.includes(name);
        if (features) {
            if (has("MAX_FILE_SIZE_100_MB")) server = 100 * MIB;
            else if (has("MAX_FILE_SIZE_50_MB")) server = 50 * MIB;
        }
        return Math.max(user, server);
    } catch {
        return null;
    }
}

export function getLimit(channelId: string): Limit {
    const manual = Number(settings.store.compressLimit);
    if (Number.isFinite(manual) && manual > 0) return { bytes: Math.round(manual * MIB), source: "manual" };

    const read = discordLimit(channelId);
    return read ? { bytes: read, source: "discord" } : { bytes: FALLBACK_LIMIT, source: "fallback" };
}
