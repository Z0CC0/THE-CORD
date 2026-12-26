/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Spanish strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Oculta la publicidad de Discord para quien no tiene Nitro: sobre todo las misiones, luego las ofertas de Nitro y de la Tienda y, si quieres, las promociones de mejoras y de apps. Solo oculta: no se desbloquea ni se finge nada",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Misiones",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Misiones: la pestaña Misiones en los mensajes directos, la barra de misiones sobre tu panel de usuario, las misiones en Activo ahora y en la lista de miembros, la pestaña Misiones en Explorar, las misiones incrustadas en el chat, las ventanas, insignias y avisos de misiones. Discord deja de pedir misiones a sus servidores",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: la pestaña Nitro en los mensajes directos, el botón de regalo en la caja de mensajes, ofertas, pruebas y recordatorios de Nitro en la barra superior, ventanas, insignias y anuncios de Nitro, la fila Nitro en los ajustes",
    "Shop": "Tienda",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Tienda: la pestaña Tienda en los mensajes directos, la tarjeta de ofertas de juegos sobre tu panel de usuario, las ventanas e insignias de la tienda",
    "Locked Emojis": "Emojis bloqueados",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "En el selector de emojis, omite las categorías de otros servidores cuyos emojis solo se pueden usar con Nitro",
    "Server Boosts": "Mejoras de servidor",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Mejoras de servidor: la barra de progreso de mejoras en la parte superior de la lista de canales, las ventanas de mejoras, la fila Mejora de servidor en los ajustes. Los ajustes del servidor no se tocan",
    "Apps And Activities": "Apps y actividades",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "Apps y actividades: el botón de apps en la caja de mensajes y las ventanas que anuncian apps y actividades. Los comandos de barra siguen funcionando",
    "Other Notices": "Otros avisos",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Otros avisos: las barras que te piden descargar la app, conectar Spotify o YouTube o responder una encuesta, y las invitaciones a vincular cuentas de juegos"
};

export default { strings } satisfies PluginStrings;
