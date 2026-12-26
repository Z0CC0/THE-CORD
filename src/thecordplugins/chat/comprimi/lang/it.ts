/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Italian strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Comprimi i file",
    "Compress Without Asking": "Comprimi senza chiedere",
    "Compress Limit": "Limite per la compressione",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Quando un'immagine o un video supera il limite di caricamento, proponi di ridurlo perche' ci stia. Non viene inviato nulla: il file ridotto finisce nella casella del messaggio",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Riduci subito i file oltre il limite, senza chiedere prima (la finestra mostra comunque l'avanzamento e si puo' annullare)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Limite di caricamento in MB a cui ridurre i file. 0 = quello che Discord ti da' qui (Nitro e potenziamenti del server compresi), oppure 10 MB quando non si riesce a leggerlo",

    // the window
    "Shrink to fit": "Riduci per rientrare nel limite",
    "Shrink": "Riduci",
    "Cancel": "Annulla",
    "Close": "Chiudi",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Non sono riuscito a leggere il limite di Discord, quindi uso 10 MB. Puoi impostarne un altro nelle opzioni del plugin Chat.",
    "Reading the file…": "Leggo il file…",
    "Waiting for its turn": "In attesa del suo turno",
    "In the message box": "Nella casella del messaggio",
    "Quality: high": "Qualita': alta",
    "Quality: good": "Qualita': buona",
    "Quality: fair": "Qualita': discreta",
    "Quality: low": "Qualita': bassa",
    "Stays a JPEG, as sharp as fits": "Resta un JPEG, nitido quanto il limite permette",
    "Becomes a WebP, as sharp as fits": "Diventa un WebP, nitido quanto il limite permette",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "Le GIF animate non si possono ridurre",
    "Animated images cannot be shrunk": "Le immagini animate non si possono ridurre",
    "This kind of file cannot be shrunk": "Questo tipo di file non si puo' ridurre",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "L'audio e' in un formato che qui non si riesce a decodificare: la copia sara' muta",
    "The sound could not be encoded here: the copy is silent": "Qui non si e' riusciti a codificare l'audio: la copia e' muta",
    "The chat this file was for is gone": "La chat a cui era destinato questo file non c'e' piu'",
    "Something went wrong while shrinking this file": "Qualcosa e' andato storto durante la riduzione di questo file",
    "This image cannot be encoded here": "Qui non si riesce a codificare questa immagine",
    "This image cannot be read here": "Qui non si riesce a leggere questa immagine",
    "This image could not be brought under the limit": "Non si e' riusciti a portare questa immagine sotto il limite",
    "This file has no video that can be read here": "In questo file non c'e' un video che qui si riesca a leggere",
    "This video's format cannot be decoded here": "Il formato di questo video qui non si riesce a decodificare",
    "This video cannot be read here": "Qui non si riesce a leggere questo video",
    "No video encoder is available here": "Qui non c'e' nessun codificatore video disponibile",
    "This video cannot be converted here": "Qui non si riesce a convertire questo video",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "Le GIF animate non si possono ridurre per rientrare nel limite di caricamento",
    "Only images and videos can be shrunk to fit the upload limit": "Solo immagini e video si possono ridurre per rientrare nel limite di caricamento",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Oltre il limite di caricamento di qui ($1). Le copie ridotte finiscono nella casella del messaggio: non viene inviato nulla."],
    [/^(.+) → about (.+)$/, "$1 → circa $2"],
    [/^(.+) → at most (.+)$/, "$1 → al massimo $2"],
    [/^Quality: (\d+)%$/, "Qualita': $1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Troppo lungo per starci: $1 in $2 lasciano $3 kbps, e una copia guardabile ne richiede $4. Di questo video ci starebbero circa $5."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "La copia e' venuta di $1, oltre il limite, e una piu' piccola non sarebbe guardabile"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "La prima copia e' venuta di $1: riprovo una volta, piu' piccola"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "Ancora $1 dopo due tentativi, oltre il limite di $2"],
    [/^Shrunk from (.+) to (.+)$/, "Ridotto da $1 a $2"],
];

export default { strings, rules } satisfies PluginStrings;
