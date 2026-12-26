/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Spanish strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Perfiles de notificación que mantienen en silencio los chats elegidos mientras están activos, y un resumen de lo que te perdiste al volver",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Perfiles Focus: mientras un perfil está activo, los chats que incluye no dan notificaciones, sonidos ni avisos. Las marcas de no leído y los contadores de menciones se mantienen, las llamadas siguen sonando",
    "Focus Keybind": "Atajo de Focus",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Atajo que apaga Focus, o lo vuelve a encender con el último perfil usado, por ejemplo Alt+F o Ctrl+Shift+M. Vacío para ninguno",
    "Recap": "Resumen",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Resumen: cuando vuelves, un pequeño aviso ofrece un panel con lo que te perdiste (menciones y respuestas, mensajes directos sin leer, las personas que siempre pasan, las conversaciones más animadas, lo que Focus silenció)",
    "Recap Threshold": "Umbral del resumen",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Minutos de ausencia (Discord sin estar en primer plano, o el PC inactivo) antes de ofrecer un resumen",
    "At least 1 minute": "Al menos 1 minuto",
    "Recap On Start": "Resumen al iniciar",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Ofrecer también un resumen al iniciar Discord. Del tiempo en que Discord estuvo cerrado solo hay recuentos, no mensajes",
    "Recap Keybind": "Atajo del resumen",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Atajo que abre el resumen, por ejemplo Alt+R. Vacío para ninguno",
    "Open the recap of what you missed": "Abrir el resumen de lo que te perdiste",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus está apagado",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus activo: Trabajo",
    "Focus on: Game": "Focus activo: Juego",
    "Focus on: Night": "Focus activo: Noche",
    "Off": "Apagado",
    "Open recap": "Abrir resumen",
    "Edit profiles": "Editar perfiles",
    "silenced": "silenciados",
    "Work": "Trabajo",
    "Game": "Juego",
    "Night": "Noche",

    // recap panel
    "Since": "Desde",
    "Close": "Cerrar",
    "Nothing new.": "Nada nuevo.",
    "Mentions and replies": "Menciones y respuestas",
    "Other mentions Discord counts, without the message": "Otras menciones que cuenta Discord, sin el mensaje",
    "mentions": "menciones",
    "Direct messages and groups": "Mensajes directos y grupos",
    "People who always get through": "Personas que siempre pasan",
    "Liveliest conversations": "Conversaciones más animadas",
    "messages": "mensajes",
    "message": "mensaje",
    "reactions": "reacciones",
    "Unread": "Sin leer",
    "Unread channels, counted by Discord": "Canales sin leer, contados por Discord",
    "unread": "sin leer",
    "Silenced by Focus": "Silenciados por Focus",
    "still on": "sigue activo",
    "For the time Discord was closed there are only counts, not messages.": "Del tiempo en que Discord estuvo cerrado solo hay recuentos, no mensajes.",
    "No text (attachment or embed)": "Sin texto (adjunto o inserción)",

    // profiles in the settings
    "Focus profiles": "Perfiles Focus",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "Hay un perfil activo a la vez, o ninguno. Cámbialo desde el botón redondo en lo alto de la lista de servidores, con el atajo, o deja que lo haga el horario.",
    "On": "Activo",
    "Scheduled": "Con horario",
    "Turn on": "Activar",
    "Turn off": "Apagar",
    "Edit": "Editar",
    "Delete": "Eliminar",
    "New profile": "Nuevo perfil",
    "Delete profile": "Eliminar perfil",
    "Delete this profile? Its lists and its schedule are lost.": "¿Eliminar este perfil? Se pierden sus listas y su horario.",
    "Cancel": "Cancelar",

    // profile editor
    "Edit profile": "Editar perfil",
    "Save": "Guardar",
    "Name": "Nombre",
    "Quiet while this profile is on": "En silencio mientras el perfil está activo",
    "Every server": "Todos los servidores",
    "Servers": "Servidores",
    "Single channels": "Canales sueltos",
    "Every direct message and group": "Todos los mensajes directos y grupos",
    "Always get through": "Siempre pasan",
    "People": "Personas",
    "Words, separated by commas": "Palabras, separadas por comas",
    "A message from one of these people, or with one of these words, is never silenced.": "Un mensaje de una de estas personas, o con una de estas palabras, nunca se silencia.",
    "Schedule": "Horario",
    "Turn on by itself at these times": "Se activa solo en estas horas",
    "Mon": "Lun",
    "Tue": "Mar",
    "Wed": "Mié",
    "Thu": "Jue",
    "Fri": "Vie",
    "Sat": "Sáb",
    "Sun": "Dom",
    "From": "De",
    "to": "a",
    "ends the next day": "termina al día siguiente",
    "Remove": "Quitar",
    "Add a time range": "Añadir una franja horaria",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Una franja que pasa de medianoche pertenece al día en que empieza. Si apagas el perfil a mano, sigue apagado hasta que empiece la franja siguiente.",
    "Group": "Grupo",
    "Nothing found": "Nada encontrado",
    "Type to find the others": "Escribe para encontrar los demás",
};

const units = { min: "$1 min", h: "$1 h", d: "$1 d" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Estuviste fuera <D>. Menciones: $2 · Chats con novedades: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord estuvo cerrado <D>. Menciones: $2 · Chats con novedades: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus estuvo activo <D>. Mensajes silenciados: $2 · Chats: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Mientras Discord estaba cerrado. Menciones: $1 · Chats con novedades: $2"],
    [/^Focus on: (.+)$/, "Focus activo: $1"],
];

export default { strings, rules } satisfies PluginStrings;
