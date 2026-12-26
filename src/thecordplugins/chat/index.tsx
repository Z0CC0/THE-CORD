/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Chat: things about messages and links.
 *  - trust: no "untrusted domain" popup on links, no "potentially dangerous
 *    download" popup on files (trust.ts, adapted from Vencord's AlwaysTrust,
 *    GPL-3.0-or-later)
 *  - animate: avatars, emojis, banners, nameplates and gradient roles move
 *    without hovering (animate.ts, adapted from Vencord's AlwaysAnimate,
 *    GPL-3.0-or-later)
 *  - translate: Vencord's Translate plugin (translate/, native.ts; Google
 *    Translate, DeepL or Kagi; GPL-3.0-or-later): "Translate" in the message
 *    menu and in the hover bar, chat bar button that opens the language modal
 *    and toggles the translation of your own messages before sending; on top
 *    of it the Chat plugin's automatic translation of incoming messages, shown
 *    under the original, with filters and a per-channel toggle in the channel
 *    menu (translate/ui.tsx, from Equicord's MessageTranslate)
 *  - download chats: DMs, groups and channels in 9 formats, from a chat bar button
 *    or the channel menu (esporta/, from Testcord's Exporter, GPL-3.0-or-later)
 */

import "./style.css";

import { addChatBarButton, removeChatBarButton } from "@api/ChatButtons";
import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
import definePlugin from "@utils/types";
import { Message } from "@vencord/discord-types";
import { Menu } from "@webpack/common";

import { animatePatches } from "./animate";
import { comprimiPatches, comprimiTakes, startComprimi, stopComprimi } from "./comprimi";
import { exportChannelContextPatch, ExportChatBarButton, exportDmContextPatch, ExportIcon } from "./esporta/ExportModal";
import { stopExport } from "./esporta/job";
import { translations } from "./lang";
import { ScudoAccessory, scudoHooks, scudoPatches, startScudo, stopScudo } from "./scudo";
import { defaultOutputLanguage, settings } from "./settings";
import { GoogleLanguages } from "./translate/languages";
import { setShouldShowTranslateEnabledTooltip, TranslateChatBarIcon, TranslateIcon } from "./translate/TranslateIcon";
import { clearAutoTranslations, handleTranslate, TranslationAccessory } from "./translate/TranslationAccessory";
import { channelContextPatch, dmContextPatch } from "./translate/ui";
import { translate } from "./translate/utils";
import { trustPatches } from "./trust";

// Adapted from Vencord's Translate plugin (src/plugins/translate/index.tsx, GPL-3.0-or-later): message menu item,
// hover bar button, chat bar button and the translation of your messages before sending (autoTranslateSent).

const messageCtxPatch: NavContextMenuPatchCallback = (children, { message }: { message: Message; }) => {
    // the selected text when there is a selection, the whole message otherwise (Vencord f1d9d20c)
    const content = document.getSelection()?.toString() || getMessageContent(message);
    if (!content) return;

    const group = findGroupChildrenByChildId("copy-text", children);
    if (!group) return;

    group.splice(group.findIndex(c => c?.props?.id === "copy-text") + 1, 0, (
        <Menu.MenuItem
            id="tc-chat-translate"
            label="Translate"
            icon={TranslateIcon}
            leadingAccessory={{ type: "icon", icon: TranslateIcon }}
            action={async () => {
                const trans = await translate("received", content);
                handleTranslate(message.id, trans);
            }}
        />
    ));
};

function getMessageContent(message: Message) {
    // Message snapshots is an array, which allows for nested snapshots, which Discord does not do yet.
    // no point collecting content or rewriting this to render in a certain way that makes sense
    // for something currently impossible.
    return message.content
        || message.messageSnapshots?.[0]?.message.content
        || message.embeds?.find(embed => embed.type === "auto_moderation_message")?.rawDescription || "";
}

/** Each menu takes one patch here: the translate item and the download item. */
const channelMenu: NavContextMenuPatchCallback = (children, props) => {
    channelContextPatch(children, props);
    exportChannelContextPatch(children, props);
};

const dmMenu: NavContextMenuPatchCallback = (children, props) => {
    dmContextPatch(children, props);
    exportDmContextPatch(children, props);
};

let tooltipTimeout: any;

/**
 * Settings of the previous translate code (Equicord's MessageTranslate): the old target language becomes
 * receivedOutput, the other two keys are dropped. Runs once, then the old keys are gone.
 */
function migrateOldTranslateSettings() {
    const plain = settings.plain as Record<string, unknown>;
    const store = settings.store as Record<string, unknown>;

    if ("targetLanguage" in plain) {
        const old = typeof plain.targetLanguage === "string" ? plain.targetLanguage.trim().toLowerCase() : "";
        if (old) {
            const key = Object.keys(GoogleLanguages).find(k => k.toLowerCase() === old);
            if (key && key !== "auto") settings.store.receivedOutput = key;
        }
        delete store.targetLanguage;
    }
    if ("excludedLanguages" in plain) delete store.excludedLanguages;
    if ("minimumConfidence" in plain) delete store.minimumConfidence;
}

export default definePlugin({
    name: "Chat",
    description: "Opens links and downloads without the untrusted domain and suspicious file popups, animates avatars and emojis without hovering, and translates messages with Google Translate, DeepL or Kagi: on demand, incoming ones automatically, yours before sending, and downloads chats to a file; warns when a link or a file looks like a scam, and shrinks files over the upload limit so they fit",
    authors: [{ name: "Z0CC0", id: 0n }],
    // "Messages" is not one of the engine's plugin tags, so the closest ones
    tags: ["Chat", "Utility", "Appearance"],
    enabledByDefault: true,
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    patches: [
        ...trustPatches,
        ...animatePatches,
        ...scudoPatches,
        ...comprimiPatches
    ],

    contextMenus: {
        "message": messageCtxPatch,
        "channel-context": channelMenu,
        "thread-context": channelMenu,
        "gdm-context": channelMenu,
        "user-context": dmMenu
    },

    // not used, just here in case some other plugin wants it or w/e
    translate,

    // called by the patch of ./comprimi on Discord's size check
    comprimiTakes,

    // scudoFlagsLink and scudoFileCheck, called by the patches of ./trust and ./scudo
    ...scudoHooks,

    // not under the forwarded copy of a message: the translation would show twice (Vencord 2d2f4d44)
    renderMessageAccessory: props => !props.isMessageSnapshot
        ? <><TranslationAccessory message={props.message} /><ScudoAccessory message={props.message} /></>
        : null,

    chatBarButton: {
        icon: TranslateIcon,
        render: TranslateChatBarIcon
    },

    messagePopoverButton: {
        icon: TranslateIcon,
        render(message: Message) {
            const content = getMessageContent(message);
            if (!content) return null;

            return {
                label: "Translate",
                icon: TranslateIcon,
                onClick: async () => {
                    const trans = await translate("received", content);
                    handleTranslate(message.id, trans);
                }
            };
        }
    },

    async onBeforeMessageSend(_, message) {
        if (!settings.store.autoTranslateSent) return;
        if (!message.content) return;

        setShouldShowTranslateEnabledTooltip?.(true);
        clearTimeout(tooltipTimeout);
        tooltipTimeout = setTimeout(() => setShouldShowTranslateEnabledTooltip?.(false), 2000);

        const trans = await translate("sent", message.content);
        message.content = trans.text;
    },

    start() {
        migrateOldTranslateSettings();
        // the output languages default to the language of Discord, known only at runtime
        if (!settings.store.receivedOutput) settings.store.receivedOutput = defaultOutputLanguage();
        if (!settings.store.sentOutput) settings.store.sentOutput = defaultOutputLanguage();

        // the plugin can declare one chat bar button, and that one is the translate button
        addChatBarButton("tc-chat-export", ExportChatBarButton, ExportIcon);

        startScudo();
        startComprimi();
    },

    stop() {
        stopComprimi();
        stopScudo();
        clearTimeout(tooltipTimeout);
        clearAutoTranslations();
        // a download under way would go on asking Discord for pages with nothing left on screen to stop it
        stopExport();
        removeChatBarButton("tc-chat-export");
    }
});
