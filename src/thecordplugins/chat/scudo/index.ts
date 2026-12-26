/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Scam shield: says under a message when a link, a file or the wording looks like a scam, and makes Discord
// ask again before opening what it flagged. Everything is decided on this PC from the lists in data.ts:
// no lookups, nothing sent anywhere. Nothing is hidden, removed or blocked.
//  - detect.ts, data.ts: the judgement, pure functions (they run outside Discord too)
//  - state.ts: verdict cache, flagged links and files, trusted domains
//  - Accessory.tsx: the line under the message
//  - ../trust.ts: Discord's two popups come back for what the shield flags, and only for that

import { Patch } from "@utils/types";
import { FluxDispatcher } from "@webpack/common";

import { settings } from "../settings";
import { analyzeUrl, fileNameOfUrl } from "./detect";
import { clearScudo, flagsFile, flagsLink, trustDomain } from "./state";

export { ScudoAccessory } from "./Accessory";

/** Asked by the patches (here and in ../trust.ts) through $self. */
export const scudoHooks = {
    /** True when Discord should ask before opening this link. */
    scudoFlagsLink: flagsLink,

    /**
     * What Discord's download check answers while the popup is switched off: the extension when the shield
     * flags the file (the popup shows), null otherwise (it does not).
     */
    scudoFileCheck(url: unknown): string | null {
        if (!flagsFile(url)) return null;
        const name = typeof url === "string" ? fileNameOfUrl(url) : "";
        return name.split(".").pop()?.toLowerCase() || "file";
    }
};

export const scudoPatches: Omit<Patch, "plugin">[] = [
    {
        // The link click handler, in the same module as MaskedLinkStore. A link whose text is its own address
        // counts as trusted there and opens without asking the store: not when the shield flags it.
        find: '="MaskedLinkStore",',
        replacement: {
            match: /(\i)=\("function"==typeof \i\?\i\(\):\i\)\|\|\i\.has\((\i)\)/,
            replace: (m, trusted, url) => `${trusted}=!$self.scudoFlagsLink(${url})&&(${m.slice(trusted.length + 1)})`
        },
        predicate: () => settings.store.scamShield
    }
];

/** Ticking "trust this domain" in Discord's popup silences the shield for that domain too. */
function onDiscordTrust(event: { url?: unknown; }) {
    if (typeof event?.url !== "string" || !flagsLink(event.url)) return;
    const domain = analyzeUrl(event.url)?.domain;
    if (domain) trustDomain(domain);
}

export function startScudo() {
    FluxDispatcher.subscribe("MASKED_LINK_ADD_TRUSTED_DOMAIN", onDiscordTrust);
}

export function stopScudo() {
    FluxDispatcher.unsubscribe("MASKED_LINK_ADD_TRUSTED_DOMAIN", onDiscordTrust);
    clearScudo();
}
