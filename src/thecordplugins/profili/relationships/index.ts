/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's ImplicitRelationships plugin (src/plugins/implicitRelationships, GPL-3.0-or-later).
// Changes: settings moved to ../settings (implicitRelationships toggle, sortByAffinity), every
// patch gated by the implicitRelationships setting, helpers exported for $self.

import { Logger } from "@utils/Logger";
import type { Patch } from "@utils/types";
import { Constants, FluxDispatcher, GuildStore, RelationshipStore, SnowflakeUtils, UserAffinitiesStore, UserStore } from "@webpack/common";

import { settings } from "../settings";

const logger = new Logger("Profili");
const on = () => settings.store.implicitRelationships;

/** Adds the IMPLICIT section id Discord's Friends tab switches on. */
export function registerImplicitSection() {
    if (!on()) return;
    Constants.FriendsSections.IMPLICIT = "IMPLICIT";
}

/** Sort comparator used by the Friends list: implicit rows go by affinity ($self.wrapSort). */
export function wrapSort(comparator: Function, row: any) {
    return row.type === 5
        ? (UserAffinitiesStore.getUserAffinity(row.user.id)?.communicationRank ?? 0)
        : comparator(row);
}

const alreadyRequested = new Set<string>();
let requestedBy: string | undefined;

/** Implicit relationships: people you have an affinity for but no relationship with ($self.fetchImplicitRelationships). */
export async function fetchImplicitRelationships() {
    const userAffinities: Record<string, any>[] = UserAffinitiesStore.getUserAffinities();
    const relationships = RelationshipStore.getMutableRelationships();
    const nonFriendAffinities = userAffinities.filter(a => !RelationshipStore.getRelationshipType(a.otherUserId));
    nonFriendAffinities.forEach(a => {
        relationships.set(a.otherUserId, 5);
    });
    RelationshipStore.emitChange();

    // THE CORD: people we share no server with never enter the cache, so upstream asks the gateway for them
    // again every time Discord fetches relationships. Here each one is asked once per session and account.
    const me = UserStore.getCurrentUser()?.id;
    if (me !== requestedBy) {
        requestedBy = me;
        alreadyRequested.clear();
    }
    const toRequest = nonFriendAffinities.filter(a => !UserStore.getUser(a.otherUserId) && !alreadyRequested.has(a.otherUserId));
    toRequest.forEach(a => alreadyRequested.add(a.otherUserId));

    const allGuildIds = Object.keys(GuildStore.getGuilds());
    const sentNonce = SnowflakeUtils.fromTimestamp(Date.now());
    let count = allGuildIds.length * Math.ceil(toRequest.length / 100);

    // THE CORD: upstream subscribes even with nothing to ask (the usual case); no chunk ever carries the nonce
    // then, so the listener was never removed and one more piled up at every call.
    if (count === 0) return;

    // OP 8 Request Guild Members allows 100 user IDs at a time.
    // Implicit relationships we share no guild with are not fetched this way; if they are not
    // otherwise cached they will not be shown (rare).
    const callback = ({ chunks }) => {
        try {
            const chunkCount = chunks.filter(chunk => chunk.nonce === sentNonce).length;
            if (chunkCount === 0) return;

            count -= chunkCount;
            RelationshipStore.emitChange();
            if (count <= 0) {
                FluxDispatcher.unsubscribe("GUILD_MEMBERS_CHUNK_BATCH", callback);
            }
        } catch (e) {
            logger.error("Error in GUILD_MEMBERS_CHUNK_BATCH handler", e);
        }
    };

    FluxDispatcher.subscribe("GUILD_MEMBERS_CHUNK_BATCH", callback);
    for (let i = 0; i < toRequest.length; i += 100) {
        FluxDispatcher.dispatch({
            type: "GUILD_MEMBERS_REQUEST",
            guildIds: allGuildIds,
            userIds: toRequest.slice(i, i + 100).map(e => e.otherUserId),
            presences: true,
            nonce: sentNonce,
        });
    }
}

export const relationshipsPatches: Omit<Patch, "plugin">[] = [
    // Counts header
    {
        find: "#{intl::FRIENDS_ALL_HEADER}",
        predicate: on,
        replacement: {
            match: /toString\(\)\}\);case (\i\.\i)\.PENDING/,
            replace: 'toString()});case $1.IMPLICIT:return "Implicit — "+arguments[1];case $1.BLOCKED'
        },
    },
    // No friends page
    {
        find: "FriendsEmptyState: Invalid empty state",
        predicate: on,
        replacement: {
            match: /case (\i\.\i)\.ONLINE:(?=return (\i)\.SECTION_ONLINE)/,
            replace: "case $1.ONLINE:case $1.IMPLICIT:"
        },
    },
    // Sections header
    {
        find: "#{intl::FRIENDS_SECTION_ONLINE}),className:",
        predicate: on,
        replacement: {
            match: /,{id:(\i\.\i)\.PENDING,show:.+?className:(\i\.\i)(?=\},\{id:)/,
            replace: (rest, relationShipTypes, className) => `,{id:${relationShipTypes}.IMPLICIT,show:true,className:${className},content:"Implicit"}${rest}`
        }
    },
    // Sections content
    {
        find: '"FriendsStore"',
        predicate: on,
        replacement: {
            match: /(?<=case (\i\.\i)\.SUGGESTIONS:return \d+===(\i)\.type)/,
            replace: ";case $1.IMPLICIT:return $2.type===5"
        },
    },
    // Piggyback relationship fetch
    {
        find: '"FriendsStore',
        predicate: on,
        replacement: {
            match: /(\i\.\i)\.fetchRelationships\(\)/,
            replace: "$1.fetchRelationships(),$self.fetchImplicitRelationships()"
        },
    },
    // Modify sort (from Vencord's sortFriendRequests)
    {
        find: "getRelationshipCounts(){",
        predicate: () => on() && settings.store.sortByAffinity,
        replacement: {
            match: /\}\)\.sortBy\((.+?)\)\.value\(\)/,
            replace: "}).sortBy(row => $self.wrapSort(($1), row)).value()"
        }
    },

    // Add support for the nonce parameter to the guild members request
    {
        find: ".REQUEST_GUILD_MEMBERS,",
        predicate: on,
        replacement: {
            match: /\.REQUEST_GUILD_MEMBERS,{/,
            replace: "$&nonce:arguments[1]?.nonce,"
        }
    },
    {
        find: "GUILD_MEMBERS_REQUEST:",
        predicate: on,
        replacement: {
            match: /presences:!!(\i)\.presences/,
            replace: "$&,nonce:$1.nonce"
        },
    },
    {
        find: ".not_found",
        predicate: on,
        replacement: {
            match: /notFound:(\i)\.not_found/,
            replace: "$&,nonce:$1.nonce"
        },
    }
];
