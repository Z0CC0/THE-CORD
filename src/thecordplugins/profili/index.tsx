/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Profili: everything about profiles and members.
 *  - what a click on a name opens, one dropdown (profilePopout): Discord's
 *    popout, the popout with the roles already expanded (roles.ts, from
 *    Vencord's AlwaysExpandRoles, GPL-3.0-or-later) or the full profile
 *    (expandProfiles.ts, from Equicord's AlwaysExpandProfiles, GPL-3.0-or-later)
 *  - platform indicators: desktop / mobile / web / console / VR icons in the
 *    member list, in profiles as badges and in messages (platform/, from
 *    Vencord's PlatformIndicators, GPL-3.0-or-later)
 *  - how long a timeout still lasts, in the tooltip of the timeout icon or
 *    next to it (timeout.tsx, from Vencord's ShowTimeoutDuration, GPL-3.0-or-later)
 *  - implicit relationships: an "Implicit" section in the Friends tab with the
 *    people you talk to often but are not friends with (relationships/, from
 *    Vencord's ImplicitRelationships, GPL-3.0-or-later)
 *  - free username finder: filters over word lists on this PC, then a slow check
 *    on Discord (usernames/, written for THE CORD, no plugin to copy from)
 */

import "./style.css";

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import definePlugin from "@utils/types";
import { User } from "@vencord/discord-types";
import { Menu, UserStore } from "@webpack/common";

import { expandProfilesPatches } from "./expandProfiles";
import { translations } from "./lang";
import { platformPatches, startPlatformIndicators, stopPlatformIndicators } from "./platform";
import { fetchImplicitRelationships, registerImplicitSection, relationshipsPatches, wrapSort } from "./relationships";
import { rolesPatches } from "./roles";
import { migrateSettings, settings } from "./settings";
import { timeoutPatches, TimeoutTooltip } from "./timeout";
import { stopAuto } from "./usernames/checker";
import { openFinder } from "./usernames/FinderModal";

/** Right click on yourself: the quick way to the free username finder. */
const userContextPatch: NavContextMenuPatchCallback = (children, { user }: { user?: User; }) => {
    if (user?.id !== UserStore.getCurrentUser()?.id) return;
    children.push(
        <Menu.MenuItem id="tc-profili-find-usernames" label="Find free usernames" action={openFinder} />
    );
};

export default definePlugin({
    name: "Profili",
    description: "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder",
    authors: [{ name: "Z0CC0", id: 0n }],
    // "Profiles" / "Members" are not in the engine's PluginTag union, so the closest allowed ones
    tags: ["Appearance", "Roles", "Friends", "Servers"],
    enabledByDefault: true,
    // platform indicators hook into the member list, the messages and the profile badges
    dependencies: ["MessageDecorationsAPI", "MemberListDecoratorsAPI", "BadgeAPI"],
    settings,
    contextMenus: { "user-context": userContextPatch },
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    patches: [
        ...rolesPatches,
        ...expandProfilesPatches,
        ...platformPatches,
        ...timeoutPatches,
        ...relationshipsPatches
    ],

    start() {
        migrateSettings();
        registerImplicitSection();
        startPlatformIndicators();
    },

    stop() {
        stopPlatformIndicators();
        stopAuto();
    },

    // ---- used by the patches through $self
    TimeoutTooltip,
    wrapSort,
    fetchImplicitRelationships
});
