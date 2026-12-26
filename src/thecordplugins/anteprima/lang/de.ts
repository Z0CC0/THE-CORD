/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** German strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Letzte Nachricht unter jeder DM und ein Hinweis in Discord mit dem Text neuer Nachrichten",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "DM-Vorschau",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Letzte Nachricht unter jeder DM und Gruppe in der Liste der Direktnachrichten anzeigen, mit der Zeit seit ihrem Eingang",
    "Preview Hide Muted": "Keine Vorschau bei Stummschaltung",
    "No preview for muted DMs and groups": "Keine Vorschau für stummgeschaltete DMs und Gruppen",
    "Popups": "Hinweise",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Hinweis in Discord, wer was geschrieben hat, wenn eine Nachricht in einem Chat ankommt, den du gerade nicht ansiehst. Klicken öffnet den Chat",
    "Popup Direct Messages": "Hinweise für DMs",
    "Pop-ups for direct messages": "Hinweise für Direktnachrichten",
    "Popup Groups": "Hinweise für Gruppen",
    "Pop-ups for group DMs": "Hinweise für Gruppen-DMs",
    "Popup Server Messages": "Hinweise von Servern",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Welche Servernachrichten einen Hinweis bekommen. Ein stummgeschalteter Server, eine Kategorie oder ein Kanal bekommt nie einen; Bitte nicht stören hält sie nicht auf",
    "None": "Keine",
    "Following the notification setting of each server and channel": "Nach der Benachrichtigungseinstellung jedes Servers und Kanals",
    "Discord's setting, plus every message from a friend": "Discords Einstellung, plus jede Nachricht eines Freundes",
    "Popup Length": "Länge des Hinweises",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Längster Text in einem Hinweis, in Zeichen (längere Nachrichten werden gekürzt)",
    "Popup Only Focused": "Nur wenn Discord im Vordergrund ist",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Nur wenn Discord das aktive Fenster ist: sonst zeigt Windows stattdessen Discords eigene Benachrichtigung, sodass derselbe Chat einmal einen Hinweis bekommt und einmal nicht",
    "Popup Hide In Streamer Mode": "Keine Hinweise im Streamer-Modus",
    "No pop-ups in Streamer Mode": "Keine Hinweise im Streamer-Modus",
    "Popup Ignore Users": "Benutzer ohne Hinweise",
    "User IDs that never get a pop-up, separated by commas": "Benutzer-IDs, die nie einen Hinweis auslösen, durch Kommas getrennt",

    // DM list
    "You": "Du",
    "Official Discord Message": "Offizielle Discord-Nachricht",
    "voice message": "Sprachnachricht",
    "link": "Link",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "$1 Mitglieder"],
    [/^1 image$/, "1 Bild"],
    [/^(\d+) images$/, "$1 Bilder"],
    [/^1 video$/, "1 Video"],
    [/^(\d+) videos$/, "$1 Videos"],
    [/^1 file$/, "1 Datei"],
    [/^(\d+) files$/, "$1 Dateien"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "$1 GIFs"],
    [/^sticker (.+)$/, "Sticker $1"],
];

export default { strings, rules } satisfies PluginStrings;
