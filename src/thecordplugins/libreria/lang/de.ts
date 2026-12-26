/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** German strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Ein Ort für jedes Bild, Video, GIF, jede Datei und jeden Link aus deinen Chats: eine Galerie über alle Chats mit Filtern nach Person, Chat, Datum und Text. Alles bleibt auf diesem PC",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Direktnachrichten",
    "Collect from direct messages and group chats": "Aus Direktnachrichten und Gruppenchats sammeln",
    "Servers": "Server",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Von Servern sammeln. Der Live-Verkehr der Server ist riesig: Standardmäßig werden nur die Kanäle gelesen, die du öffnest",
    "Only the channels I open": "Nur Kanäle, die ich öffne",
    "Every channel, as messages arrive": "Jeder Kanal, sobald Nachrichten eintreffen",
    "Never": "Nie",
    "Age Restricted": "Altersbeschränkte Kanäle",
    "Collect from age-restricted (NSFW) channels too": "Auch aus altersbeschränkten Kanälen (NSFW) sammeln",
    "Max Items": "Höchstzahl an Einträgen",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Höchstzahl der behaltenen Einträge: Darüber werden die ältesten verworfen (0 = keine Grenze). 50000 Einträge belegen einige Dutzend Megabyte",
    "Max Age Days": "Höchstalter in Tagen",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Einträge von Nachrichten verwerfen, die älter als so viele Tage sind (0 = unabhängig vom Alter behalten)",
    "Renew Links": "Links erneuern",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Abgelaufene Discord-Links dessen erneuern, was in der Bibliothek auf dem Bildschirm ist (höchstens eine Anfrage an Discord alle paar Sekunden, keine bei geschlossener Bibliothek)",
    "Toolbar Button": "Schaltfläche in der Leiste",
    "Library button in the title bar, next to the inbox": "Bibliotheks-Schaltfläche in der Titelleiste, neben dem Posteingang",
    "Storage": "Speicher",
    "What the library holds": "Was die Bibliothek enthält",

    // settings panel
    "Counting…": "Zähle…",
    "Open library": "Bibliothek öffnen",
    "Count again": "Neu zählen",
    "Collect everywhere again": "Wieder überall sammeln",
    "Forget everything": "Alles vergessen",

    // confirmations
    "Forget everything?": "Alles vergessen?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Alle Einträge der Bibliothek werden von diesem PC entfernt. Die Nachrichten auf Discord bleiben unberührt.",
    "Cancel": "Abbrechen",
    "Forget this chat?": "Diesen Chat vergessen?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Alle aus diesem Chat gesammelten Einträge werden von diesem PC entfernt. Die Nachrichten auf Discord bleiben unberührt.",
    "Forget this chat": "Diesen Chat vergessen",

    // channel and user menus
    "Library of this chat": "Bibliothek dieses Chats",
    "Library of this person": "Bibliothek dieser Person",
    "Do not collect here": "Hier nicht sammeln",
    "Chat forgotten": "Chat vergessen",

    // item menu
    "Open": "Öffnen",
    "Jump to message": "Zur Nachricht springen",
    "Copy link": "Link kopieren",
    "Download": "Herunterladen",
    "Only this person": "Nur diese Person",
    "Only this chat": "Nur dieser Chat",
    "Forget this item": "Diesen Eintrag vergessen",
    "Download failed: opening the link in the browser instead": "Download fehlgeschlagen: Der Link wird stattdessen im Browser geöffnet",

    // the window
    "Library": "Bibliothek",
    "Media": "Medien",
    "Links": "Links",
    "Files": "Dateien",
    "Anyone": "Alle Personen",
    "Everywhere": "Überall",
    "From": "Von",
    "To": "Bis",
    "By size": "Nach Größe",
    "By date": "Nach Datum",
    "Largest first": "Größte zuerst",
    "Smallest first": "Kleinste zuerst",
    "Newest first": "Neueste zuerst",
    "Oldest first": "Älteste zuerst",
    "Loading…": "Lädt…",
    "Nothing matches these filters": "Nichts passt zu diesen Filtern",
    "Nothing here yet": "Hier ist noch nichts",
    "Items appear as messages arrive and as you open chats.": "Einträge erscheinen, sobald Nachrichten eintreffen und du Chats öffnest.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord hat das Erneuern abgelaufener Links abgelehnt: für ein paar Minuten pausiert",
    "New items: refresh": "Neue Einträge: aktualisieren",
    "Type to narrow the list": "Tippe, um die Liste einzugrenzen",
    "Nothing found": "Nichts gefunden",
    "Server": "Server",
    "Direct messages": "Direktnachrichten",
    "Unknown": "Unbekannt",
    "Video": "Video",
    "Deleted": "Gelöscht",
    "Forwarded": "Weitergeleitet",
    "Preview": "Vorschau",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 Einträge, etwa $2 auf diesem PC"],
    [/^Not collecting in (\d+) chats$/, "In $1 Chats wird nicht gesammelt"],
    [/^([\d.,'\s]+) items$/, "$1 Einträge"],
    [/^([\d.,'\s]+) found so far$/, "$1 bisher gefunden"],
    [/^([\d.,'\s]+) found$/, "$1 gefunden"],
];

export default { strings, rules } satisfies PluginStrings;
