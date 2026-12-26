/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** French strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Compresser les fichiers",
    "Compress Without Asking": "Compresser sans demander",
    "Compress Limit": "Limite de compression",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Quand une image ou une vidéo dépasse la limite d'envoi, propose de la réduire pour qu'elle passe. Rien n'est envoyé : le fichier réduit arrive dans la zone de message",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Réduit tout de suite les fichiers qui dépassent la limite, sans demander d'abord (la fenêtre montre quand même la progression et permet d'annuler)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Limite d'envoi en Mo à laquelle réduire les fichiers. 0 = celle que Discord te donne ici (Nitro et boosts du serveur compris), ou 10 Mo quand elle ne peut pas être lue",

    // the window
    "Shrink to fit": "Réduire pour que ça passe",
    "Shrink": "Réduire",
    "Cancel": "Annuler",
    "Close": "Fermer",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "La limite de Discord n'a pas pu être lue, donc 10 Mo sont pris par défaut. Tu peux en fixer une autre dans les options du plugin Chat.",
    "Reading the file…": "Lecture du fichier…",
    "Waiting for its turn": "En attente de son tour",
    "In the message box": "Dans la zone de message",
    "Quality: high": "Qualité : élevée",
    "Quality: good": "Qualité : bonne",
    "Quality: fair": "Qualité : correcte",
    "Quality: low": "Qualité : faible",
    "Stays a JPEG, as sharp as fits": "Reste un JPEG, aussi net que la limite le permet",
    "Becomes a WebP, as sharp as fits": "Devient un WebP, aussi net que la limite le permet",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "Les GIF animés ne peuvent pas être réduits",
    "Animated images cannot be shrunk": "Les images animées ne peuvent pas être réduites",
    "This kind of file cannot be shrunk": "Ce type de fichier ne peut pas être réduit",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "Le son est dans un format qui ne peut pas être décodé ici : la copie sera muette",
    "The sound could not be encoded here: the copy is silent": "Le son n'a pas pu être encodé ici : la copie est muette",
    "The chat this file was for is gone": "La discussion à laquelle ce fichier était destiné n'existe plus",
    "Something went wrong while shrinking this file": "Un problème est survenu pendant la réduction de ce fichier",
    "This image cannot be encoded here": "Cette image ne peut pas être encodée ici",
    "This image cannot be read here": "Cette image ne peut pas être lue ici",
    "This image could not be brought under the limit": "Cette image n'a pas pu passer sous la limite",
    "This file has no video that can be read here": "Ce fichier ne contient pas de vidéo lisible ici",
    "This video's format cannot be decoded here": "Le format de cette vidéo ne peut pas être décodé ici",
    "This video cannot be read here": "Cette vidéo ne peut pas être lue ici",
    "No video encoder is available here": "Aucun encodeur vidéo n'est disponible ici",
    "This video cannot be converted here": "Cette vidéo ne peut pas être convertie ici",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "Les GIF animés ne peuvent pas être réduits pour passer sous la limite d'envoi",
    "Only images and videos can be shrunk to fit the upload limit": "Seules les images et les vidéos peuvent être réduites pour passer sous la limite d'envoi",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Au-dessus de la limite d'envoi d'ici ($1). Les copies réduites arrivent dans la zone de message : rien n'est envoyé."],
    [/^(.+) → about (.+)$/, "$1 → environ $2"],
    [/^(.+) → at most (.+)$/, "$1 → au plus $2"],
    [/^Quality: (\d+)%$/, "Qualité : $1 %"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Trop long pour passer : $1 dans $2 laissent $3 kbps, et une copie regardable en demande $4. Environ $5 de cette vidéo passeraient."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "La copie fait $1, au-dessus de la limite, et une plus petite ne serait pas regardable"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "La première copie fait $1 : nouvel essai, une seule fois, en plus petit"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "Encore $1 après deux essais, au-dessus de la limite de $2"],
    [/^Shrunk from (.+) to (.+)$/, "Réduit de $1 à $2"],
];

export default { strings, rules } satisfies PluginStrings;
