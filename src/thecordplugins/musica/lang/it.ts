/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Italian strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "Spotify continua a suonare mentre parli, e un player in basso a sinistra per saltare, mettere in pausa e scorrere",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify non si ferma",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "Non mettere in pausa Spotify quando parli in un canale vocale per più di 30 secondi",
    "Keep Spotify Activity On Idle": "Stato Spotify anche se inattivo",
    "Keep showing what you listen to in your status while you are idle": "Continua a mostrare nel tuo stato cosa ascolti anche quando sei inattivo",
    "Player": "Player",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Player di Spotify sopra il pannello dell'account in basso a sinistra (serve Spotify collegato in Connessioni di Discord)",
    "Hover Controls": "Pulsanti al passaggio",
    "Show the player buttons only when the mouse is over it": "Mostra i pulsanti del player solo quando il mouse ci passa sopra",
    "Match Background": "Sfondo come il tema",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Fa fondere il player con lo sfondo dietro di esso e porta testo e icone al nero o al bianco per il contrasto migliore",
    "Media Keys Fallback": "Tasti multimediali di riserva",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Senza Spotify Premium, play, pausa, avanti e indietro vengono inviati come tasti multimediali (volume, scorrimento, casuale e ripeti richiedono Premium)",
    "Previous Button Restarts Track": "Indietro riavvia il brano",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "Indietro fa ripartire il brano attuale se suona da più di 3 secondi",
    "Use Spotify Uris": "Apri nell'app Spotify",
    "Open links in the Spotify app instead of the browser": "Apri i link nell'app di Spotify invece che nel browser",

    // player
    "Copy Song Name": "Copia nome del brano",
    "Copy Song Link": "Copia link del brano",
    "Open Song in Spotify": "Apri brano in Spotify",
    "Copy Artist Name": "Copia nome dell'artista",
    "Copy Artist Link": "Copia link dell'artista",
    "Open Artist in Spotify": "Apri artista in Spotify",
    "Copy Album Name": "Copia nome dell'album",
    "Copy Album Link": "Copia link dell'album",
    "Open Album in Spotify": "Apri album in Spotify",
    "Open Album": "Apri album",
    "View Album Cover": "Vedi copertina",
    "Volume": "Volume",
    "by": "di",
    "on": "da",
    "Failed to render Spotify Modal :(": "Impossibile mostrare il player di Spotify :(",
    "Check the console for errors": "Controlla gli errori nella console",
};

export default { strings } satisfies PluginStrings;
