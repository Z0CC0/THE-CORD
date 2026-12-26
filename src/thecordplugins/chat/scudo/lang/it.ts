/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Italian strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Scudo antitruffa",
    "Scam Shield Files": "Scudo antitruffa: file",
    "Scam Shield Trusted": "Scudo antitruffa: domini fidati",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Scrive sotto un messaggio quando un link, un file o il testo sembrano una truffa, e chiede di nuovo conferma prima di aprirlo. Controllo fatto solo su questo PC: non viene inviato nulla",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Scudo antitruffa: legge anche i nomi dei file (programmi, doppie estensioni come photo.jpg.exe, nomi scritti per nascondere il tipo vero)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Scudo antitruffa: domini su cui resta in silenzio, separati da virgola ('Fidati di questo dominio' sotto un avviso aggiunge qui)",
    "Careful": "Attenzione",
    "Looks like a scam": "Sembra una truffa",
    "Likely a scam": "Probabile truffa",
    "Trust this domain": "Fidati di questo dominio",
    "This link hides an IP address behind a number": "Questo link nasconde un indirizzo IP dietro un numero",
    "This link goes to a bare IP address instead of a site name": "Questo link porta a un indirizzo IP nudo invece che al nome di un sito",
    "This domain mixes alphabets to look like another one": "Questo dominio mescola alfabeti per sembrare un altro",
    "This domain is made of bait words": "Questo dominio e' fatto di parole esca",
    "This link downloads a program": "Questo link scarica un programma",
    "This file name is written to hide its real type": "Il nome di questo file e' scritto per nascondere il tipo vero",
    "This file pretends to be a picture or a document, but it is a program": "Questo file si finge un'immagine o un documento, ma e' un programma",
    "This file type runs when opened and is rarely sent for a good reason": "Questo tipo di file parte quando lo apri e di rado viene mandato per un buon motivo",
    "This file is a program: open it only if you trust who sent it": "Questo file e' un programma: aprilo solo se ti fidi di chi l'ha mandato",
    "This file is named like a scam tool": "Questo file ha il nome di uno strumento da truffa",
    "Reads like the free Nitro scam": "Sembra la truffa del Nitro gratis",
    "Reads like the \"I accidentally reported you\" scam": "Sembra la truffa del \"ti ho segnalato per sbaglio\"",
    "Reads like the \"try my game\" scam": "Sembra la truffa del \"prova il mio gioco\"",
    "Reads like a gift card scam": "Sembra una truffa delle carte regalo",
    "Reads like a crypto giveaway scam": "Sembra una truffa dei regali in criptovalute",
    "Reads like the QR code login scam": "Sembra la truffa dell'accesso con codice QR",
    "Reads like a fake account warning": "Sembra un finto avviso sull'account",
    "Reads like a skin giveaway scam": "Sembra una truffa delle skin in regalo",
    "Reads like adult spam": "Sembra spam per adulti",
    "Reads like the \"is this you?\" bait": "Sembra l'esca del \"sei tu?\"",
    "Pings everyone": "Menziona tutti",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Questo dominio imita $1 con lettere che sembrano uguali"],
    [/^This domain imitates (\S+)$/, "Questo dominio imita $1"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Questo indirizzo comincia come $1 ma appartiene a $2"],
    [/^The real address is the part after the @: (\S+)$/, "L'indirizzo vero e' la parte dopo la @: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "Il testo del link mostra $1 ma apre $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Questo dominio usa il nome di $1 ma non e' quello vero"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Questo link mostra $1 nel percorso ma appartiene a $2"],
    [/^Sends you to (\S+)$/, "Ti manda su $1"],
    [/^Trust (\S+)$/, "Fidati di $1"],
];

export default { strings, rules } satisfies PluginStrings;
