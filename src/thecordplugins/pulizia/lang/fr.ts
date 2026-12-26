/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** French strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Masque la publicité de Discord pour qui n'a pas Nitro : les quêtes avant tout, puis les offres Nitro et de la Boutique et, si tu veux, les promotions de boosts et d'applis. Masquer seulement : rien n'est débloqué ni simulé",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Quêtes",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Quêtes : l'onglet Quêtes dans les messages privés, la barre de quête au-dessus de ton panneau utilisateur, les quêtes dans En ligne maintenant et dans la liste des membres, l'onglet Quêtes dans Découvrir, les quêtes intégrées dans le chat, les fenêtres, badges et avis de quêtes. Discord cesse de demander des quêtes à ses serveurs",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro : l'onglet Nitro dans les messages privés, le bouton cadeau dans la zone de message, les offres, essais et rappels Nitro dans la barre du haut, les fenêtres, badges et annonces Nitro, la ligne Nitro dans les paramètres",
    "Shop": "Boutique",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Boutique : l'onglet Boutique dans les messages privés, la carte d'offres de jeux au-dessus de ton panneau utilisateur, les fenêtres et badges de la boutique",
    "Locked Emojis": "Émojis verrouillés",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "Dans le sélecteur d'émojis, laisse de côté les catégories des autres serveurs dont les émojis ne s'utilisent qu'avec Nitro",
    "Server Boosts": "Boosts de serveur",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Boosts de serveur : la barre de progression des boosts en haut de la liste des salons, les fenêtres de boost, la ligne Boost de serveur dans les paramètres. Les paramètres du serveur ne sont pas touchés",
    "Apps And Activities": "Applis et activités",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "Applis et activités : le bouton des applis dans la zone de message et les fenêtres qui font la promotion des applis et activités. Les commandes slash fonctionnent toujours",
    "Other Notices": "Autres avis",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Autres avis : les barres qui te demandent de télécharger l'appli, de connecter Spotify ou YouTube ou de répondre à un sondage, et les invitations à lier des comptes de jeu"
};

export default { strings } satisfies PluginStrings;
