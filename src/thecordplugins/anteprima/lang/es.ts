/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Spanish strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Último mensaje debajo de cada MD, y un aviso dentro de Discord con el texto de los mensajes nuevos",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "Vista previa en MD",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Mostrar el último mensaje debajo de cada MD y grupo en la lista de Mensajes directos, con hace cuánto llegó",
    "Preview Hide Muted": "Sin vista previa si está silenciado",
    "No preview for muted DMs and groups": "Sin vista previa para MD y grupos silenciados",
    "Popups": "Avisos",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Aviso dentro de Discord con quién escribió y qué, cuando llega un mensaje a un chat que no estás mirando. Haz clic para abrir el chat",
    "Popup Direct Messages": "Avisos de MD",
    "Pop-ups for direct messages": "Avisos para mensajes directos",
    "Popup Groups": "Avisos de grupos",
    "Pop-ups for group DMs": "Avisos para MD de grupo",
    "Popup Server Messages": "Avisos de servidores",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Qué mensajes de servidores dan un aviso. Un servidor, categoría o canal silenciado nunca lo da; No molestar no los detiene",
    "None": "Ninguno",
    "Following the notification setting of each server and channel": "Según la configuración de notificaciones de cada servidor y canal",
    "Discord's setting, plus every message from a friend": "La configuración de Discord, más cada mensaje de un amigo",
    "Popup Length": "Longitud del aviso",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Texto más largo mostrado en un aviso, en caracteres (los mensajes más largos se cortan)",
    "Popup Only Focused": "Solo con Discord en primer plano",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Solo cuando Discord es la ventana activa: si no, Windows muestra en su lugar la notificación de Discord, así que el mismo chat da un aviso una vez sí y otra no",
    "Popup Hide In Streamer Mode": "Sin avisos en modo streamer",
    "No pop-ups in Streamer Mode": "Sin avisos en el modo streamer",
    "Popup Ignore Users": "Usuarios sin avisos",
    "User IDs that never get a pop-up, separated by commas": "IDs de usuario que nunca generan aviso, separados por comas",

    // DM list
    "You": "Tú",
    "Official Discord Message": "Mensaje oficial de Discord",
    "voice message": "mensaje de voz",
    "link": "enlace",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "$1 miembros"],
    [/^1 image$/, "1 imagen"],
    [/^(\d+) images$/, "$1 imágenes"],
    [/^1 video$/, "1 vídeo"],
    [/^(\d+) videos$/, "$1 vídeos"],
    [/^1 file$/, "1 archivo"],
    [/^(\d+) files$/, "$1 archivos"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "$1 GIFs"],
    [/^sticker (.+)$/, "sticker $1"],
];

export default { strings, rules } satisfies PluginStrings;
