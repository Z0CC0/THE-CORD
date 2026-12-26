/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Polish strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Ostatnia wiadomość pod każdym DM i powiadomienie w Discordzie z treścią nowych wiadomości",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "Podgląd w DM",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Pokazuj ostatnią wiadomość pod każdym DM i grupą na liście wiadomości prywatnych oraz ile czasu temu przyszła",
    "Preview Hide Muted": "Bez podglądu dla wyciszonych",
    "No preview for muted DMs and groups": "Brak podglądu dla wyciszonych DM i grup",
    "Popups": "Powiadomienia",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Powiadomienie w Discordzie, kto i co napisał, gdy wiadomość przychodzi na czat, którego nie oglądasz. Kliknij, aby otworzyć czat",
    "Popup Direct Messages": "Powiadomienia z DM",
    "Pop-ups for direct messages": "Powiadomienia o wiadomościach prywatnych",
    "Popup Groups": "Powiadomienia z grup",
    "Pop-ups for group DMs": "Powiadomienia z grupowych DM",
    "Popup Server Messages": "Powiadomienia z serwerów",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Które wiadomości z serwerów dają powiadomienie. Wyciszony serwer, kategoria lub kanał nigdy go nie daje; Nie przeszkadzać ich nie blokuje",
    "None": "Żadne",
    "Following the notification setting of each server and channel": "Według ustawień powiadomień każdego serwera i kanału",
    "Discord's setting, plus every message from a friend": "Ustawienia Discorda, plus każda wiadomość od znajomego",
    "Popup Length": "Długość powiadomienia",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Najdłuższy tekst w powiadomieniu, w znakach (dłuższe wiadomości są ucinane)",
    "Popup Only Focused": "Tylko gdy Discord jest aktywny",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Tylko gdy Discord jest aktywnym oknem: w przeciwnym razie Windows pokazuje zamiast tego powiadomienie Discorda, więc ten sam czat daje powiadomienie raz tak, raz nie",
    "Popup Hide In Streamer Mode": "Bez powiadomień w trybie streamera",
    "No pop-ups in Streamer Mode": "Brak powiadomień w trybie streamera",
    "Popup Ignore Users": "Użytkownicy bez powiadomień",
    "User IDs that never get a pop-up, separated by commas": "ID użytkowników, którzy nigdy nie wywołują powiadomień, oddzielone przecinkami",

    // DM list
    "You": "Ty",
    "Official Discord Message": "Oficjalna wiadomość Discorda",
    "voice message": "wiadomość głosowa",
    "link": "link",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "Członkowie: $1"],
    [/^1 image$/, "1 obraz"],
    [/^(\d+) images$/, "Obrazy: $1"],
    [/^1 video$/, "1 film"],
    [/^(\d+) videos$/, "Filmy: $1"],
    [/^1 file$/, "1 plik"],
    [/^(\d+) files$/, "Pliki: $1"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "GIF-y: $1"],
    [/^sticker (.+)$/, "naklejka $1"],
];

export default { strings, rules } satisfies PluginStrings;
