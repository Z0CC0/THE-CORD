/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** German strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "GIF-Auswahl, die nach dem Senden offen bleibt und mit den Favoriten startet, Ordner neben den Favoriten, GIF-Sammeln aus gewählten Kanälen, GIFs, die sofort erscheinen, und ein GIF-Ersteller, der jedes Medium im Chat oder in der Auswahl beschriftet und als GIF importierte WhatsApp-Sticker",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Auswahl offen lassen",
    "Keep the GIF picker open after sending a GIF": "Lässt die GIF-Auswahl nach dem Senden eines GIFs offen",
    "Close With Ctrl": "Mit Ctrl schließen",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+Klick auf ein GIF sendet es und schließt die Auswahl, wie Discord es normalerweise macht",
    "Focus Chat After Send": "Fokus nach dem Senden in den Chat",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "Setzt den Fokus nach dem Senden eines GIFs zurück ins Chatfeld (aus = die GIF-Suche behält den Fokus)",
    "Fast Gifs": "Schnelle GIFs",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "GIFs sofort in niedriger Qualität zeigen und schärfer machen, sobald die größeren Versionen da sind (Auswahl und Chat)",
    "Fast Gifs Direct Tenor": "Schnelle GIFs auch im Chat",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "Im Chat lädt Discord Tenor-GIFs über seinen Proxy, der nur die große Version hat: stattdessen direkt von Tenor laden (Tenor sieht deine IP, wie schon in der Auswahl)",
    "Collections": "Ordner",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "Ordner in der GIF-Auswahl neben den Favoriten. Rechtsklick auf ein GIF im Chat oder in der Auswahl, um es einem Ordner hinzuzufügen",
    "Only Show Collections": "Nur meine Ordner anzeigen",
    "Show only your folders in the picker, hide Tenor's trending categories": "Zeigt in der Auswahl nur deine Ordner und blendet die Trend-Kategorien von Tenor aus",
    "Prevent Duplicates": "Duplikate verhindern",
    "Refuse to add the same GIF twice to a folder": "Verhindert, dass dasselbe GIF zweimal in einen Ordner kommt",
    "Confirm Deletions": "Löschen bestätigen",
    "Ask before deleting a folder or removing a GIF from it": "Fragt nach, bevor ein Ordner gelöscht oder ein GIF daraus entfernt wird",
    "Collections Sort": "Sortierung der Ordner",
    "How folders are sorted in the picker": "Wie die Ordner in der Auswahl sortiert werden",
    "Collections Tools": "Ordner-Werkzeuge",
    "Import, export or wipe your folders": "Ordner importieren, exportieren oder löschen",
    "Farm Channels": "Zu sammelnde Kanäle",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "GIF-Sammeln: IDs der Kanäle, aus denen gesammelt wird, durch Kommas getrennt. Jedes dort gepostete GIF wird in einem Ordner mit dem Namen des Kanals gespeichert",
    "Farm History": "Auch die Vergangenheit sammeln",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Sammelt auch ältere Nachrichten der Kanäle (durchsucht den gesamten Verlauf und macht nach einem Neustart dort weiter, wo es aufgehört hat)",
    "Farm Panel": "Status des Sammelns",
    "Farming status": "Status des Sammelns",

    // sort component
    "Sort by": "Sortieren nach",
    "Name": "Name",
    "Creation date": "Erstellungsdatum",
    "Last update": "Letzte Änderung",
    "Order": "Richtung",
    "Ascending": "Aufsteigend",
    "Descending": "Absteigend",

    // tools
    "Import folders": "Ordner importieren",
    "Export folders": "Ordner exportieren",
    "Delete all folders": "Alle Ordner löschen",
    "Importing replaces all your current folders.": "Der Import ersetzt alle deine aktuellen Ordner.",
    "Import": "Importieren",
    "Cancel": "Abbrechen",
    "This deletes every folder and every GIF in them.": "Das löscht jeden Ordner und alle GIFs darin.",
    "Delete everything": "Alles löschen",
    "Folders imported.": "Ordner importiert.",

    // context menus
    "Add to folder": "Zu Ordner hinzufügen",
    "New folder": "Neuer Ordner",
    "Folder info": "Ordner-Info",
    "Rename": "Umbenennen",
    "Delete folder": "Ordner löschen",
    "Remove": "Entfernen",
    "Info": "Info",
    "Copy URL": "URL kopieren",
    "URL copied": "URL kopiert",
    "Move to folder": "In Ordner verschieben",
    "Delete this folder and everything in it?": "Diesen Ordner und alles darin löschen?",
    "Remove this GIF from the folder?": "Dieses GIF aus dem Ordner entfernen?",
    "Delete": "Löschen",
    "That folder already exists": "Ein Ordner mit diesem Namen existiert bereits",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "Deine GIF-Ordner konnten nicht gelesen werden, daher wurde nichts gespeichert. Starte Discord neu.",
    "This GIF is already in the folder": "Dieses GIF ist bereits im Ordner",

    // modals
    "Folder": "Ordner",
    "GIFs": "GIFs",
    "Created": "Erstellt",
    "Last updated": "Letzte Änderung",
    "GIF": "GIF",
    "Added": "Hinzugefügt",
    "Width": "Breite",
    "Height": "Höhe",
    "Close": "Schließen",
    "Pick the destination folder": "Zielordner auswählen",
    "Folder name": "Ordnername",
    "Create": "Erstellen",
    "Rename folder": "Ordner umbenennen",
    "New name": "Neuer Name",
    "Name can't be longer than 24 characters": "Der Name darf höchstens 24 Zeichen lang sein",
    "Unknown": "Unbekannt",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Kein Kanal zum Sammeln. Füge oben im Feld eine oder mehrere Kanal-IDs ein.",
    "Scan past": "Vergangenheit durchsuchen",
    "Resume": "Fortsetzen",
    "Rescan past": "Vergangenheit erneut durchsuchen",
    "Stop": "Stopp",
    "Forget progress": "Fortschritt vergessen",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Mit Favoriten öffnen",
    "Open the GIF picker on your Favorites instead of the trending categories": "Öffnet die GIF-Auswahl mit deinen Favoriten statt mit den Trend-Kategorien",
    "Gif Maker": "GIF-Ersteller",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: Rechtsklick auf ein Bild, Video oder GIF im Chat oder auf ein Ergebnis in der Auswahl, um daraus ein GIF mit Beschriftung oder Sprechblase zu machen, dann senden oder speichern",
    "Gif Maker Max Width": "Maximale vorgeschlagene Breite",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "Größte Breite, die der GIF-Ersteller für ein neues GIF vorschlägt (größere Quellen werden verkleinert, bis 1024 kannst du trotzdem eingeben)",
    "Gif Maker Max Height": "Maximale vorgeschlagene Höhe",
    "Largest height the GIF maker proposes for a new GIF": "Größte Höhe, die der GIF-Ersteller für ein neues GIF vorschlägt",
    "Make GIF": "GIF erstellen",
    "Edit GIF": "GIF bearbeiten",
    "Send": "Senden",
    "Export": "Exportieren",
    "Generating GIF...": "GIF wird erstellt...",
    "Captions": "Beschriftungen",
    "None": "Keine",
    "Caption": "Beschriftung",
    "Bubble": "Sprechblase",
    "Text": "Text",
    "Enter caption...": "Beschriftung eingeben...",
    "Font": "Schriftart",
    "Font size": "Schriftgröße",
    "Pick a font": "Schriftart wählen",
    "Click on the preview to position the bubble tip": "Klicke auf die Vorschau, um die Spitze der Sprechblase zu setzen",
    "Tip base": "Basis der Spitze",
    "Dimensions": "Abmessungen",
    "Video load timed out": "Zeitüberschreitung beim Laden des Videos",
    "Video capture timed out": "Zeitüberschreitung bei der Videoaufnahme",
    "Unsupported animated image format": "Nicht unterstütztes Format für animierte Bilder",

    // sticker import
    "Sticker Import": "Sticker importieren",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "WhatsApp-Sticker (oder beliebige Bilder) als GIF in einen Ordner: zieh sie aus WhatsApp Desktop herein",
    "Import stickers": "Sticker importieren",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Zieh Sticker aus WhatsApp Desktop hierher oder wähle Bilddateien. Sie werden GIFs in einem Ordner der GIF-Auswahl.",
    "Drop stickers here": "Sticker hier ablegen",
    "Choose files": "Dateien wählen",
    "Clear": "Leeren",
    "Size": "Größe",
    "Small (160 px)": "Klein (160 px)",
    "Medium (256 px)": "Mittel (256 px)",
    "Large (512 px, as on WhatsApp)": "Groß (512 px, wie bei WhatsApp)",
    "Import stickers here": "Sticker hier importieren",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "$1 GIFs gespeichert · Vergangenheit wird durchsucht: $2 Nachrichten gelesen$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "$1 GIFs gespeichert · Vergangenheit vollständig durchsucht ($2 Nachrichten)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "$1 GIFs gespeichert · Suche angehalten bei $2 Nachrichten$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "$1 GIFs gespeichert · Vergangenheit noch nicht durchsucht$2"],
    [/ · error: /, " · Fehler: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "Bild konnte nicht geladen werden: $1"],
    [/^fetch failed: (\d+)$/, "Download fehlgeschlagen: $1"],
    [/^Video load failed: (.+)$/, "Video konnte nicht geladen werden: $1"],
    [/^Invalid video: (.+)$/, "Ungültiges Video: $1"],
    [/^Video failed while playing \((.+)\)$/, "Video ist während der Wiedergabe fehlgeschlagen ($1)"],
    [/^(\d+) files ready$/, "$1 Dateien bereit"],
    [/^Converting (\d+) of (\d+)$/, "Konvertiere $1 von $2"],
    [/^Sending (\d+) of (\d+)$/, "Sende $1 von $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "Sie werden einmal in $1 gesendet, und alle dort sehen sie. Ein GIF in einem Ordner braucht einen Link, so bekommt es einen: nimm einen Kanal, den nur du siehst, etwa auf einem eigenen Server."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "$1 hinzugefügt, $2 schon importiert, $3 fehlgeschlagen"],
];

export default { strings, rules } satisfies PluginStrings;
