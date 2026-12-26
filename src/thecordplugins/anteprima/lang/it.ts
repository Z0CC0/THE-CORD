/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Italian strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Ultimo messaggio sotto ogni DM, e un avviso dentro Discord con il testo dei nuovi messaggi",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "Anteprima nei DM",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Mostra l'ultimo messaggio sotto ogni DM e gruppo nell'elenco dei Messaggi diretti, con quanto tempo fa è arrivato",
    "Preview Hide Muted": "Niente anteprima se silenziato",
    "No preview for muted DMs and groups": "Nessuna anteprima per DM e gruppi silenziati",
    "Popups": "Avvisi",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Avviso dentro Discord con chi ha scritto e cosa, quando arriva un messaggio in una chat che non stai guardando. Cliccalo per aprire la chat",
    "Popup Direct Messages": "Avvisi per i DM",
    "Pop-ups for direct messages": "Avvisi per i messaggi diretti",
    "Popup Groups": "Avvisi per i gruppi",
    "Pop-ups for group DMs": "Avvisi per i gruppi privati",
    "Popup Server Messages": "Avvisi dai server",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Quali messaggi dei server danno un avviso. Un server, una categoria o un canale silenziati non lo danno mai; Non disturbare non li ferma",
    "None": "Nessuno",
    "Following the notification setting of each server and channel": "Secondo le notifiche impostate per ogni server e canale",
    "Discord's setting, plus every message from a friend": "Le notifiche di Discord, più ogni messaggio di un amico",
    "Popup Length": "Lunghezza dell'avviso",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Testo più lungo mostrato in un avviso, in caratteri (i messaggi più lunghi vengono tagliati)",
    "Popup Only Focused": "Solo con Discord in primo piano",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Solo quando Discord è la finestra attiva: altrimenti Windows mostra al suo posto la notifica di Discord, così la stessa chat dà un avviso una volta sì e una no",
    "Popup Hide In Streamer Mode": "Niente avvisi in modalità streamer",
    "No pop-ups in Streamer Mode": "Nessun avviso in modalità streamer",
    "Popup Ignore Users": "Utenti senza avvisi",
    "User IDs that never get a pop-up, separated by commas": "ID utente che non danno mai avvisi, separati da virgola",

    // DM list
    "You": "Tu",
    "Official Discord Message": "Messaggio ufficiale di Discord",
    "voice message": "messaggio vocale",
    "link": "link",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "$1 membri"],
    [/^1 image$/, "1 immagine"],
    [/^(\d+) images$/, "$1 immagini"],
    [/^1 video$/, "1 video"],
    [/^(\d+) videos$/, "$1 video"],
    [/^1 file$/, "1 file"],
    [/^(\d+) files$/, "$1 file"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "$1 GIF"],
    [/^sticker (.+)$/, "sticker $1"],
];

export default { strings, rules } satisfies PluginStrings;
