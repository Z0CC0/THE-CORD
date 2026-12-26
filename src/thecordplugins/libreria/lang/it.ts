/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Italian strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Un posto solo per ogni immagine, video, GIF, file e link passato dalle tue chat: una galleria su tutte le chat, con filtri per persona, chat, data e testo. Tutto resta su questo PC",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Messaggi diretti",
    "Collect from direct messages and group chats": "Raccogli dai messaggi diretti e dai gruppi",
    "Servers": "Server",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Raccogli dai server. Il traffico dei server in diretta è enorme: di base si leggono solo i canali che apri",
    "Only the channels I open": "Solo i canali che apro",
    "Every channel, as messages arrive": "Ogni canale, man mano che arrivano i messaggi",
    "Never": "Mai",
    "Age Restricted": "Canali con limiti d'età",
    "Collect from age-restricted (NSFW) channels too": "Raccogli anche dai canali con limiti d'età (NSFW)",
    "Max Items": "Numero massimo di elementi",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Numero massimo di elementi tenuti: oltre, si scartano i più vecchi (0 = nessun limite). 50000 elementi occupano qualche decina di megabyte",
    "Max Age Days": "Età massima in giorni",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Scarta gli elementi dei messaggi più vecchi di questi giorni (0 = tienili a qualunque età)",
    "Renew Links": "Rinnova i link",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Rinnova i link di Discord scaduti di ciò che è a schermo nella libreria (al massimo una richiesta a Discord ogni qualche secondo, nessuna a libreria chiusa)",
    "Toolbar Button": "Pulsante nella barra",
    "Library button in the title bar, next to the inbox": "Pulsante della libreria nella barra del titolo, accanto alla posta in arrivo",
    "Storage": "Spazio",
    "What the library holds": "Cosa contiene la libreria",

    // settings panel
    "Counting…": "Conteggio…",
    "Open library": "Apri la libreria",
    "Count again": "Riconta",
    "Collect everywhere again": "Raccogli di nuovo ovunque",
    "Forget everything": "Dimentica tutto",

    // confirmations
    "Forget everything?": "Dimenticare tutto?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Ogni elemento della libreria viene rimosso da questo PC. I messaggi su Discord non vengono toccati.",
    "Cancel": "Annulla",
    "Forget this chat?": "Dimenticare questa chat?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Ogni elemento raccolto da questa chat viene rimosso da questo PC. I messaggi su Discord non vengono toccati.",
    "Forget this chat": "Dimentica questa chat",

    // channel and user menus
    "Library of this chat": "Libreria di questa chat",
    "Library of this person": "Libreria di questa persona",
    "Do not collect here": "Non raccogliere qui",
    "Chat forgotten": "Chat dimenticata",

    // item menu
    "Open": "Apri",
    "Jump to message": "Vai al messaggio",
    "Copy link": "Copia link",
    "Download": "Scarica",
    "Only this person": "Solo questa persona",
    "Only this chat": "Solo questa chat",
    "Forget this item": "Dimentica questo elemento",
    "Download failed: opening the link in the browser instead": "Download non riuscito: apro il link nel browser",

    // the window
    "Library": "Libreria",
    "Media": "Media",
    "Links": "Link",
    "Files": "File",
    "Anyone": "Chiunque",
    "Everywhere": "Ovunque",
    "From": "Dal",
    "To": "Al",
    "By size": "Per dimensione",
    "By date": "Per data",
    "Largest first": "Prima i più grandi",
    "Smallest first": "Prima i più piccoli",
    "Newest first": "Prima i più recenti",
    "Oldest first": "Prima i più vecchi",
    "Loading…": "Caricamento…",
    "Nothing matches these filters": "Niente corrisponde a questi filtri",
    "Nothing here yet": "Ancora niente qui",
    "Items appear as messages arrive and as you open chats.": "Gli elementi compaiono man mano che arrivano i messaggi e che apri le chat.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord ha rifiutato di rinnovare i link scaduti: in pausa per qualche minuto",
    "New items: refresh": "Nuovi elementi: aggiorna",
    "Type to narrow the list": "Scrivi per restringere l'elenco",
    "Nothing found": "Nessun risultato",
    "Server": "Server",
    "Direct messages": "Messaggi diretti",
    "Unknown": "Sconosciuto",
    "Video": "Video",
    "Deleted": "Eliminato",
    "Forwarded": "Inoltrato",
    "Preview": "Anteprima",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 elementi, circa $2 su questo PC"],
    [/^Not collecting in (\d+) chats$/, "Raccolta esclusa in $1 chat"],
    [/^([\d.,'\s]+) items$/, "$1 elementi"],
    [/^([\d.,'\s]+) found so far$/, "$1 trovati finora"],
    [/^([\d.,'\s]+) found$/, "$1 trovati"],
];

export default { strings, rules } satisfies PluginStrings;
