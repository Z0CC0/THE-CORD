/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Italian strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Nasconde la pubblicita' di Discord per chi non ha Nitro: prima di tutto le Missioni, poi le offerte di Nitro e del Negozio e, se vuoi, le promozioni dei potenziamenti e delle app. Solo nascondere: niente viene sbloccato o finto",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Missioni",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Missioni: la scheda Missioni nei messaggi diretti, la barra delle missioni sopra il pannello utente, le missioni in Attivi ora e nell'elenco membri, la scheda Missioni in Esplora, le anteprime delle missioni in chat, i pop-up, i badge e gli avvisi delle missioni. Discord smette di chiedere le missioni ai suoi server",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: la scheda Nitro nei messaggi diretti, il pulsante regalo nella casella dei messaggi, offerte, prove e promemoria di Nitro nella barra in alto, pop-up, badge e finestre di annuncio di Nitro, la voce Nitro nelle impostazioni",
    "Shop": "Negozio",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Negozio: la scheda Negozio nei messaggi diretti, la scheda delle offerte di giochi sopra il pannello utente, i pop-up e i badge del negozio",
    "Locked Emojis": "Emoji bloccate",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "Nel selettore delle emoji, togli le categorie degli altri server le cui emoji si usano solo con Nitro",
    "Server Boosts": "Potenziamenti del server",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Potenziamenti del server: la barra di avanzamento dei potenziamenti in cima all'elenco dei canali, i pop-up dei potenziamenti, la voce Potenziamento server nelle impostazioni. Le impostazioni del server non vengono toccate",
    "Apps And Activities": "App e attivita'",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "App e attivita': il pulsante delle app nella casella dei messaggi e i pop-up che pubblicizzano app e attivita'. I comandi con la barra funzionano lo stesso",
    "Other Notices": "Altri avvisi",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Altri avvisi: le barre che chiedono di scaricare l'app, collegare Spotify o YouTube o rispondere a un sondaggio, e gli inviti a collegare gli account di gioco"
};

export default { strings } satisfies PluginStrings;
