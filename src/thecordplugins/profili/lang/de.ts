/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** German strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Erweiterte Rollen und Profile, Plattform-Anzeigen, Timeout-Countdown, implizite Beziehungen im Freunde-Tab und Suche nach freien Benutzernamen",
    "Profile Popout": "Profil-Popup",
    "What opens when you click a name or an avatar": "Was sich öffnet, wenn du einen Namen oder einen Avatar anklickst",
    "Discord's popout": "Discords Popup",
    "Popout with every role shown": "Das Popup mit allen Rollen ausgeklappt",
    "The full profile instead of the popout": "Das vollständige Profil statt des Popups",
    "Platform Indicators": "Plattform-Anzeigen",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Anzeigen, von welcher Plattform Leute verbunden sind (Desktop, Mobil, Web, Konsole, VR)",
    "Indicators In Member List": "Anzeigen in der Mitgliederliste",
    "Show platform indicators in the member list": "Plattform-Anzeigen in der Mitgliederliste zeigen",
    "Indicators In Profiles": "Anzeigen in Profilen",
    "Show platform indicators in user profiles, as badges": "Plattform-Anzeigen in Benutzerprofilen als Abzeichen zeigen",
    "Indicators In Messages": "Anzeigen in Nachrichten",
    "Show platform indicators next to the name in messages": "Plattform-Anzeigen neben dem Namen in Nachrichten zeigen",
    "Color Mobile Indicator": "Mobil-Anzeige einfärben",
    "Make the mobile indicator match the color of the user status": "Der Mobil-Anzeige die Farbe des Benutzerstatus geben",
    "Timeout Duration": "Timeout-Dauer",
    "Show how much longer a timed out member's timeout will last": "Anzeigen, wie lange der Timeout eines Mitglieds noch dauert",
    "Timeout Display": "Timeout-Anzeige",
    "Where to show the timeout duration": "Wo die Timeout-Dauer angezeigt wird",
    "In the tooltip": "Im Tooltip",
    "Next to the timeout icon": "Neben dem Timeout-Symbol",
    "Implicit Relationships": "Implizite Beziehungen",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Einen Abschnitt Implizit im Freunde-Tab zeigen: Leute, mit denen du oft schreibst, aber nicht befreundet bist",
    "Sort By Affinity": "Nach Affinität sortieren",
    "Sort implicit relationships by how much you interact with them": "Implizite Beziehungen danach sortieren, wie viel du mit ihnen interagierst",
    "timeout remaining": "Timeout verbleibend",
    "Implicit": "Implizit",
    "Desktop": "Desktop",
    "Web": "Web",
    "Mobile": "Mobil",
    "Embedded (Console or Game)": "Eingebettet (Konsole oder Spiel)",
    "VR": "VR",

    // free username finder
    "Find free usernames": "Freie Benutzernamen finden",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "Filtere, so viel du willst, nur die Prüfungen zählen: Discord erlaubt etwa 20, dann eine Pause von etwa 35 Minuten.",
    "Done": "Fertig",
    "Try a name": "Namen ausprobieren",
    "Check": "Prüfen",
    "2 to 32 characters: letters, numbers, _ and a single .": "2 bis 32 Zeichen: Buchstaben, Zahlen, _ und ein einzelner .",
    "Copy": "Kopieren",
    "Filters": "Filter",
    "Italian and English": "Italienisch und Englisch",
    "Italian": "Italienisch",
    "English": "Englisch",
    "Invented": "Erfunden",
    "Other names": "Andere Namen",
    "Must contain these letters": "Muss diese Buchstaben enthalten",
    "Starts with": "Beginnt mit",
    "Ends with": "Endet mit",
    "Only free names": "Nur freie Namen",
    "Stop": "Stopp",
    "Check them all slowly": "Alle langsam prüfen",
    "Click a name to check it, click a free one to copy it.": "Klicke auf einen Namen, um ihn zu prüfen, auf einen freien, um ihn zu kopieren.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Frei heißt: gerade frei. Wenn du ihn nimmst, kann Discord einen reservierten Namen noch ablehnen. Den Namen änderst du in den Discord-Einstellungen.",
    "Can't reach Discord. Check your connection and try again.": "Discord ist nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord hat ein Captcha verlangt, daher wurde die Suche beendet. Versuche es später erneut.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord lehnt weiterhin wegen zu vieler Anfragen ab, daher wurde die Suche beendet. Versuche es später erneut.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Implizit — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Discord-Limit: Prüfungen gehen weiter in $1"],
    [/^"(.+)" is free$/, "\"$1\" ist frei"],
    [/^"(.+)" is taken$/, "\"$1\" ist vergeben"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" ist nicht erlaubt: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 Namen, $2 geprüft, $3 frei"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Prüft selbstständig, noch $1. Läuft weiter, solange Discord offen ist, auch wenn du dieses Fenster schließt."],
    [/^First (\d+) shown$/, "Erste $1 angezeigt"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord hat mit einem Fehler geantwortet (HTTP $1), daher wurde die Suche beendet."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "In dieser Sitzung wurden $1 Namen geprüft, daher wurde die Suche beendet. Nach einem Neustart von Discord kann sie weitergehen."],
];

export default { strings, rules } satisfies PluginStrings;
