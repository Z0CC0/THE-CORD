/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** French strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Dernier message sous chaque MP, et une notification dans Discord avec le texte des nouveaux messages",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "Aperçu dans les MP",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Afficher le dernier message sous chaque MP et groupe dans la liste des Messages privés, avec il y a combien de temps il est arrivé",
    "Preview Hide Muted": "Pas d'aperçu si en sourdine",
    "No preview for muted DMs and groups": "Pas d'aperçu pour les MP et groupes en sourdine",
    "Popups": "Notifications",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Notification dans Discord avec qui a écrit et quoi, quand un message arrive dans un chat que tu ne regardes pas. Clique pour ouvrir le chat",
    "Popup Direct Messages": "Notifications des MP",
    "Pop-ups for direct messages": "Notifications pour les messages privés",
    "Popup Groups": "Notifications des groupes",
    "Pop-ups for group DMs": "Notifications pour les MP de groupe",
    "Popup Server Messages": "Notifications des serveurs",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Quels messages des serveurs donnent une notification. Un serveur, une catégorie ou un salon en sourdine n'en donne jamais ; Ne pas déranger ne les bloque pas",
    "None": "Aucun",
    "Following the notification setting of each server and channel": "Selon le réglage de notifications de chaque serveur et salon",
    "Discord's setting, plus every message from a friend": "Le réglage de Discord, plus chaque message d'un ami",
    "Popup Length": "Longueur de la notification",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Texte le plus long affiché dans une notification, en caractères (les messages plus longs sont coupés)",
    "Popup Only Focused": "Seulement si Discord est au premier plan",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Seulement quand Discord est la fenêtre active : sinon Windows affiche à la place la notification de Discord, donc le même salon donne une notification une fois sur deux",
    "Popup Hide In Streamer Mode": "Pas de notifications en mode streamer",
    "No pop-ups in Streamer Mode": "Pas de notifications en mode streamer",
    "Popup Ignore Users": "Utilisateurs sans notifications",
    "User IDs that never get a pop-up, separated by commas": "ID d'utilisateurs qui ne donnent jamais de notification, séparés par des virgules",

    // DM list
    "You": "Toi",
    "Official Discord Message": "Message officiel de Discord",
    "voice message": "message vocal",
    "link": "lien",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "$1 membres"],
    [/^1 image$/, "1 image"],
    [/^(\d+) images$/, "$1 images"],
    [/^1 video$/, "1 vidéo"],
    [/^(\d+) videos$/, "$1 vidéos"],
    [/^1 file$/, "1 fichier"],
    [/^(\d+) files$/, "$1 fichiers"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "$1 GIF"],
    [/^sticker (.+)$/, "sticker $1"],
];

export default { strings, rules } satisfies PluginStrings;
