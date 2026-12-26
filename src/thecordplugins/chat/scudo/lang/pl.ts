/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Polish strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Tarcza przed oszustwami",
    "Scam Shield Files": "Tarcza przed oszustwami: pliki",
    "Scam Shield Trusted": "Tarcza przed oszustwami: zaufane domeny",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Pisze pod wiadomością, gdy link, plik albo treść wyglądają na oszustwo, i pyta ponownie przed otwarciem. Sprawdzane tylko na tym komputerze: nic nie jest nigdzie wysyłane",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Tarcza przed oszustwami: czytaj też nazwy plików (programy, podwójne rozszerzenia jak photo.jpg.exe, nazwy ukrywające prawdziwy typ)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Tarcza przed oszustwami: domeny, o których milczy, oddzielone przecinkami (\"Ufaj tej domenie\" pod ostrzeżeniem dopisuje tutaj)",
    "Careful": "Ostrożnie",
    "Looks like a scam": "Wygląda na oszustwo",
    "Likely a scam": "Prawdopodobnie oszustwo",
    "Trust this domain": "Ufaj tej domenie",
    "This link hides an IP address behind a number": "Ten link ukrywa adres IP za liczbą",
    "This link goes to a bare IP address instead of a site name": "Ten link prowadzi do gołego adresu IP zamiast nazwy strony",
    "This domain mixes alphabets to look like another one": "Ta domena miesza alfabety, żeby wyglądać jak inna",
    "This domain is made of bait words": "Ta domena składa się ze słów-przynęt",
    "This link downloads a program": "Ten link pobiera program",
    "This file name is written to hide its real type": "Nazwa tego pliku jest napisana tak, by ukryć jego prawdziwy typ",
    "This file pretends to be a picture or a document, but it is a program": "Ten plik udaje obraz lub dokument, ale jest programem",
    "This file type runs when opened and is rarely sent for a good reason": "Ten typ pliku uruchamia się po otwarciu i rzadko jest wysyłany w dobrym celu",
    "This file is a program: open it only if you trust who sent it": "Ten plik to program: otwórz go tylko, jeśli ufasz nadawcy",
    "This file is named like a scam tool": "Ten plik nazywa się jak narzędzie oszustów",
    "Reads like the free Nitro scam": "Brzmi jak oszustwo na darmowe Nitro",
    "Reads like the \"I accidentally reported you\" scam": "Brzmi jak oszustwo \"przypadkiem cię zgłosiłem\"",
    "Reads like the \"try my game\" scam": "Brzmi jak oszustwo \"wypróbuj moją grę\"",
    "Reads like a gift card scam": "Brzmi jak oszustwo na karty podarunkowe",
    "Reads like a crypto giveaway scam": "Brzmi jak oszustwo na rozdawanie kryptowalut",
    "Reads like the QR code login scam": "Brzmi jak oszustwo na logowanie kodem QR",
    "Reads like a fake account warning": "Brzmi jak fałszywe ostrzeżenie o koncie",
    "Reads like a skin giveaway scam": "Brzmi jak oszustwo na rozdawanie skinów",
    "Reads like adult spam": "Brzmi jak spam dla dorosłych",
    "Reads like the \"is this you?\" bait": "Brzmi jak przynęta \"czy to ty?\"",
    "Pings everyone": "Oznacza wszystkich",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Ta domena podszywa się pod $1 podobnie wyglądającymi literami"],
    [/^This domain imitates (\S+)$/, "Ta domena podszywa się pod $1"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Ten adres zaczyna się jak $1, ale należy do $2"],
    [/^The real address is the part after the @: (\S+)$/, "Prawdziwy adres to część po znaku @: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "Tekst linku pokazuje $1, ale otwiera $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Ta domena używa nazwy $1, ale nie jest prawdziwa"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Ten link pokazuje $1 w ścieżce, ale należy do $2"],
    [/^Sends you to (\S+)$/, "Wysyła cię na $1"],
    [/^Trust (\S+)$/, "Ufaj $1"],
];

export default { strings, rules } satisfies PluginStrings;
