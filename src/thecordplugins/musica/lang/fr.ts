/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** French strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "Spotify continue de jouer pendant que tu parles, et un lecteur en bas à gauche pour passer, mettre en pause et avancer",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify ne s'arrête pas",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "Ne pas mettre Spotify en pause quand tu parles plus de 30 secondes dans un salon vocal",
    "Keep Spotify Activity On Idle": "Activité Spotify en inactivité",
    "Keep showing what you listen to in your status while you are idle": "Continuer d'afficher ce que tu écoutes dans ton statut quand tu es inactif",
    "Player": "Lecteur",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Lecteur Spotify au-dessus du panneau du compte en bas à gauche (Spotify doit être lié dans les Connexions de Discord)",
    "Hover Controls": "Commandes au survol",
    "Show the player buttons only when the mouse is over it": "Afficher les boutons du lecteur seulement quand la souris est dessus",
    "Match Background": "Fond comme le thème",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Fond le lecteur dans l'arrière-plan derrière lui et passe le texte et les icônes en noir ou blanc pour le meilleur contraste",
    "Media Keys Fallback": "Touches multimédia de secours",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Sans Spotify Premium, lecture, pause, suivant et précédent sont envoyés comme touches multimédia (volume, avance, aléatoire et répétition demandent Premium)",
    "Previous Button Restarts Track": "Précédent relance le titre",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "Précédent relance le titre en cours s'il joue depuis plus de 3 secondes",
    "Use Spotify Uris": "Ouvrir dans l'app Spotify",
    "Open links in the Spotify app instead of the browser": "Ouvrir les liens dans l'app Spotify plutôt que dans le navigateur",

    // player
    "Copy Song Name": "Copier le nom du titre",
    "Copy Song Link": "Copier le lien du titre",
    "Open Song in Spotify": "Ouvrir le titre dans Spotify",
    "Copy Artist Name": "Copier le nom de l'artiste",
    "Copy Artist Link": "Copier le lien de l'artiste",
    "Open Artist in Spotify": "Ouvrir l'artiste dans Spotify",
    "Copy Album Name": "Copier le nom de l'album",
    "Copy Album Link": "Copier le lien de l'album",
    "Open Album in Spotify": "Ouvrir l'album dans Spotify",
    "Open Album": "Ouvrir l'album",
    "View Album Cover": "Voir la pochette",
    "Volume": "Volume",
    "by": "par",
    "on": "sur",
    "Failed to render Spotify Modal :(": "Impossible d'afficher le lecteur Spotify :(",
    "Check the console for errors": "Regarde les erreurs dans la console",
};

export default { strings } satisfies PluginStrings;
