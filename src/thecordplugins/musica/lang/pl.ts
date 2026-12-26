/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Polish strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "Spotify gra dalej, gdy mówisz, a odtwarzacz w lewym dolnym rogu pozwala przewijać, pauzować i przeskakiwać",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify się nie zatrzymuje",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "Nie pauzuj Spotify, gdy mówisz na kanale głosowym dłużej niż 30 sekund",
    "Keep Spotify Activity On Idle": "Status Spotify przy bezczynności",
    "Keep showing what you listen to in your status while you are idle": "Pokazuj w statusie, czego słuchasz, także gdy jesteś bezczynny",
    "Player": "Odtwarzacz",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Odtwarzacz Spotify nad panelem konta w lewym dolnym rogu (wymaga Spotify połączonego w Połączeniach Discorda)",
    "Hover Controls": "Przyciski po najechaniu",
    "Show the player buttons only when the mouse is over it": "Pokazuj przyciski odtwarzacza tylko po najechaniu myszą",
    "Match Background": "Tło jak motyw",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Zlewa odtwarzacz z tłem za nim i zmienia tekst oraz ikony na czarne lub białe dla najlepszego kontrastu",
    "Media Keys Fallback": "Klawisze multimedialne awaryjnie",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Bez Spotify Premium odtwarzanie, pauza, następny i poprzedni są wysyłane jako klawisze multimedialne (głośność, przewijanie, losowo i powtarzanie wymagają Premium)",
    "Previous Button Restarts Track": "Poprzedni restartuje utwór",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "Poprzedni restartuje bieżący utwór, jeśli gra dłużej niż 3 sekundy",
    "Use Spotify Uris": "Otwieraj w aplikacji Spotify",
    "Open links in the Spotify app instead of the browser": "Otwieraj linki w aplikacji Spotify zamiast w przeglądarce",

    // player
    "Copy Song Name": "Kopiuj nazwę utworu",
    "Copy Song Link": "Kopiuj link do utworu",
    "Open Song in Spotify": "Otwórz utwór w Spotify",
    "Copy Artist Name": "Kopiuj nazwę wykonawcy",
    "Copy Artist Link": "Kopiuj link do wykonawcy",
    "Open Artist in Spotify": "Otwórz wykonawcę w Spotify",
    "Copy Album Name": "Kopiuj nazwę albumu",
    "Copy Album Link": "Kopiuj link do albumu",
    "Open Album in Spotify": "Otwórz album w Spotify",
    "Open Album": "Otwórz album",
    "View Album Cover": "Pokaż okładkę",
    "Volume": "Głośność",
    "by": "—",
    "on": "z",
    "Failed to render Spotify Modal :(": "Nie udało się wyświetlić odtwarzacza Spotify :(",
    "Check the console for errors": "Sprawdź błędy w konsoli",
};

export default { strings } satisfies PluginStrings;
