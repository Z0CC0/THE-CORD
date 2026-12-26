/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Polish strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Rozwinięte role i profile, wskaźniki platform, odliczanie wyciszenia, ukryte relacje w karcie Znajomi i wyszukiwarka wolnych nazw użytkownika",
    "Profile Popout": "Podgląd profilu",
    "What opens when you click a name or an avatar": "Co się otwiera po kliknięciu nazwy lub awatara",
    "Discord's popout": "Podgląd Discorda",
    "Popout with every role shown": "Podgląd ze wszystkimi rolami rozwiniętymi",
    "The full profile instead of the popout": "Pełny profil zamiast podglądu",
    "Platform Indicators": "Wskaźniki platformy",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Pokazuj, z jakiej platformy łączą się użytkownicy (komputer, telefon, web, konsola, VR)",
    "Indicators In Member List": "Wskaźniki na liście członków",
    "Show platform indicators in the member list": "Pokazuj wskaźniki platformy na liście członków",
    "Indicators In Profiles": "Wskaźniki w profilach",
    "Show platform indicators in user profiles, as badges": "Pokazuj wskaźniki platformy w profilach użytkowników jako odznaki",
    "Indicators In Messages": "Wskaźniki w wiadomościach",
    "Show platform indicators next to the name in messages": "Pokazuj wskaźniki platformy obok nazwy w wiadomościach",
    "Color Mobile Indicator": "Koloruj wskaźnik mobilny",
    "Make the mobile indicator match the color of the user status": "Nadaj wskaźnikowi mobilnemu kolor statusu użytkownika",
    "Timeout Duration": "Czas wyciszenia",
    "Show how much longer a timed out member's timeout will last": "Pokazuj, ile jeszcze potrwa wyciszenie członka",
    "Timeout Display": "Gdzie pokazywać wyciszenie",
    "Where to show the timeout duration": "Gdzie pokazywać czas wyciszenia",
    "In the tooltip": "W podpowiedzi",
    "Next to the timeout icon": "Obok ikony wyciszenia",
    "Implicit Relationships": "Relacje niejawne",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Pokazuj sekcję Niejawne w zakładce Znajomi: osoby, z którymi często rozmawiasz, ale nie jesteście znajomymi",
    "Sort By Affinity": "Sortuj według bliskości",
    "Sort implicit relationships by how much you interact with them": "Sortuj relacje niejawne według tego, jak często wchodzisz z nimi w interakcje",
    "timeout remaining": "do końca wyciszenia",
    "Implicit": "Niejawne",
    "Desktop": "Komputer",
    "Web": "Web",
    "Mobile": "Telefon",
    "Embedded (Console or Game)": "Wbudowany (konsola lub gra)",
    "VR": "VR",

    // free username finder
    "Find free usernames": "Znajdź wolne nazwy użytkownika",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "Filtruj, ile chcesz, liczą się tylko sprawdzenia: Discord pozwala na około 20, potem przerwa około 35 minut.",
    "Done": "Gotowe",
    "Try a name": "Wypróbuj nazwę",
    "Check": "Sprawdź",
    "2 to 32 characters: letters, numbers, _ and a single .": "Od 2 do 32 znaków: litery, cyfry, _ i jedna .",
    "Copy": "Kopiuj",
    "Filters": "Filtry",
    "Italian and English": "Włoskie i angielskie",
    "Italian": "Włoskie",
    "English": "Angielskie",
    "Invented": "Wymyślone",
    "Other names": "Inne nazwy",
    "Must contain these letters": "Musi zawierać te litery",
    "Starts with": "Zaczyna się od",
    "Ends with": "Kończy się na",
    "Only free names": "Tylko wolne nazwy",
    "Stop": "Zatrzymaj",
    "Check them all slowly": "Sprawdź wszystkie powoli",
    "Click a name to check it, click a free one to copy it.": "Kliknij nazwę, aby ją sprawdzić, a wolną, aby ją skopiować.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Wolna znaczy wolna teraz: gdy ją zajmiesz, Discord wciąż może odrzucić nazwę zarezerwowaną. Nazwę zmieniasz w ustawieniach Discorda.",
    "Can't reach Discord. Check your connection and try again.": "Brak połączenia z Discordem. Sprawdź połączenie i spróbuj ponownie.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord poprosił o captcha, więc wyszukiwanie zatrzymano. Spróbuj później.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord nadal odmawia z powodu zbyt wielu żądań, więc wyszukiwanie zatrzymano. Spróbuj później.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Niejawne — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Limit Discorda: sprawdzanie wróci za $1"],
    [/^"(.+)" is free$/, "\"$1\" jest wolna"],
    [/^"(.+)" is taken$/, "\"$1\" jest zajęta"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" jest niedozwolona: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "Nazw: $1, sprawdzono: $2, wolnych: $3"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Sprawdza samo, zostało $1. Działa, dopóki Discord jest otwarty, nawet gdy zamkniesz to okno."],
    [/^First (\d+) shown$/, "Pokazano pierwsze $1"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord odpowiedział błędem (HTTP $1), więc wyszukiwanie zatrzymano."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "Sprawdzono już $1 nazw w tej sesji, więc wyszukiwanie zatrzymano. Można je wznowić po ponownym uruchomieniu Discorda."],
];

export default { strings, rules } satisfies PluginStrings;
