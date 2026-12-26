/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** French strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Des profils de notification qui gardent silencieuses les discussions choisies tant qu'ils sont actifs, et un récapitulatif de ce que tu as manqué à ton retour",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Profils Focus : tant qu'un profil est actif, les discussions qu'il liste ne donnent ni notification, ni son, ni pop-up. Les marques de non-lu et les compteurs de mentions restent, les appels sonnent toujours",
    "Focus Keybind": "Raccourci de Focus",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Raccourci qui éteint Focus, ou le rallume avec le dernier profil utilisé, par exemple Alt+F ou Ctrl+Shift+M. Vide pour aucun",
    "Recap": "Récapitulatif",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Récapitulatif : à ton retour, un petit avis propose un panneau avec ce que tu as manqué (mentions et réponses, messages privés non lus, les personnes qui passent toujours, les conversations les plus animées, ce que Focus a rendu silencieux)",
    "Recap Threshold": "Seuil du récapitulatif",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Minutes d'absence (Discord pas au premier plan, ou PC inactif) avant qu'un récapitulatif soit proposé",
    "At least 1 minute": "Au moins 1 minute",
    "Recap On Start": "Récapitulatif au démarrage",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Proposer aussi un récapitulatif au démarrage de Discord. Pour le temps où Discord était fermé, il n'y a que des compteurs, pas les messages",
    "Recap Keybind": "Raccourci du récapitulatif",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Raccourci qui ouvre le récapitulatif, par exemple Alt+R. Vide pour aucun",
    "Open the recap of what you missed": "Ouvrir le récapitulatif de ce que tu as manqué",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus est éteint",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus actif : Travail",
    "Focus on: Game": "Focus actif : Jeu",
    "Focus on: Night": "Focus actif : Nuit",
    "Off": "Éteint",
    "Open recap": "Ouvrir le récapitulatif",
    "Edit profiles": "Modifier les profils",
    "silenced": "rendus silencieux",
    "Work": "Travail",
    "Game": "Jeu",
    "Night": "Nuit",

    // recap panel
    "Since": "Depuis",
    "Close": "Fermer",
    "Nothing new.": "Rien de nouveau.",
    "Mentions and replies": "Mentions et réponses",
    "Other mentions Discord counts, without the message": "Autres mentions comptées par Discord, sans le message",
    "mentions": "mentions",
    "Direct messages and groups": "Messages privés et groupes",
    "People who always get through": "Personnes qui passent toujours",
    "Liveliest conversations": "Conversations les plus animées",
    "messages": "messages",
    "message": "message",
    "reactions": "réactions",
    "Unread": "Non lu",
    "Unread channels, counted by Discord": "Salons non lus, comptés par Discord",
    "unread": "non lus",
    "Silenced by Focus": "Rendus silencieux par Focus",
    "still on": "encore actif",
    "For the time Discord was closed there are only counts, not messages.": "Pour le temps où Discord était fermé, il n'y a que des compteurs, pas les messages.",
    "No text (attachment or embed)": "Pas de texte (pièce jointe ou intégration)",

    // profiles in the settings
    "Focus profiles": "Profils Focus",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "Un seul profil est actif à la fois, ou aucun. Change-le avec le bouton rond en haut de la liste des serveurs, avec le raccourci, ou laisse faire l'horaire.",
    "On": "Actif",
    "Scheduled": "Programmé",
    "Turn on": "Activer",
    "Turn off": "Éteindre",
    "Edit": "Modifier",
    "Delete": "Supprimer",
    "New profile": "Nouveau profil",
    "Delete profile": "Supprimer le profil",
    "Delete this profile? Its lists and its schedule are lost.": "Supprimer ce profil ? Ses listes et son horaire seront perdus.",
    "Cancel": "Annuler",

    // profile editor
    "Edit profile": "Modifier le profil",
    "Save": "Enregistrer",
    "Name": "Nom",
    "Quiet while this profile is on": "Silencieux tant que ce profil est actif",
    "Every server": "Tous les serveurs",
    "Servers": "Serveurs",
    "Single channels": "Salons précis",
    "Every direct message and group": "Tous les messages privés et groupes",
    "Always get through": "Passent toujours",
    "People": "Personnes",
    "Words, separated by commas": "Mots, séparés par des virgules",
    "A message from one of these people, or with one of these words, is never silenced.": "Un message d'une de ces personnes, ou contenant un de ces mots, n'est jamais rendu silencieux.",
    "Schedule": "Horaire",
    "Turn on by itself at these times": "S'active tout seul à ces heures",
    "Mon": "Lun",
    "Tue": "Mar",
    "Wed": "Mer",
    "Thu": "Jeu",
    "Fri": "Ven",
    "Sat": "Sam",
    "Sun": "Dim",
    "From": "De",
    "to": "à",
    "ends the next day": "se termine le lendemain",
    "Remove": "Retirer",
    "Add a time range": "Ajouter une plage horaire",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Une plage qui dépasse minuit appartient au jour où elle commence. Si tu éteins le profil à la main, il reste éteint jusqu'au début de la plage suivante.",
    "Group": "Groupe",
    "Nothing found": "Rien trouvé",
    "Type to find the others": "Écris pour trouver les autres",
};

const units = { min: "$1 min", h: "$1 h", d: "$1 j" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Tu as été absent <D>. Mentions : $2 · Discussions avec du nouveau : $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord est resté fermé <D>. Mentions : $2 · Discussions avec du nouveau : $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus est resté actif <D>. Messages rendus silencieux : $2 · Discussions : $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Pendant que Discord était fermé. Mentions : $1 · Discussions avec du nouveau : $2"],
    [/^Focus on: (.+)$/, "Focus actif : $1"],
];

export default { strings, rules } satisfies PluginStrings;
