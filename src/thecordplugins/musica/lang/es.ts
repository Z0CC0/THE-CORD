/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Spanish strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "Spotify sigue sonando mientras hablas, y un reproductor abajo a la izquierda para saltar, pausar y avanzar",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify no se pausa",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "No pausar Spotify cuando hablas en un canal de voz más de 30 segundos",
    "Keep Spotify Activity On Idle": "Actividad de Spotify al estar ausente",
    "Keep showing what you listen to in your status while you are idle": "Seguir mostrando en tu estado lo que escuchas mientras estás ausente",
    "Player": "Reproductor",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Reproductor de Spotify sobre el panel de la cuenta, abajo a la izquierda (requiere Spotify vinculado en Conexiones de Discord)",
    "Hover Controls": "Controles al pasar",
    "Show the player buttons only when the mouse is over it": "Mostrar los botones del reproductor solo con el ratón encima",
    "Match Background": "Fondo igual al tema",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Hace que el reproductor se funda con el fondo que tiene detrás y cambia el texto y los iconos a negro o blanco para el mejor contraste",
    "Media Keys Fallback": "Teclas multimedia de respaldo",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Sin Spotify Premium, reproducir, pausar, siguiente y anterior se envían como teclas multimedia (volumen, avance, aleatorio y repetir requieren Premium)",
    "Previous Button Restarts Track": "Anterior reinicia la canción",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "Anterior reinicia la canción actual si lleva más de 3 segundos sonando",
    "Use Spotify Uris": "Abrir en la app de Spotify",
    "Open links in the Spotify app instead of the browser": "Abrir los enlaces en la app de Spotify en lugar del navegador",

    // player
    "Copy Song Name": "Copiar nombre de la canción",
    "Copy Song Link": "Copiar enlace de la canción",
    "Open Song in Spotify": "Abrir canción en Spotify",
    "Copy Artist Name": "Copiar nombre del artista",
    "Copy Artist Link": "Copiar enlace del artista",
    "Open Artist in Spotify": "Abrir artista en Spotify",
    "Copy Album Name": "Copiar nombre del álbum",
    "Copy Album Link": "Copiar enlace del álbum",
    "Open Album in Spotify": "Abrir álbum en Spotify",
    "Open Album": "Abrir álbum",
    "View Album Cover": "Ver portada",
    "Volume": "Volumen",
    "by": "de",
    "on": "en",
    "Failed to render Spotify Modal :(": "No se pudo mostrar el reproductor de Spotify :(",
    "Check the console for errors": "Revisa los errores en la consola",
};

export default { strings } satisfies PluginStrings;
