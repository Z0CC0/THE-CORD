/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** German strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Blendet Discords Werbung für alle ohne Nitro aus: vor allem Quests, dann Nitro- und Shop-Angebote und, wenn du willst, Boost- und App-Werbung. Nur ausblenden: nichts wird freigeschaltet oder vorgetäuscht",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Quests",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Quests: der Quests-Tab in den Direktnachrichten, die Quest-Leiste über deinem Benutzerbereich, Quests in Jetzt aktiv und in der Mitgliederliste, der Quests-Tab in Entdecken, eingebettete Quests im Chat, Quest-Pop-ups, -Abzeichen und -Hinweise. Discord fragt seine Server nicht mehr nach Quests",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: der Nitro-Tab in den Direktnachrichten, die Geschenk-Schaltfläche im Nachrichtenfeld, Nitro-Angebote, -Testphasen und -Erinnerungen in der Leiste oben, Nitro-Pop-ups, -Abzeichen und -Ankündigungen, die Nitro-Zeile in den Einstellungen",
    "Shop": "Shop",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Shop: der Shop-Tab in den Direktnachrichten, die Karte mit Spielangeboten über deinem Benutzerbereich, Shop-Pop-ups und -Abzeichen",
    "Locked Emojis": "Gesperrte Emojis",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "In der Emoji-Auswahl die Kategorien anderer Server weglassen, deren Emojis nur mit Nitro nutzbar sind",
    "Server Boosts": "Server-Boosts",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Server-Boosts: die Boost-Fortschrittsleiste oben in der Kanalliste, Boost-Pop-ups, die Zeile Server-Boost in den Einstellungen. Die Servereinstellungen bleiben unberührt",
    "Apps And Activities": "Apps und Aktivitäten",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "Apps und Aktivitäten: die App-Schaltfläche im Nachrichtenfeld und die Pop-ups, die Apps und Aktivitäten bewerben. Slash-Befehle funktionieren weiterhin",
    "Other Notices": "Andere Hinweise",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Andere Hinweise: die Leisten, die dich bitten, die App herunterzuladen, Spotify oder YouTube zu verbinden oder an einer Umfrage teilzunehmen, und die Aufforderungen, Spielkonten zu verknüpfen"
};

export default { strings } satisfies PluginStrings;
