/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** German strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Benachrichtigungsprofile, die gewählte Chats stumm halten, solange sie an sind, und ein Rückblick auf das Verpasste, wenn du zurückkommst",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Focus-Profile: Solange ein Profil an ist, geben die darin aufgeführten Chats keine Benachrichtigung, keinen Ton und kein Pop-up. Ungelesen-Markierungen und Erwähnungszähler bleiben, Anrufe klingeln weiterhin",
    "Focus Keybind": "Focus-Tastenkürzel",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Tastenkürzel, das Focus ausschaltet oder mit dem zuletzt benutzten Profil wieder einschaltet, z. B. Alt+F oder Ctrl+Shift+M. Leer für keines",
    "Recap": "Rückblick",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Rückblick: Wenn du zurückkommst, bietet ein kleiner Hinweis ein Fenster mit dem Verpassten an (Erwähnungen und Antworten, ungelesene Direktnachrichten, die Personen, die immer durchkommen, die lebhaftesten Unterhaltungen, was Focus stummgeschaltet hat)",
    "Recap Threshold": "Schwelle für den Rückblick",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Minuten Abwesenheit (Discord nicht im Vordergrund oder PC untätig), bevor ein Rückblick angeboten wird",
    "At least 1 minute": "Mindestens 1 Minute",
    "Recap On Start": "Rückblick beim Start",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Auch beim Start von Discord einen Rückblick anbieten. Für die Zeit, in der Discord geschlossen war, gibt es nur Zahlen, keine Nachrichten",
    "Recap Keybind": "Rückblick-Tastenkürzel",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Tastenkürzel, das den Rückblick öffnet, z. B. Alt+R. Leer für keines",
    "Open the recap of what you missed": "Den Rückblick auf das Verpasste öffnen",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus ist aus",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus an: Arbeit",
    "Focus on: Game": "Focus an: Spiel",
    "Focus on: Night": "Focus an: Nacht",
    "Off": "Aus",
    "Open recap": "Rückblick öffnen",
    "Edit profiles": "Profile bearbeiten",
    "silenced": "stummgeschaltet",
    "Work": "Arbeit",
    "Game": "Spiel",
    "Night": "Nacht",

    // recap panel
    "Since": "Seit",
    "Close": "Schließen",
    "Nothing new.": "Nichts Neues.",
    "Mentions and replies": "Erwähnungen und Antworten",
    "Other mentions Discord counts, without the message": "Weitere von Discord gezählte Erwähnungen, ohne die Nachricht",
    "mentions": "Erwähnungen",
    "Direct messages and groups": "Direktnachrichten und Gruppen",
    "People who always get through": "Personen, die immer durchkommen",
    "Liveliest conversations": "Lebhafteste Unterhaltungen",
    "messages": "Nachrichten",
    "message": "Nachricht",
    "reactions": "Reaktionen",
    "Unread": "Ungelesen",
    "Unread channels, counted by Discord": "Ungelesene Kanäle, von Discord gezählt",
    "unread": "ungelesen",
    "Silenced by Focus": "Von Focus stummgeschaltet",
    "still on": "noch an",
    "For the time Discord was closed there are only counts, not messages.": "Für die Zeit, in der Discord geschlossen war, gibt es nur Zahlen, keine Nachrichten.",
    "No text (attachment or embed)": "Kein Text (Anhang oder Einbettung)",

    // profiles in the settings
    "Focus profiles": "Focus-Profile",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "Es ist immer nur ein Profil an, oder keines. Wechsle über die runde Schaltfläche oben in der Serverliste, mit dem Tastenkürzel, oder überlass es dem Zeitplan.",
    "On": "An",
    "Scheduled": "Mit Zeitplan",
    "Turn on": "Einschalten",
    "Turn off": "Ausschalten",
    "Edit": "Bearbeiten",
    "Delete": "Löschen",
    "New profile": "Neues Profil",
    "Delete profile": "Profil löschen",
    "Delete this profile? Its lists and its schedule are lost.": "Dieses Profil löschen? Seine Listen und sein Zeitplan gehen verloren.",
    "Cancel": "Abbrechen",

    // profile editor
    "Edit profile": "Profil bearbeiten",
    "Save": "Speichern",
    "Name": "Name",
    "Quiet while this profile is on": "Stumm, solange dieses Profil an ist",
    "Every server": "Alle Server",
    "Servers": "Server",
    "Single channels": "Einzelne Kanäle",
    "Every direct message and group": "Alle Direktnachrichten und Gruppen",
    "Always get through": "Kommen immer durch",
    "People": "Personen",
    "Words, separated by commas": "Wörter, durch Kommas getrennt",
    "A message from one of these people, or with one of these words, is never silenced.": "Eine Nachricht von einer dieser Personen oder mit einem dieser Wörter wird nie stummgeschaltet.",
    "Schedule": "Zeitplan",
    "Turn on by itself at these times": "Schaltet sich zu diesen Zeiten selbst ein",
    "Mon": "Mo",
    "Tue": "Di",
    "Wed": "Mi",
    "Thu": "Do",
    "Fri": "Fr",
    "Sat": "Sa",
    "Sun": "So",
    "From": "Von",
    "to": "bis",
    "ends the next day": "endet am nächsten Tag",
    "Remove": "Entfernen",
    "Add a time range": "Zeitraum hinzufügen",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Ein Zeitraum über Mitternacht gehört zu dem Tag, an dem er beginnt. Schaltest du das Profil von Hand aus, bleibt es aus, bis der nächste Zeitraum beginnt.",
    "Group": "Gruppe",
    "Nothing found": "Nichts gefunden",
    "Type to find the others": "Tippe, um die übrigen zu finden",
};

const units = { min: "$1 Min.", h: "$1 Std.", d: "$1 Tg." };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Du warst <D> weg. Erwähnungen: $2 · Chats mit Neuem: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord war <D> geschlossen. Erwähnungen: $2 · Chats mit Neuem: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus war <D> an. Stummgeschaltete Nachrichten: $2 · Chats: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Während Discord geschlossen war. Erwähnungen: $1 · Chats mit Neuem: $2"],
    [/^Focus on: (.+)$/, "Focus an: $1"],
];

export default { strings, rules } satisfies PluginStrings;
