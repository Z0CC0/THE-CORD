/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The translate group is adapted from Vencord's Translate plugin (src/plugins/translate/settings.tsx,
// GPL-3.0-or-later). Changes: Vencord's autoTranslate (your messages translated before sending) is
// autoTranslateSent, autoTranslate is the Chat plugin's translation of incoming messages; receivedOutput and
// sentOutput default to the language of Discord instead of "en" (defaultOutputLanguage, applied by
// resetLanguageDefaults and once at start); the button that opens the modal is built without JSX so this file
// stays a .ts; the Chat plugin's filters (own/bot messages, ignored lists) and chatBarButton are kept.

import { definePluginSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { OptionType } from "@utils/types";
import { findStoreLazy } from "@webpack";
import { React } from "@webpack/common";

import { comprimiSettings } from "./comprimi/settings";
import { scudoSettings } from "./scudo/settings";
import { GoogleLanguage, GoogleLanguages, KagiLanguages } from "./translate/languages";
import { openTranslateModal } from "./translate/TranslateModal";

const LocaleStore = findStoreLazy("LocaleStore");

export const settings = definePluginSettings({
    // ---- trust (no "untrusted domain" / "suspicious file" popups)
    trustDomains: {
        type: OptionType.BOOLEAN,
        description: "Open links without the 'untrusted domain' popup",
        default: true,
        restartNeeded: true
    },
    trustFiles: {
        type: OptionType.BOOLEAN,
        description: "Download files without the 'potentially dangerous download' popup",
        default: true,
        restartNeeded: true
    },

    // ---- scam shield (./scudo) and compression of files over the upload limit (./comprimi)
    ...scudoSettings,
    ...comprimiSettings,

    // ---- download chats (./esporta): the window draws these switches, so only the button shows up here
    exportChatBarButton: {
        type: OptionType.BOOLEAN,
        description: "Show a button in the chat bar that opens the window to download chats",
        default: true
    },
    exportFormat: { type: OptionType.STRING, description: "", default: "html", hidden: true },
    exportIcons: { type: OptionType.BOOLEAN, description: "", default: true, hidden: true },
    exportMedia: { type: OptionType.BOOLEAN, description: "", default: true, hidden: true },
    exportEmbeds: { type: OptionType.BOOLEAN, description: "", default: true, hidden: true },
    exportReactions: { type: OptionType.BOOLEAN, description: "", default: true, hidden: true },
    exportDeleted: { type: OptionType.BOOLEAN, description: "", default: true, hidden: true },
    exportLoadedOnly: { type: OptionType.BOOLEAN, description: "", default: false, hidden: true },

    // ---- animate
    alwaysAnimate: {
        type: OptionType.BOOLEAN,
        description: "Animate avatars, emojis, banners, nameplates and gradient roles without hovering",
        default: true,
        restartNeeded: true
    },

    // ---- translate (Vencord's Translate plugin, plus the automatic translation of incoming messages)
    autoTranslate: {
        type: OptionType.BOOLEAN,
        description: "Translate incoming messages automatically, shown under the original (Google needs no key; pick the language in the translate settings)",
        default: false
    },
    service: {
        type: OptionType.SELECT,
        description: IS_WEB ? "Translation provider (not available on web)" : "Translation provider",
        hidden: IS_WEB,
        options: [
            { label: "Google Translate", value: "google", default: true },
            { label: "DeepL Free — API key required", value: "deepl" },
            { label: "DeepL Pro — API key required", value: "deepl-pro" },
            { label: "Kagi Translate — API key required", value: "kagi" }
        ] as const,
        onChange: resetLanguageDefaults
    },
    deeplApiKey: {
        type: OptionType.STRING,
        displayName: "DeepL API Key",
        description: "Your DeepL API key (from deepl.com/your-account)",
        default: ""
    },
    kagiSession: {
        type: OptionType.STRING,
        description: "Your Kagi session token (from kagi.com/settings?p=user_details)",
        default: ""
    },
    chatBarButton: {
        type: OptionType.BOOLEAN,
        description: "Show the translate button in the chat bar: click opens the translate settings, Shift+click or right click toggles the translation of your own messages",
        default: true
    },
    showSourceLanguage: {
        type: OptionType.BOOLEAN,
        description: "Write which language the message was translated from",
        default: true
    },
    skipOwnMessages: {
        type: OptionType.BOOLEAN,
        description: "Do not translate your own messages",
        default: true
    },
    skipBotMessages: {
        type: OptionType.BOOLEAN,
        description: "Do not translate messages from bots",
        default: false
    },
    ignoredServers: {
        type: OptionType.STRING,
        description: "Server IDs where incoming messages are not translated, comma separated",
        default: ""
    },
    ignoredChannels: {
        type: OptionType.STRING,
        description: "Channel IDs where incoming messages are not translated, comma separated (the channel menu edits this list)",
        default: ""
    },
    translatedChannels: {
        type: OptionType.STRING,
        description: "Channel IDs where incoming messages are translated even with Auto Translate off, comma separated (the channel menu edits this list)",
        default: ""
    },
    ignoredUsers: {
        type: OptionType.STRING,
        description: "User IDs whose messages are never translated, comma separated",
        default: ""
    },
    autoTranslateSent: {
        type: OptionType.BOOLEAN,
        description: "Automatically translate your messages before sending. You can also Shift+click or right-click the translate button to toggle this",
        default: false
    },
    showAutoTranslateTooltip: {
        type: OptionType.BOOLEAN,
        description: "Show a tooltip on the chat bar button when a message is auto-translated",
        default: true
    },
    manageTranslateSettings: {
        type: OptionType.COMPONENT,
        component: () => React.createElement(
            Button,
            { onClick: openTranslateModal },
            "Customize translation languages & Auto-Translate"
        )
    },
    // languages, chosen in the modal; the outputs are filled with the language of Discord at start when empty
    receivedInput: {
        type: OptionType.STRING,
        description: "Language incoming messages are translated from",
        default: "auto",
        hidden: true
    },
    receivedOutput: {
        type: OptionType.STRING,
        description: "Language incoming messages are translated to",
        default: "",
        hidden: true
    },
    sentInput: {
        type: OptionType.STRING,
        description: "Language your messages are translated from",
        default: "auto",
        hidden: true
    },
    sentOutput: {
        type: OptionType.STRING,
        description: "Language your messages are translated to",
        default: "",
        hidden: true
    }
}, {
    deeplApiKey: {
        hidden() { return this.store.service !== "deepl" && this.store.service !== "deepl-pro"; }
    },
    kagiSession: {
        hidden() { return this.store.service !== "kagi"; }
    }
}).withPrivateSettings<{
    dismissedAutoTranslateAlert?: boolean;
}>();

// ---- languages

/** Discord's locale ("it", "es-ES", "pt-BR", "zh-CN"...) as a key of GoogleLanguages, "en" when unknown. */
export function discordLanguage(): GoogleLanguage {
    let locale = "";
    try { locale = LocaleStore?.locale ?? ""; } catch { /* store not ready */ }
    if (!locale) locale = navigator.language ?? "en";
    const lower = locale.toLowerCase();
    if (lower.startsWith("zh")) return lower === "zh-tw" ? "zh-TW" : "zh-CN";
    const base = lower.split("-")[0];
    if (base === "he") return "iw"; // Google's code for Hebrew
    return base in GoogleLanguages ? base as GoogleLanguage : "en";
}

/** The language translations are made into when nothing was chosen: the language of Discord (DeepL: Vencord's "en-us"). */
export function defaultOutputLanguage(): string {
    if (!IS_WEB && settings.store.service !== "google" && settings.store.service !== "kagi") return "en-us";
    const lang = discordLanguage();
    if (!IS_WEB && settings.store.service === "kagi") {
        if (lang in KagiLanguages) return lang;
        return lang.toLowerCase() in KagiLanguages ? lang.toLowerCase() : "en";
    }
    return lang;
}

export function resetLanguageDefaults() {
    if (IS_WEB || settings.store.service === "google" || settings.store.service === "kagi") {
        const output = defaultOutputLanguage();
        settings.store.receivedInput = "auto";
        settings.store.receivedOutput = output;
        settings.store.sentInput = "auto";
        settings.store.sentOutput = output;
    } else {
        settings.store.receivedInput = "";
        settings.store.receivedOutput = "en-us";
        settings.store.sentInput = "";
        settings.store.sentOutput = "en-us";
    }
}

// ---- ignored lists

function parseList(value: string): Set<string> {
    return new Set(value.split(",").map(s => s.trim().toLowerCase()).filter(Boolean));
}

export const getIgnoredServers = () => parseList(settings.store.ignoredServers);
export const getIgnoredChannels = () => parseList(settings.store.ignoredChannels);
export const getIgnoredUsers = () => parseList(settings.store.ignoredUsers);

const getTranslatedChannels = () => parseList(settings.store.translatedChannels);

/** What Auto Translate and the ignored servers give a channel when nothing was chosen for it. */
function translatedByDefault(guildId?: string | null) {
    return settings.store.autoTranslate && !(guildId && getIgnoredServers().has(guildId));
}

/** Whether the incoming messages of this channel are translated automatically: the choice made for the channel comes first. */
export function isChannelTranslated(channelId: string, guildId?: string | null): boolean {
    if (getTranslatedChannels().has(channelId)) return true;
    if (getIgnoredChannels().has(channelId)) return false;
    return translatedByDefault(guildId);
}

/** Turn the automatic translation on or off for this channel only: Auto Translate stays as it is. */
export function setChannelTranslation(channelId: string, guildId: string | null | undefined, on: boolean) {
    const translated = getTranslatedChannels();
    const ignored = getIgnoredChannels();
    translated.delete(channelId);
    ignored.delete(channelId);
    // written down only when it differs from what the channel gets anyway
    if (on !== translatedByDefault(guildId)) (on ? translated : ignored).add(channelId);
    settings.store.translatedChannels = [...translated].join(", ");
    settings.store.ignoredChannels = [...ignored].join(", ");
}
