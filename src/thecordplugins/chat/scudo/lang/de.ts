/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** German strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Betrugsschutz",
    "Scam Shield Files": "Betrugsschutz: Dateien",
    "Scam Shield Trusted": "Betrugsschutz: vertraute Domains",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Schreibt unter eine Nachricht, wenn ein Link, eine Datei oder der Text nach Betrug aussieht, und fragt vor dem Öffnen noch einmal nach. Geprüft wird nur auf diesem PC: nichts wird gesendet",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Betrugsschutz: liest auch Dateinamen (Programme, doppelte Endungen wie photo.jpg.exe, Namen, die den echten Typ verbergen)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Betrugsschutz: Domains, bei denen er still bleibt, durch Kommas getrennt ('Dieser Domain vertrauen' unter einer Warnung trägt hier ein)",
    "Careful": "Vorsicht",
    "Looks like a scam": "Sieht nach Betrug aus",
    "Likely a scam": "Wahrscheinlich Betrug",
    "Trust this domain": "Dieser Domain vertrauen",
    "This link hides an IP address behind a number": "Dieser Link versteckt eine IP-Adresse hinter einer Zahl",
    "This link goes to a bare IP address instead of a site name": "Dieser Link führt zu einer nackten IP-Adresse statt zu einem Seitennamen",
    "This domain mixes alphabets to look like another one": "Diese Domain mischt Alphabete, um wie eine andere auszusehen",
    "This domain is made of bait words": "Diese Domain besteht aus Köderwörtern",
    "This link downloads a program": "Dieser Link lädt ein Programm herunter",
    "This file name is written to hide its real type": "Dieser Dateiname ist so geschrieben, dass er den echten Typ verbirgt",
    "This file pretends to be a picture or a document, but it is a program": "Diese Datei gibt sich als Bild oder Dokument aus, ist aber ein Programm",
    "This file type runs when opened and is rarely sent for a good reason": "Dieser Dateityp startet beim Öffnen und wird selten aus gutem Grund verschickt",
    "This file is a program: open it only if you trust who sent it": "Diese Datei ist ein Programm: öffne sie nur, wenn du dem Absender vertraust",
    "This file is named like a scam tool": "Diese Datei heißt wie ein Betrugswerkzeug",
    "Reads like the free Nitro scam": "Liest sich wie der Gratis-Nitro-Betrug",
    "Reads like the \"I accidentally reported you\" scam": "Liest sich wie der Betrug \"Ich habe dich versehentlich gemeldet\"",
    "Reads like the \"try my game\" scam": "Liest sich wie der Betrug \"Probier mein Spiel\"",
    "Reads like a gift card scam": "Liest sich wie ein Geschenkkarten-Betrug",
    "Reads like a crypto giveaway scam": "Liest sich wie ein Krypto-Gewinnspiel-Betrug",
    "Reads like the QR code login scam": "Liest sich wie der Betrug mit dem QR-Code-Login",
    "Reads like a fake account warning": "Liest sich wie eine gefälschte Kontowarnung",
    "Reads like a skin giveaway scam": "Liest sich wie ein Skin-Verschenk-Betrug",
    "Reads like adult spam": "Liest sich wie Erwachsenen-Spam",
    "Reads like the \"is this you?\" bait": "Liest sich wie der Köder \"Bist du das?\"",
    "Pings everyone": "Erwähnt alle",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Diese Domain ahmt $1 mit ähnlich aussehenden Buchstaben nach"],
    [/^This domain imitates (\S+)$/, "Diese Domain ahmt $1 nach"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Diese Adresse beginnt wie $1, gehört aber zu $2"],
    [/^The real address is the part after the @: (\S+)$/, "Die echte Adresse ist der Teil nach dem @: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "Der Linktext zeigt $1, öffnet aber $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Diese Domain benutzt den Namen von $1, ist aber nicht die echte"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Dieser Link zeigt $1 im Pfad, gehört aber zu $2"],
    [/^Sends you to (\S+)$/, "Schickt dich zu $1"],
    [/^Trust (\S+)$/, "$1 vertrauen"],
];

export default { strings, rules } satisfies PluginStrings;
