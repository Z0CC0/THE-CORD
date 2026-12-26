/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Italian strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Profili di notifica che tengono in silenzio le chat scelte finché sono attivi, e un riepilogo di quello che ti sei perso quando torni",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Profili Focus: finché un profilo è attivo, le chat che elenca non danno notifiche, suoni né avvisi. I segni di non letto e i contatori delle menzioni restano, le chiamate squillano lo stesso",
    "Focus Keybind": "Tasto di Focus",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Tasto che spegne Focus, o lo riaccende con l'ultimo profilo usato, per esempio Alt+F o Ctrl+Shift+M. Vuoto per nessuno",
    "Recap": "Riepilogo",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Riepilogo: quando torni, un piccolo avviso propone un pannello con quello che ti sei perso (menzioni e risposte, messaggi diretti non letti, le persone che passano sempre, le conversazioni più vivaci, quello che Focus ha silenziato)",
    "Recap Threshold": "Soglia del riepilogo",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Minuti di assenza (Discord non in primo piano, o PC inattivo) prima che venga proposto un riepilogo",
    "At least 1 minute": "Almeno 1 minuto",
    "Recap On Start": "Riepilogo all'avvio",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Proponi un riepilogo anche all'avvio di Discord. Per il tempo in cui Discord era chiuso ci sono solo i conteggi, non i messaggi",
    "Recap Keybind": "Tasto del riepilogo",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Tasto che apre il riepilogo, per esempio Alt+R. Vuoto per nessuno",
    "Open the recap of what you missed": "Apri il riepilogo di quello che ti sei perso",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus è spento",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus attivo: Lavoro",
    "Focus on: Game": "Focus attivo: Gioco",
    "Focus on: Night": "Focus attivo: Notte",
    "Off": "Spento",
    "Open recap": "Apri il riepilogo",
    "Edit profiles": "Modifica i profili",
    "silenced": "silenziati",
    "Work": "Lavoro",
    "Game": "Gioco",
    "Night": "Notte",

    // recap panel
    "Since": "Da",
    "Close": "Chiudi",
    "Nothing new.": "Niente di nuovo.",
    "Mentions and replies": "Menzioni e risposte",
    "Other mentions Discord counts, without the message": "Altre menzioni contate da Discord, senza il messaggio",
    "mentions": "menzioni",
    "Direct messages and groups": "Messaggi diretti e gruppi",
    "People who always get through": "Persone che passano sempre",
    "Liveliest conversations": "Conversazioni più vivaci",
    "messages": "messaggi",
    "message": "messaggio",
    "reactions": "reazioni",
    "Unread": "Non letto",
    "Unread channels, counted by Discord": "Canali non letti, contati da Discord",
    "unread": "non letti",
    "Silenced by Focus": "Silenziati da Focus",
    "still on": "ancora attivo",
    "For the time Discord was closed there are only counts, not messages.": "Per il tempo in cui Discord era chiuso ci sono solo i conteggi, non i messaggi.",
    "No text (attachment or embed)": "Nessun testo (allegato o anteprima)",

    // profiles in the settings
    "Focus profiles": "Profili Focus",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "È attivo un profilo alla volta, o nessuno. Cambialo dal pulsante rotondo in cima all'elenco dei server, con il tasto, oppure lascia fare agli orari.",
    "On": "Attivo",
    "Scheduled": "A orari",
    "Turn on": "Attiva",
    "Turn off": "Spegni",
    "Edit": "Modifica",
    "Delete": "Elimina",
    "New profile": "Nuovo profilo",
    "Delete profile": "Elimina profilo",
    "Delete this profile? Its lists and its schedule are lost.": "Eliminare questo profilo? I suoi elenchi e i suoi orari vanno persi.",
    "Cancel": "Annulla",

    // profile editor
    "Edit profile": "Modifica profilo",
    "Save": "Salva",
    "Name": "Nome",
    "Quiet while this profile is on": "In silenzio finché il profilo è attivo",
    "Every server": "Tutti i server",
    "Servers": "Server",
    "Single channels": "Singoli canali",
    "Every direct message and group": "Tutti i messaggi diretti e i gruppi",
    "Always get through": "Passano sempre",
    "People": "Persone",
    "Words, separated by commas": "Parole, separate da virgole",
    "A message from one of these people, or with one of these words, is never silenced.": "Un messaggio di una di queste persone, o con una di queste parole, non viene mai silenziato.",
    "Schedule": "Orari",
    "Turn on by itself at these times": "Si attiva da solo in questi orari",
    "Mon": "Lun",
    "Tue": "Mar",
    "Wed": "Mer",
    "Thu": "Gio",
    "Fri": "Ven",
    "Sat": "Sab",
    "Sun": "Dom",
    "From": "Dalle",
    "to": "alle",
    "ends the next day": "finisce il giorno dopo",
    "Remove": "Togli",
    "Add a time range": "Aggiungi una fascia oraria",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Una fascia che supera la mezzanotte appartiene al giorno in cui inizia. Se spegni il profilo a mano, resta spento fino all'inizio della fascia successiva.",
    "Group": "Gruppo",
    "Nothing found": "Nessun risultato",
    "Type to find the others": "Scrivi per trovare gli altri",
};

const units = { min: "$1 min", h: "$1 h", d: "$1 g" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Sei stato via <D>. Menzioni: $2 · Chat con novità: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord è rimasto chiuso <D>. Menzioni: $2 · Chat con novità: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus è rimasto attivo <D>. Messaggi silenziati: $2 · Chat: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Mentre Discord era chiuso. Menzioni: $1 · Chat con novità: $2"],
    [/^Focus on: (.+)$/, "Focus attivo: $1"],
];

export default { strings, rules } satisfies PluginStrings;
