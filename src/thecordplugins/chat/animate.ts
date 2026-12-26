/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's AlwaysAnimate plugin (src/plugins/alwaysAnimate, GPL-3.0-or-later).
// Changes: every patch is gated by the Chat plugin's alwaysAnimate option.

import { Patch } from "@utils/types";

import { settings } from "./settings";

const on = () => settings.store.alwaysAnimate;

export const animatePatches: Omit<Patch, "plugin">[] = [
    {
        // avatars, emojis, stickers... everything that takes a canAnimate flag
        find: "canAnimate:",
        all: true,
        // Some modules match the find but the replacement is returned untouched
        noWarn: true,
        predicate: on,
        replacement: {
            match: /canAnimate:.+?([,}].*?\))/g,
            replace: (m, rest) => {
                const destructuringMatch = rest.match(/}=.+/);
                if (destructuringMatch == null) return `canAnimate:!0${rest}`;
                return m;
            }
        }
    },
    {
        // Status emojis
        find: "#{intl::GUILD_OWNER}),children:",
        predicate: on,
        replacement: {
            match: /(\.CUSTOM_STATUS.+?animateEmoji:)\i/,
            replace: "$1!0"
        }
    },
    {
        // Guild Banner
        find: "#{intl::DISCOVERABLE_GUILD_HEADER_PUBLIC_INFO}",
        predicate: on,
        replacement: {
            match: /(guildBanner:\i,animate:)\i(?=}\):null)/,
            replace: "$1!0"
        }
    },
    {
        // Gradient roles in chat
        find: "=!1,contentOnly:",
        predicate: on,
        replacement: {
            match: /animate:\i/,
            replace: "animate:!0"
        }
    },
    {
        // Gradient roles in member list
        find: ".roleStyle);",
        predicate: on,
        replacement: {
            match: /,animateGradient:/,
            replace: ",animateGradient:!0,_oldAnimateGradient:"
        }
    },
    {
        // Nameplates
        find: ".MINI_PREVIEW,[",
        predicate: on,
        replacement: {
            match: /animate:\i,loop:(?=!0===)/,
            replace: "animate:true,loop:true,_loop:"
        }
    }
];
