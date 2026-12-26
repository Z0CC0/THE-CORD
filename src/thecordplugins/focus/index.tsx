/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Focus: two things that share their data.
 *  - Focus profiles: while a profile is on, the chats it lists are silent (no desktop
 *    notification, no sound, no pop-up); unread markers and mention badges stay. One profile at
 *    a time, switched from a button in the server list, a keybind or a schedule (profiles.ts,
 *    quiet.ts, ui/).
 *  - Recap: what was missed while away, offered by a small notice and shown in a panel that
 *    opens only when asked. Built from the Flux events the client receives anyway and from
 *    Discord's own stores: not one request is made (recap/).
 * The decisions themselves are in logic.ts, which has no import from Discord.
 */

import "./style.css";

import { ApplicationCommandInputType, sendBotMessage } from "@api/Commands";
import { addServerListElement, removeServerListElement, ServerListRenderPosition } from "@api/ServerList";
import ErrorBoundary from "@components/ErrorBoundary";
import definePlugin from "@utils/types";

// the keybind text ("alt+f") is read by the same small parser the Vocale plugin uses
import { matchesHotkey, parseHotkey } from "../vocale/customstream/hotkey";
import { translations } from "./lang";
import { startProfiles, stopProfiles } from "./profiles";
import { isMessageQuiet } from "./quiet";
import { openRecapModal } from "./recap/RecapModal";
import { onConnectionOpen, onIdle, onMessageCreate, onReactionAdd, startRecap, stopRecap } from "./recap/tally";
import { settings } from "./settings";
import { FocusButton, toggleFocus } from "./ui/FocusButton";

const ServerListButton = ErrorBoundary.wrap(FocusButton, { noop: true });

function onKeyDown(event: KeyboardEvent) {
    if (event.repeat) return;
    const { focus, focusKeybind, recap, recapKeybind } = settings.store;

    const focusKey = focus ? parseHotkey(focusKeybind) : null;
    const recapKey = recap ? parseHotkey(recapKeybind) : null;
    const hit = focusKey && matchesHotkey(event, focusKey) ? focusKey
        : recapKey && matchesHotkey(event, recapKey) ? recapKey
            : null;
    if (!hit) return;

    // a bare key must stay a letter while the user is typing
    const target = event.target as HTMLElement | null;
    const typing = !!target?.tagName && (/^(input|textarea)$/i.test(target.tagName) || target.isContentEditable);
    if (typing && !(hit.ctrl || hit.alt || hit.meta)) return;
    const action = hit === focusKey ? toggleFocus : openRecapModal;

    event.preventDefault();
    event.stopPropagation();
    action();
}

export default definePlugin({
    name: "Focus",
    description: "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Notifications", "Chat"],
    enabledByDefault: true,
    // the button sits in the server list, the notice is one of Discord's notice bars, /recap is a command
    dependencies: ["ServerListAPI", "NoticesAPI", "CommandsAPI"],
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    patches: [
        {
            // Discord's handler of a new message in NotificationStore: desktop notification and sound
            find: '"NotificationStore"',
            predicate: () => settings.store.focus,
            replacement: [
                {
                    // right after Discord has decided that this message notifies, before any sound:
                    // matched against the web bundle of 2026-11-20
                    match: /getNotifyMessagesInSelectedChannel\(\)&&.{0,30}?;if\(!\i&&!\i\)return!1;/,
                    replace: "$&if($self.isQuiet(arguments[0]?.message))return!1;"
                },
                {
                    // second line of defence should the one above stop matching: the anchor is the one
                    // of Vencord's OnePingPerDM (src/plugins/onePingPerDM/index.ts, GPL-3.0-or-later),
                    // the point where Discord plays the sound alone or goes on to show the notification
                    match: /(\i\.\i\.getDesktopType\(\)===\i\.\i\.NEVER)\)/,
                    replace: "$1||$self.isQuiet(arguments[0]?.message))if($self.isQuiet(arguments[0]?.message))return!1;else "
                }
            ]
        }
    ],

    flux: {
        MESSAGE_CREATE: onMessageCreate,
        MESSAGE_REACTION_ADD: onReactionAdd,
        IDLE: onIdle,
        CONNECTION_OPEN: onConnectionOpen
    },

    commands: [
        {
            inputType: ApplicationCommandInputType.BUILT_IN,
            name: "recap",
            description: "Open the recap of what you missed",
            execute: (_, ctx) => {
                if (settings.store.recap) openRecapModal();
                else sendBotMessage(ctx.channel.id, { content: "Recap is off in the settings of the Focus plugin." });
            }
        }
    ],

    start() {
        void startProfiles();
        startRecap(openRecapModal);
        addServerListElement(ServerListRenderPosition.Above, ServerListButton);
        window.addEventListener("keydown", onKeyDown, { capture: true });
    },

    stop() {
        window.removeEventListener("keydown", onKeyDown, { capture: true });
        removeServerListElement(ServerListRenderPosition.Above, ServerListButton);
        stopRecap();
        stopProfiles();
    },

    /** Called from the patch. */
    isQuiet: isMessageQuiet,
});
