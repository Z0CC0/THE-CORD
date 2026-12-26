/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Polish strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Jedno miejsce na każdy obraz, film, GIF, plik i link, który przeszedł przez twoje czaty: galeria ze wszystkich czatów z filtrami według osoby, czatu, daty i tekstu. Wszystko zostaje na tym komputerze",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Wiadomości prywatne",
    "Collect from direct messages and group chats": "Zbieraj z wiadomości prywatnych i czatów grupowych",
    "Servers": "Serwery",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Zbieraj z serwerów. Ruch na żywo na serwerach jest ogromny: domyślnie czytane są tylko kanały, które otwierasz",
    "Only the channels I open": "Tylko kanały, które otwieram",
    "Every channel, as messages arrive": "Każdy kanał, gdy przychodzą wiadomości",
    "Never": "Nigdy",
    "Age Restricted": "Kanały z ograniczeniem wiekowym",
    "Collect from age-restricted (NSFW) channels too": "Zbieraj także z kanałów z ograniczeniem wiekowym (NSFW)",
    "Max Items": "Maksymalna liczba elementów",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Największa liczba przechowywanych elementów: po jej przekroczeniu najstarsze są usuwane (0 = bez limitu). 50000 elementów zajmuje kilkadziesiąt megabajtów",
    "Max Age Days": "Maksymalny wiek w dniach",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Usuwaj elementy z wiadomości starszych niż tyle dni (0 = zachowaj bez względu na wiek)",
    "Renew Links": "Odnawiaj linki",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Odnawiaj wygasłe linki Discorda dla tego, co widać na ekranie w bibliotece (najwyżej jedno żądanie do Discorda co kilka sekund, żadnego przy zamkniętej bibliotece)",
    "Toolbar Button": "Przycisk na pasku",
    "Library button in the title bar, next to the inbox": "Przycisk biblioteki na pasku tytułu, obok skrzynki odbiorczej",
    "Storage": "Pamięć",
    "What the library holds": "Co zawiera biblioteka",

    // settings panel
    "Counting…": "Liczenie…",
    "Open library": "Otwórz bibliotekę",
    "Count again": "Policz ponownie",
    "Collect everywhere again": "Znowu zbieraj wszędzie",
    "Forget everything": "Zapomnij wszystko",

    // confirmations
    "Forget everything?": "Zapomnieć wszystko?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Wszystkie elementy biblioteki zostaną usunięte z tego komputera. Wiadomości na Discordzie pozostają nietknięte.",
    "Cancel": "Anuluj",
    "Forget this chat?": "Zapomnieć ten czat?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Wszystkie elementy zebrane z tego czatu zostaną usunięte z tego komputera. Wiadomości na Discordzie pozostają nietknięte.",
    "Forget this chat": "Zapomnij ten czat",

    // channel and user menus
    "Library of this chat": "Biblioteka tego czatu",
    "Library of this person": "Biblioteka tej osoby",
    "Do not collect here": "Nie zbieraj tutaj",
    "Chat forgotten": "Czat zapomniany",

    // item menu
    "Open": "Otwórz",
    "Jump to message": "Przejdź do wiadomości",
    "Copy link": "Kopiuj link",
    "Download": "Pobierz",
    "Only this person": "Tylko ta osoba",
    "Only this chat": "Tylko ten czat",
    "Forget this item": "Zapomnij ten element",
    "Download failed: opening the link in the browser instead": "Pobieranie nie powiodło się: link zostanie otwarty w przeglądarce",

    // the window
    "Library": "Biblioteka",
    "Media": "Media",
    "Links": "Linki",
    "Files": "Pliki",
    "Anyone": "Ktokolwiek",
    "Everywhere": "Wszędzie",
    "From": "Od",
    "To": "Do",
    "By size": "Według rozmiaru",
    "By date": "Według daty",
    "Largest first": "Najpierw największe",
    "Smallest first": "Najpierw najmniejsze",
    "Newest first": "Najpierw najnowsze",
    "Oldest first": "Najpierw najstarsze",
    "Loading…": "Ładowanie…",
    "Nothing matches these filters": "Nic nie pasuje do tych filtrów",
    "Nothing here yet": "Jeszcze nic tu nie ma",
    "Items appear as messages arrive and as you open chats.": "Elementy pojawiają się, gdy przychodzą wiadomości i gdy otwierasz czaty.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord odmówił odnowienia wygasłych linków: wstrzymano na kilka minut",
    "New items: refresh": "Nowe elementy: odśwież",
    "Type to narrow the list": "Pisz, aby zawęzić listę",
    "Nothing found": "Nic nie znaleziono",
    "Server": "Serwer",
    "Direct messages": "Wiadomości prywatne",
    "Unknown": "Nieznany",
    "Video": "Wideo",
    "Deleted": "Usunięto",
    "Forwarded": "Przekazano",
    "Preview": "Podgląd",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "Elementów: $1, około $2 na tym komputerze"],
    [/^Not collecting in (\d+) chats$/, "Czatów bez zbierania: $1"],
    [/^([\d.,'\s]+) items$/, "Elementów: $1"],
    [/^([\d.,'\s]+) found so far$/, "Znaleziono do tej pory: $1"],
    [/^([\d.,'\s]+) found$/, "Znaleziono: $1"],
];

export default { strings, rules } satisfies PluginStrings;
