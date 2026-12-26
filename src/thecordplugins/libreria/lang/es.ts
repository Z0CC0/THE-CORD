/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Spanish strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Un solo lugar para cada imagen, vídeo, GIF, archivo y enlace que pasó por tus chats: una galería de todos ellos con filtros por persona, chat, fecha y texto. Todo se queda en este PC",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Mensajes directos",
    "Collect from direct messages and group chats": "Recoger de los mensajes directos y los grupos",
    "Servers": "Servidores",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Recoger de los servidores. El tráfico en vivo de los servidores es enorme: por defecto solo se leen los canales que abres",
    "Only the channels I open": "Solo los canales que abro",
    "Every channel, as messages arrive": "Todos los canales, según llegan los mensajes",
    "Never": "Nunca",
    "Age Restricted": "Canales con restricción de edad",
    "Collect from age-restricted (NSFW) channels too": "Recoger también de los canales con restricción de edad (NSFW)",
    "Max Items": "Número máximo de elementos",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Número máximo de elementos guardados: al superarlo se descartan los más antiguos (0 = sin límite). 50000 elementos ocupan unas decenas de megabytes",
    "Max Age Days": "Antigüedad máxima en días",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Descartar los elementos de mensajes con más de estos días (0 = conservarlos tengan la edad que tengan)",
    "Renew Links": "Renovar enlaces",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Renovar los enlaces de Discord caducados de lo que está en pantalla en la biblioteca (como mucho una petición a Discord cada pocos segundos, ninguna con la biblioteca cerrada)",
    "Toolbar Button": "Botón en la barra",
    "Library button in the title bar, next to the inbox": "Botón de la biblioteca en la barra de título, junto a la bandeja de entrada",
    "Storage": "Almacenamiento",
    "What the library holds": "Lo que contiene la biblioteca",

    // settings panel
    "Counting…": "Contando…",
    "Open library": "Abrir la biblioteca",
    "Count again": "Contar de nuevo",
    "Collect everywhere again": "Volver a recoger en todas partes",
    "Forget everything": "Olvidar todo",

    // confirmations
    "Forget everything?": "¿Olvidar todo?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Todos los elementos de la biblioteca se eliminan de este PC. Los mensajes de Discord no se tocan.",
    "Cancel": "Cancelar",
    "Forget this chat?": "¿Olvidar este chat?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Todos los elementos recogidos de este chat se eliminan de este PC. Los mensajes de Discord no se tocan.",
    "Forget this chat": "Olvidar este chat",

    // channel and user menus
    "Library of this chat": "Biblioteca de este chat",
    "Library of this person": "Biblioteca de esta persona",
    "Do not collect here": "No recoger aquí",
    "Chat forgotten": "Chat olvidado",

    // item menu
    "Open": "Abrir",
    "Jump to message": "Ir al mensaje",
    "Copy link": "Copiar enlace",
    "Download": "Descargar",
    "Only this person": "Solo esta persona",
    "Only this chat": "Solo este chat",
    "Forget this item": "Olvidar este elemento",
    "Download failed: opening the link in the browser instead": "La descarga falló: se abre el enlace en el navegador",

    // the window
    "Library": "Biblioteca",
    "Media": "Multimedia",
    "Links": "Enlaces",
    "Files": "Archivos",
    "Anyone": "Cualquiera",
    "Everywhere": "En todas partes",
    "From": "Desde",
    "To": "Hasta",
    "By size": "Por tamaño",
    "By date": "Por fecha",
    "Largest first": "Primero los más grandes",
    "Smallest first": "Primero los más pequeños",
    "Newest first": "Primero los más recientes",
    "Oldest first": "Primero los más antiguos",
    "Loading…": "Cargando…",
    "Nothing matches these filters": "Nada coincide con estos filtros",
    "Nothing here yet": "Aún no hay nada aquí",
    "Items appear as messages arrive and as you open chats.": "Los elementos aparecen a medida que llegan mensajes y abres chats.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord rechazó renovar los enlaces caducados: en pausa unos minutos",
    "New items: refresh": "Nuevos elementos: actualizar",
    "Type to narrow the list": "Escribe para acotar la lista",
    "Nothing found": "Nada encontrado",
    "Server": "Servidor",
    "Direct messages": "Mensajes directos",
    "Unknown": "Desconocido",
    "Video": "Vídeo",
    "Deleted": "Eliminado",
    "Forwarded": "Reenviado",
    "Preview": "Vista previa",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 elementos, unos $2 en este PC"],
    [/^Not collecting in (\d+) chats$/, "Sin recoger en $1 chats"],
    [/^([\d.,'\s]+) items$/, "$1 elementos"],
    [/^([\d.,'\s]+) found so far$/, "$1 encontrados hasta ahora"],
    [/^([\d.,'\s]+) found$/, "$1 encontrados"],
];

export default { strings, rules } satisfies PluginStrings;
