/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** German strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "Spotify spielt weiter, während du sprichst, und ein Player unten links zum Überspringen, Pausieren und Spulen",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify pausiert nicht",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "Spotify nicht pausieren, wenn du länger als 30 Sekunden in einem Sprachkanal sprichst",
    "Keep Spotify Activity On Idle": "Spotify-Aktivität bei Abwesenheit",
    "Keep showing what you listen to in your status while you are idle": "Weiter im Status anzeigen, was du hörst, auch wenn du abwesend bist",
    "Player": "Player",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Spotify-Player über dem Kontobereich unten links (Spotify muss in Discords Verbindungen verknüpft sein)",
    "Hover Controls": "Steuerung beim Überfahren",
    "Show the player buttons only when the mouse is over it": "Player-Tasten nur anzeigen, wenn die Maus darüber ist",
    "Match Background": "Hintergrund wie das Thema",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Lässt den Player mit dem Hintergrund dahinter verschmelzen und schaltet Text und Symbole auf Schwarz oder Weiß für den besten Kontrast",
    "Media Keys Fallback": "Medientasten als Ersatz",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Ohne Spotify Premium werden Abspielen, Pause, Weiter und Zurück als Medientasten gesendet (Lautstärke, Spulen, Zufall und Wiederholen brauchen Premium)",
    "Previous Button Restarts Track": "Zurück startet den Titel neu",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "Zurück startet den aktuellen Titel neu, wenn er länger als 3 Sekunden läuft",
    "Use Spotify Uris": "In der Spotify-App öffnen",
    "Open links in the Spotify app instead of the browser": "Links in der Spotify-App statt im Browser öffnen",

    // player
    "Copy Song Name": "Titelnamen kopieren",
    "Copy Song Link": "Titellink kopieren",
    "Open Song in Spotify": "Titel in Spotify öffnen",
    "Copy Artist Name": "Künstlernamen kopieren",
    "Copy Artist Link": "Künstlerlink kopieren",
    "Open Artist in Spotify": "Künstler in Spotify öffnen",
    "Copy Album Name": "Albumnamen kopieren",
    "Copy Album Link": "Albumlink kopieren",
    "Open Album in Spotify": "Album in Spotify öffnen",
    "Open Album": "Album öffnen",
    "View Album Cover": "Cover anzeigen",
    "Volume": "Lautstärke",
    "by": "von",
    "on": "auf",
    "Failed to render Spotify Modal :(": "Spotify-Player konnte nicht angezeigt werden :(",
    "Check the console for errors": "Prüfe die Fehler in der Konsole",
};

export default { strings } satisfies PluginStrings;
