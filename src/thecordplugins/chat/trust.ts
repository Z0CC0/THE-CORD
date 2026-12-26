/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's AlwaysTrust plugin (src/plugins/alwaysTrust, GPL-3.0-or-later).
// Changes: the two options live in the Chat plugin's settings as trustDomains / trustFiles; the two answers
// are no longer a flat "trusted": for what the scam shield flags (./scudo, $self.scudoFlagsLink and
// $self.scudoFileCheck, both false/null while the shield is off) Discord answers as it would by itself,
// so its own popup comes back for those links and files only.

import { Patch } from "@utils/types";

import { settings } from "./settings";

export const trustPatches: Omit<Patch, "plugin">[] = [
    {
        // "untrusted domain" popup: the store answers that the domain is trusted, unless the shield flags the
        // link; then Discord's own answer stands (its list, and the domains the user trusted in the popup)
        find: '="MaskedLinkStore",',
        replacement: {
            match: /(?<=isTrustedDomain\((\i)\){)return (\i\(\i\))/,
            replace: "return $self.scudoFlagsLink($1)?$2:true"
        },
        predicate: () => settings.store.trustDomains
    },
    {
        // "potentially dangerous download" popup: the checker flags only what the shield flags
        find: "bitbucket.org",
        replacement: {
            match: /function \i\((\i)\){(?=.{0,30}pathname:\i)/,
            replace: "$&return $self.scudoFileCheck($1);"
        },
        predicate: () => settings.store.trustFiles
    }
];
