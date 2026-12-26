/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** French strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Un seul endroit pour chaque image, vidéo, GIF, fichier et lien passé par vos discussions : une galerie de toutes vos discussions avec des filtres par personne, discussion, date et texte. Tout reste sur ce PC",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Messages privés",
    "Collect from direct messages and group chats": "Collecter depuis les messages privés et les groupes",
    "Servers": "Serveurs",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Collecter depuis les serveurs. Le trafic en direct des serveurs est énorme : par défaut, seuls les salons que vous ouvrez sont lus",
    "Only the channels I open": "Seulement les salons que j'ouvre",
    "Every channel, as messages arrive": "Tous les salons, à l'arrivée des messages",
    "Never": "Jamais",
    "Age Restricted": "Salons soumis à une limite d'âge",
    "Collect from age-restricted (NSFW) channels too": "Collecter aussi depuis les salons soumis à une limite d'âge (NSFW)",
    "Max Items": "Nombre maximal d'éléments",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Nombre maximal d'éléments conservés : au-delà, les plus anciens sont supprimés (0 = aucune limite). 50000 éléments occupent quelques dizaines de mégaoctets",
    "Max Age Days": "Âge maximal en jours",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Supprimer les éléments des messages plus vieux que ce nombre de jours (0 = les garder quel que soit leur âge)",
    "Renew Links": "Renouveler les liens",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Renouveler les liens Discord expirés de ce qui est à l'écran dans la bibliothèque (au plus une requête à Discord toutes les quelques secondes, aucune quand la bibliothèque est fermée)",
    "Toolbar Button": "Bouton dans la barre",
    "Library button in the title bar, next to the inbox": "Bouton de la bibliothèque dans la barre de titre, à côté de la boîte de réception",
    "Storage": "Stockage",
    "What the library holds": "Ce que contient la bibliothèque",

    // settings panel
    "Counting…": "Comptage…",
    "Open library": "Ouvrir la bibliothèque",
    "Count again": "Recompter",
    "Collect everywhere again": "Collecter de nouveau partout",
    "Forget everything": "Tout oublier",

    // confirmations
    "Forget everything?": "Tout oublier ?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Tous les éléments de la bibliothèque sont supprimés de ce PC. Les messages sur Discord ne sont pas touchés.",
    "Cancel": "Annuler",
    "Forget this chat?": "Oublier cette discussion ?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Tous les éléments collectés dans cette discussion sont supprimés de ce PC. Les messages sur Discord ne sont pas touchés.",
    "Forget this chat": "Oublier cette discussion",

    // channel and user menus
    "Library of this chat": "Bibliothèque de cette discussion",
    "Library of this person": "Bibliothèque de cette personne",
    "Do not collect here": "Ne pas collecter ici",
    "Chat forgotten": "Discussion oubliée",

    // item menu
    "Open": "Ouvrir",
    "Jump to message": "Aller au message",
    "Copy link": "Copier le lien",
    "Download": "Télécharger",
    "Only this person": "Seulement cette personne",
    "Only this chat": "Seulement cette discussion",
    "Forget this item": "Oublier cet élément",
    "Download failed: opening the link in the browser instead": "Échec du téléchargement : ouverture du lien dans le navigateur",

    // the window
    "Library": "Bibliothèque",
    "Media": "Médias",
    "Links": "Liens",
    "Files": "Fichiers",
    "Anyone": "Tout le monde",
    "Everywhere": "Partout",
    "From": "Du",
    "To": "Au",
    "By size": "Par taille",
    "By date": "Par date",
    "Largest first": "Les plus gros d'abord",
    "Smallest first": "Les plus petits d'abord",
    "Newest first": "Les plus récents d'abord",
    "Oldest first": "Les plus anciens d'abord",
    "Loading…": "Chargement…",
    "Nothing matches these filters": "Rien ne correspond à ces filtres",
    "Nothing here yet": "Rien ici pour l'instant",
    "Items appear as messages arrive and as you open chats.": "Les éléments apparaissent à mesure que les messages arrivent et que vous ouvrez des discussions.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord a refusé de renouveler les liens expirés : en pause quelques minutes",
    "New items: refresh": "Nouveaux éléments : actualiser",
    "Type to narrow the list": "Tapez pour réduire la liste",
    "Nothing found": "Rien trouvé",
    "Server": "Serveur",
    "Direct messages": "Messages privés",
    "Unknown": "Inconnu",
    "Video": "Vidéo",
    "Deleted": "Supprimé",
    "Forwarded": "Transféré",
    "Preview": "Aperçu",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 éléments, environ $2 sur ce PC"],
    [/^Not collecting in (\d+) chats$/, "Pas de collecte dans $1 discussions"],
    [/^([\d.,'\s]+) items$/, "$1 éléments"],
    [/^([\d.,'\s]+) found so far$/, "$1 trouvés pour l'instant"],
    [/^([\d.,'\s]+) found$/, "$1 trouvés"],
];

export default { strings, rules } satisfies PluginStrings;
