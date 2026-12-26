/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Polish strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Profile powiadomień, które wyciszają wybrane czaty, dopóki są włączone, oraz podsumowanie tego, co cię ominęło, gdy wracasz",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Profile Focus: dopóki profil jest włączony, wymienione w nim czaty nie dają powiadomień, dźwięku ani wyskakujących okienek. Znaczniki nieprzeczytanych i liczniki wzmianek zostają, połączenia nadal dzwonią",
    "Focus Keybind": "Skrót Focus",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Skrót, który wyłącza Focus albo włącza go ponownie z ostatnio używanym profilem, np. Alt+F lub Ctrl+Shift+M. Puste — brak skrótu",
    "Recap": "Podsumowanie",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Podsumowanie: gdy wracasz, mała informacja proponuje panel z tym, co cię ominęło (wzmianki i odpowiedzi, nieprzeczytane wiadomości prywatne, osoby, które zawsze przechodzą, najżywsze rozmowy, to, co wyciszył Focus)",
    "Recap Threshold": "Próg podsumowania",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Minuty nieobecności (Discord nie na pierwszym planie albo bezczynny komputer), po których proponowane jest podsumowanie",
    "At least 1 minute": "Co najmniej 1 minuta",
    "Recap On Start": "Podsumowanie przy starcie",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Proponuj podsumowanie także przy starcie Discorda. Za czas, gdy Discord był zamknięty, są tylko liczby, bez wiadomości",
    "Recap Keybind": "Skrót podsumowania",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Skrót otwierający podsumowanie, np. Alt+R. Puste — brak skrótu",
    "Open the recap of what you missed": "Otwórz podsumowanie tego, co cię ominęło",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus jest wyłączony",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus włączony: Praca",
    "Focus on: Game": "Focus włączony: Gra",
    "Focus on: Night": "Focus włączony: Noc",
    "Off": "Wyłączony",
    "Open recap": "Otwórz podsumowanie",
    "Edit profiles": "Edytuj profile",
    "silenced": "wyciszonych",
    "Work": "Praca",
    "Game": "Gra",
    "Night": "Noc",

    // recap panel
    "Since": "Od",
    "Close": "Zamknij",
    "Nothing new.": "Nic nowego.",
    "Mentions and replies": "Wzmianki i odpowiedzi",
    "Other mentions Discord counts, without the message": "Inne wzmianki policzone przez Discorda, bez wiadomości",
    "mentions": "wzmianek",
    "Direct messages and groups": "Wiadomości prywatne i grupy",
    "People who always get through": "Osoby, które zawsze przechodzą",
    "Liveliest conversations": "Najżywsze rozmowy",
    "messages": "wiadomości",
    "message": "wiadomość",
    "reactions": "reakcji",
    "Unread": "Nieprzeczytane",
    "Unread channels, counted by Discord": "Nieprzeczytane kanały, policzone przez Discorda",
    "unread": "nieprzeczytanych",
    "Silenced by Focus": "Wyciszone przez Focus",
    "still on": "nadal włączony",
    "For the time Discord was closed there are only counts, not messages.": "Za czas, gdy Discord był zamknięty, są tylko liczby, bez wiadomości.",
    "No text (attachment or embed)": "Bez tekstu (załącznik lub osadzenie)",

    // profiles in the settings
    "Focus profiles": "Profile Focus",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "Naraz włączony jest jeden profil albo żaden. Przełączaj okrągłym przyciskiem na górze listy serwerów, skrótem albo zostaw to harmonogramowi.",
    "On": "Włączony",
    "Scheduled": "Z harmonogramem",
    "Turn on": "Włącz",
    "Turn off": "Wyłącz",
    "Edit": "Edytuj",
    "Delete": "Usuń",
    "New profile": "Nowy profil",
    "Delete profile": "Usuń profil",
    "Delete this profile? Its lists and its schedule are lost.": "Usunąć ten profil? Jego listy i harmonogram przepadną.",
    "Cancel": "Anuluj",

    // profile editor
    "Edit profile": "Edytuj profil",
    "Save": "Zapisz",
    "Name": "Nazwa",
    "Quiet while this profile is on": "Wyciszone, dopóki profil jest włączony",
    "Every server": "Wszystkie serwery",
    "Servers": "Serwery",
    "Single channels": "Pojedyncze kanały",
    "Every direct message and group": "Wszystkie wiadomości prywatne i grupy",
    "Always get through": "Zawsze przechodzą",
    "People": "Osoby",
    "Words, separated by commas": "Słowa, oddzielone przecinkami",
    "A message from one of these people, or with one of these words, is never silenced.": "Wiadomość od jednej z tych osób albo z jednym z tych słów nigdy nie jest wyciszana.",
    "Schedule": "Harmonogram",
    "Turn on by itself at these times": "Włącza się sam w tych godzinach",
    "Mon": "Pon",
    "Tue": "Wt",
    "Wed": "Śr",
    "Thu": "Czw",
    "Fri": "Pt",
    "Sat": "Sob",
    "Sun": "Ndz",
    "From": "Od",
    "to": "do",
    "ends the next day": "kończy się następnego dnia",
    "Remove": "Usuń",
    "Add a time range": "Dodaj przedział czasu",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Przedział przechodzący przez północ należy do dnia, w którym się zaczyna. Ręcznie wyłączony profil pozostaje wyłączony do początku następnego przedziału.",
    "Group": "Grupa",
    "Nothing found": "Nic nie znaleziono",
    "Type to find the others": "Pisz, aby znaleźć pozostałe",
};

const units = { min: "$1 min", h: "$1 godz.", d: "$1 dni" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Nie było cię <D>. Wzmianki: $2 · Czaty z nowościami: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord był zamknięty <D>. Wzmianki: $2 · Czaty z nowościami: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus był włączony <D>. Wyciszone wiadomości: $2 · Czaty: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Gdy Discord był zamknięty. Wzmianki: $1 · Czaty z nowościami: $2"],
    [/^Focus on: (.+)$/, "Focus włączony: $1"],
];

export default { strings, rules } satisfies PluginStrings;
