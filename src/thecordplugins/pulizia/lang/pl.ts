/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Polish strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Ukrywa reklamy Discorda dla osób bez Nitro: przede wszystkim misje, potem oferty Nitro i Sklepu oraz, jeśli chcesz, promocje boostów i aplikacji. Tylko ukrywanie: nic nie jest odblokowywane ani udawane",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Misje",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Misje: karta Misje w wiadomościach prywatnych, pasek misji nad panelem użytkownika, misje w sekcji Aktywni teraz i na liście członków, karta Misje w Odkrywaniu, osadzone misje na czacie, okienka, odznaki i powiadomienia misji. Discord przestaje pytać swoje serwery o misje",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: karta Nitro w wiadomościach prywatnych, przycisk prezentu w polu wiadomości, oferty, okresy próbne i przypomnienia Nitro na pasku u góry, okienka, odznaki i ogłoszenia Nitro, wiersz Nitro w ustawieniach",
    "Shop": "Sklep",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Sklep: karta Sklep w wiadomościach prywatnych, karta ofert gier nad panelem użytkownika, okienka i odznaki sklepu",
    "Locked Emojis": "Zablokowane emoji",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "W wyborze emoji pomiń kategorie innych serwerów, których emoji można używać tylko z Nitro",
    "Server Boosts": "Boosty serwera",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Boosty serwera: pasek postępu boostów na górze listy kanałów, okienka boostów, wiersz Boost serwera w ustawieniach. Ustawienia serwera pozostają nietknięte",
    "Apps And Activities": "Aplikacje i aktywności",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "Aplikacje i aktywności: przycisk aplikacji w polu wiadomości i okienka reklamujące aplikacje i aktywności. Polecenia z ukośnikiem nadal działają",
    "Other Notices": "Inne powiadomienia",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Inne powiadomienia: paski proszące o pobranie aplikacji, połączenie Spotify lub YouTube albo wypełnienie ankiety, oraz zachęty do połączenia kont w grach"
};

export default { strings } satisfies PluginStrings;
