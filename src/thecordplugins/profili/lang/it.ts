/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Italian strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Ruoli e profili espansi, indicatori della piattaforma, conto alla rovescia del timeout, relazioni implicite nella scheda Amici e ricerca di nomi utente liberi",
    "Profile Popout": "Popup del profilo",
    "What opens when you click a name or an avatar": "Cosa si apre quando clicchi un nome o un avatar",
    "Discord's popout": "Il popup di Discord",
    "Popout with every role shown": "Il popup con tutti i ruoli in vista",
    "The full profile instead of the popout": "Il profilo completo al posto del popup",
    "Platform Indicators": "Indicatori di piattaforma",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Mostra da quale piattaforma sono connesse le persone (desktop, mobile, web, console, VR)",
    "Indicators In Member List": "Indicatori nell'elenco membri",
    "Show platform indicators in the member list": "Mostra gli indicatori di piattaforma nell'elenco dei membri",
    "Indicators In Profiles": "Indicatori nei profili",
    "Show platform indicators in user profiles, as badges": "Mostra gli indicatori di piattaforma nei profili utente, come badge",
    "Indicators In Messages": "Indicatori nei messaggi",
    "Show platform indicators next to the name in messages": "Mostra gli indicatori di piattaforma accanto al nome nei messaggi",
    "Color Mobile Indicator": "Colora indicatore mobile",
    "Make the mobile indicator match the color of the user status": "Colora l'indicatore mobile con il colore dello stato dell'utente",
    "Timeout Duration": "Durata del timeout",
    "Show how much longer a timed out member's timeout will last": "Mostra quanto dura ancora il timeout di un membro in timeout",
    "Timeout Display": "Dove mostrare il timeout",
    "Where to show the timeout duration": "Dove mostrare la durata del timeout",
    "In the tooltip": "Nel tooltip",
    "Next to the timeout icon": "Accanto all'icona del timeout",
    "Implicit Relationships": "Relazioni implicite",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Mostra una sezione Implicite nella scheda Amici: persone con cui parli spesso ma che non sono tue amiche",
    "Sort By Affinity": "Ordina per affinità",
    "Sort implicit relationships by how much you interact with them": "Ordina le relazioni implicite in base a quanto interagisci con loro",
    "timeout remaining": "di timeout rimanenti",
    "Implicit": "Implicite",
    "Desktop": "Desktop",
    "Web": "Web",
    "Mobile": "Mobile",
    "Embedded (Console or Game)": "Integrato (console o gioco)",
    "VR": "VR",

    // free username finder
    "Find free usernames": "Cerca nomi utente liberi",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "Filtra quanto vuoi, contano solo i controlli: Discord ne permette circa 20, poi una pausa di circa 35 minuti.",
    "Done": "Fatto",
    "Try a name": "Prova un nome",
    "Check": "Controlla",
    "2 to 32 characters: letters, numbers, _ and a single .": "Da 2 a 32 caratteri: lettere, numeri, _ e un solo .",
    "Copy": "Copia",
    "Filters": "Filtri",
    "Italian and English": "Italiano e inglese",
    "Italian": "Italiano",
    "English": "Inglese",
    "Invented": "Inventati",
    "Other names": "Altri nomi",
    "Must contain these letters": "Deve contenere queste lettere",
    "Starts with": "Inizia con",
    "Ends with": "Finisce con",
    "Only free names": "Solo nomi liberi",
    "Stop": "Ferma",
    "Check them all slowly": "Controllali tutti con calma",
    "Click a name to check it, click a free one to copy it.": "Clicca un nome per controllarlo, clicca uno libero per copiarlo.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Libero vuol dire libero adesso: quando lo prendi, Discord può ancora rifiutare un nome riservato. Il nome lo cambi nelle impostazioni di Discord.",
    "Can't reach Discord. Check your connection and try again.": "Discord non risponde. Controlla la connessione e riprova.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord ha chiesto un captcha, quindi la ricerca si è fermata. Riprova più tardi.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord continua a rifiutare per troppe richieste, quindi la ricerca si è fermata. Riprova più tardi.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Implicite — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Limite di Discord: i controlli riprendono tra $1"],
    [/^"(.+)" is free$/, "\"$1\" è libero"],
    [/^"(.+)" is taken$/, "\"$1\" è preso"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" non è permesso: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 nomi, controllati $2, liberi $3"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Controllo da solo, ne restano $1. Continua finché Discord è aperto, anche se chiudi questa finestra."],
    [/^First (\d+) shown$/, "Primi $1 mostrati"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord ha risposto con un errore (HTTP $1), quindi la ricerca si è fermata."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "In questa sessione sono stati controllati $1 nomi, quindi la ricerca si è fermata. Può riprendere dopo aver riavviato Discord."],
];

export default { strings, rules } satisfies PluginStrings;
