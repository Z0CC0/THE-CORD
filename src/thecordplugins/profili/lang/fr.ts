/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** French strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Rôles et profils développés, indicateurs de plateforme, compte à rebours de l'exclusion, relations implicites dans l'onglet Amis et recherche de noms d'utilisateur libres",
    "Profile Popout": "Fenêtre de profil",
    "What opens when you click a name or an avatar": "Ce qui s'ouvre quand tu cliques sur un nom ou un avatar",
    "Discord's popout": "La fenêtre de Discord",
    "Popout with every role shown": "La fenêtre avec tous les rôles affichés",
    "The full profile instead of the popout": "Le profil complet à la place de la fenêtre",
    "Platform Indicators": "Indicateurs de plateforme",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Afficher la plateforme depuis laquelle les gens sont connectés (bureau, mobile, web, console, VR)",
    "Indicators In Member List": "Indicateurs dans la liste des membres",
    "Show platform indicators in the member list": "Afficher les indicateurs de plateforme dans la liste des membres",
    "Indicators In Profiles": "Indicateurs dans les profils",
    "Show platform indicators in user profiles, as badges": "Afficher les indicateurs de plateforme dans les profils, sous forme de badges",
    "Indicators In Messages": "Indicateurs dans les messages",
    "Show platform indicators next to the name in messages": "Afficher les indicateurs de plateforme à côté du nom dans les messages",
    "Color Mobile Indicator": "Colorer l'indicateur mobile",
    "Make the mobile indicator match the color of the user status": "Donner à l'indicateur mobile la couleur du statut de l'utilisateur",
    "Timeout Duration": "Durée de l'exclusion",
    "Show how much longer a timed out member's timeout will last": "Afficher combien de temps dure encore l'exclusion d'un membre exclu",
    "Timeout Display": "Où afficher l'exclusion",
    "Where to show the timeout duration": "Où afficher la durée de l'exclusion",
    "In the tooltip": "Dans l'infobulle",
    "Next to the timeout icon": "À côté de l'icône d'exclusion",
    "Implicit Relationships": "Relations implicites",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Afficher une section Implicites dans l'onglet Amis : les personnes à qui vous parlez souvent sans être amis",
    "Sort By Affinity": "Trier par affinité",
    "Sort implicit relationships by how much you interact with them": "Trier les relations implicites selon vos interactions avec elles",
    "timeout remaining": "d'exclusion restantes",
    "Implicit": "Implicites",
    "Desktop": "Bureau",
    "Web": "Web",
    "Mobile": "Mobile",
    "Embedded (Console or Game)": "Intégré (console ou jeu)",
    "VR": "VR",

    // free username finder
    "Find free usernames": "Trouver des noms d'utilisateur libres",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "Filtre autant que tu veux, seules les vérifications comptent : Discord en autorise environ 20, puis une pause d'environ 35 minutes.",
    "Done": "Terminé",
    "Try a name": "Essaie un nom",
    "Check": "Vérifier",
    "2 to 32 characters: letters, numbers, _ and a single .": "De 2 à 32 caractères : lettres, chiffres, _ et un seul .",
    "Copy": "Copier",
    "Filters": "Filtres",
    "Italian and English": "Italien et anglais",
    "Italian": "Italien",
    "English": "Anglais",
    "Invented": "Inventés",
    "Other names": "Autres noms",
    "Must contain these letters": "Doit contenir ces lettres",
    "Starts with": "Commence par",
    "Ends with": "Finit par",
    "Only free names": "Seulement les noms libres",
    "Stop": "Arrêter",
    "Check them all slowly": "Tous les vérifier tranquillement",
    "Click a name to check it, click a free one to copy it.": "Clique sur un nom pour le vérifier, sur un nom libre pour le copier.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Libre veut dire libre maintenant : quand tu le prends, Discord peut encore refuser un nom réservé. Le nom se change dans les paramètres de Discord.",
    "Can't reach Discord. Check your connection and try again.": "Impossible de joindre Discord. Vérifie ta connexion et réessaie.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord a demandé un captcha, la recherche s'est donc arrêtée. Réessaie plus tard.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord continue de refuser pour trop de requêtes, la recherche s'est donc arrêtée. Réessaie plus tard.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Implicites — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Limite de Discord : les vérifications reprennent dans $1"],
    [/^"(.+)" is free$/, "\"$1\" est libre"],
    [/^"(.+)" is taken$/, "\"$1\" est pris"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" n'est pas autorisé : $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 noms, $2 vérifiés, $3 libres"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Vérification automatique, il en reste $1. Elle continue tant que Discord est ouvert, même si tu fermes cette fenêtre."],
    [/^First (\d+) shown$/, "$1 premiers affichés"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord a répondu par une erreur (HTTP $1), la recherche s'est donc arrêtée."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "$1 noms ont été vérifiés pendant cette session, la recherche s'est donc arrêtée. Elle pourra reprendre après le redémarrage de Discord."],
];

export default { strings, rules } satisfies PluginStrings;
