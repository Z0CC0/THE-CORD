/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Polish strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Aktualizacje Discorda dopiero po potwierdzeniu",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Trzyma aplikację Discorda na komputer i jej moduły natywne w wersji, którą masz, dopóki nie potwierdzisz aktualizacji, i informuje, gdy jakaś czeka (tylko Windows, działa od następnego uruchomienia). Interfejs webowy, który Discord pobiera ze swoich serwerów przy każdym starcie, nie jest wstrzymywany",
    "Hold Max Days": "Maksymalna liczba dni czekania",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Liczba dni, przez które aktualizacja może czekać, zanim wstrzymanie skończy się samo. Stara wersja nie ma poprawek bezpieczeństwa i oddala się od tego, czego oczekują serwery Discorda, więc czekanie zawsze ma koniec",
    "Warn Web Build Change": "Ostrzegaj o nowym buildzie webowym",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Informuje przy starcie, że Discord wczytał nowy build interfejsu webowego, czyli części, której nie da się wstrzymać i od której zależą zaczepy interfejsu (mniej więcej raz dziennie)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "Tutaj niedostępne: wstrzymanie zostało napisane i sprawdzone tylko dla Discorda na Windows x64.",
    "The hold is off: Discord updates by itself.": "Wstrzymanie jest wyłączone: Discord aktualizuje się sam.",
    "Turned on. Restart Discord to start holding.": "Włączone. Uruchom Discorda ponownie, aby zacząć wstrzymywać aktualizacje.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Brak wstrzymania: aktualizator Discorda nie wczytał się tak, jak oczekuje wstrzymanie, więc Discord aktualizuje się sam.",
    "Update allowed: Discord installs it at its next start.": "Aktualizacja dozwolona: Discord zainstaluje ją przy następnym starcie.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "Wstrzymanie skończyło się samo po maksymalnej liczbie dni: Discord aktualizuje się sam.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Brak wstrzymania: ta instalacja jest w trakcie aktualizacji, więc aktualizator Discorda zostaje w spokoju.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "Nie wiadomo o żadnej czekającej aktualizacji: serwer aktualizacji Discorda nie był jeszcze pytany.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Interfejs webowy: niewstrzymywany, każdy start lub przeładowanie Discorda wczytuje najnowszy.",
    "The newest web build is the one you are running.": "Najnowszy build webowy to ten, którego używasz.",
    "A newer web build is out: the next start or reload of Discord loads it.": "Jest nowszy build webowy: następny start lub przeładowanie Discorda go wczyta.",
    "Reading the state of the hold": "Odczytywanie stanu wstrzymania",
    "Check now": "Sprawdź teraz",
    "Update now": "Aktualizuj teraz",

    // the two choices
    "Update Discord now?": "Zaktualizować Discorda teraz?",
    "Newer native modules will replace the ones you have.": "Nowsze moduły natywne zastąpią te, które masz.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord uruchomi się ponownie i zainstaluje aktualizację. Aktualizacja może zmienić kod, do którego podpina się ten mod: układy zrobione w kreatorze interfejsu mogą się zepsuć, dopóki nie zostaną poprawione.",
    "The restart also loads the newest web interface, as every start of Discord does.": "Ponowne uruchomienie wczyta też najnowszy interfejs webowy, jak każdy start Discorda.",
    "Later": "Później",
    "The hold could not be lifted. Turn the option off to update.": "Nie udało się zdjąć wstrzymania. Wyłącz opcję, aby zaktualizować.",

    // notifications
    "Discord update waiting": "Aktualizacja Discorda czeka",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Nowsze moduły natywne Discorda są wstrzymane. Kliknij, aby wybrać: aktualizuj teraz lub później.",
    "New Discord web build": "Nowy build webowy Discorda",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 jest wstrzymany."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Czeka: Discord $1, po raz pierwszy zauważony $2. Wstrzymanie skończy się samo $3."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "Czeka: Discord $1, po raz pierwszy zauważony $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Czekają: nowsze moduły natywne, po raz pierwszy zauważone $1. Wstrzymanie skończy się samo $2."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "Czekają: nowsze moduły natywne, po raz pierwszy zauważone $1."],
    [/^No update waiting, checked on (.+)\.$/, "Żadna aktualizacja nie czeka, sprawdzono $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Nie udało się zapytać serwera aktualizacji Discorda: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Interfejs webowy: build $1, wczytywany tutaj od $2. Nie jest wstrzymywany: każdy start lub przeładowanie Discorda wczytuje najnowszy."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 zastąpi $2."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 jest wstrzymany, masz $2. Kliknij, aby wybrać: aktualizuj teraz lub później."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord wczytał build webowy $1, wcześniej był $2. Jeśli coś w interfejsie wygląda dziwnie, to jest prawdopodobna przyczyna."],
];

export default { strings, rules } satisfies PluginStrings;
