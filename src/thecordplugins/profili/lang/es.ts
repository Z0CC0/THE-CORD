/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Spanish strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Roles y perfiles expandidos, indicadores de plataforma, cuenta atrás del aislamiento, relaciones implícitas en la pestaña Amigos y buscador de nombres de usuario libres",
    "Profile Popout": "Ventana de perfil",
    "What opens when you click a name or an avatar": "Qué se abre al hacer clic en un nombre o un avatar",
    "Discord's popout": "La ventana emergente de Discord",
    "Popout with every role shown": "La ventana emergente con todos los roles a la vista",
    "The full profile instead of the popout": "El perfil completo en lugar de la ventana emergente",
    "Platform Indicators": "Indicadores de plataforma",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Mostrar desde qué plataforma está conectada la gente (escritorio, móvil, web, consola, RV)",
    "Indicators In Member List": "Indicadores en la lista de miembros",
    "Show platform indicators in the member list": "Mostrar los indicadores de plataforma en la lista de miembros",
    "Indicators In Profiles": "Indicadores en los perfiles",
    "Show platform indicators in user profiles, as badges": "Mostrar los indicadores de plataforma en los perfiles de usuario, como insignias",
    "Indicators In Messages": "Indicadores en los mensajes",
    "Show platform indicators next to the name in messages": "Mostrar los indicadores de plataforma junto al nombre en los mensajes",
    "Color Mobile Indicator": "Colorear indicador móvil",
    "Make the mobile indicator match the color of the user status": "Dar al indicador móvil el color del estado del usuario",
    "Timeout Duration": "Duración del aislamiento",
    "Show how much longer a timed out member's timeout will last": "Mostrar cuánto le queda de aislamiento a un miembro aislado",
    "Timeout Display": "Dónde mostrar el aislamiento",
    "Where to show the timeout duration": "Dónde mostrar la duración del aislamiento",
    "In the tooltip": "En la descripción emergente",
    "Next to the timeout icon": "Junto al icono de aislamiento",
    "Implicit Relationships": "Relaciones implícitas",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Mostrar una sección Implícitas en la pestaña Amigos: gente con la que hablas a menudo pero que no son tus amigos",
    "Sort By Affinity": "Ordenar por afinidad",
    "Sort implicit relationships by how much you interact with them": "Ordenar las relaciones implícitas según cuánto interactúas con ellas",
    "timeout remaining": "de aislamiento restantes",
    "Implicit": "Implícitas",
    "Desktop": "Escritorio",
    "Web": "Web",
    "Mobile": "Móvil",
    "Embedded (Console or Game)": "Integrado (consola o juego)",
    "VR": "RV",

    // free username finder
    "Find free usernames": "Buscar nombres de usuario libres",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "Filtra cuanto quieras, solo cuentan las comprobaciones: Discord permite unas 20 y luego una pausa de unos 35 minutos.",
    "Done": "Listo",
    "Try a name": "Prueba un nombre",
    "Check": "Comprobar",
    "2 to 32 characters: letters, numbers, _ and a single .": "De 2 a 32 caracteres: letras, números, _ y un solo .",
    "Copy": "Copiar",
    "Filters": "Filtros",
    "Italian and English": "Italiano e inglés",
    "Italian": "Italiano",
    "English": "Inglés",
    "Invented": "Inventados",
    "Other names": "Otros nombres",
    "Must contain these letters": "Debe contener estas letras",
    "Starts with": "Empieza por",
    "Ends with": "Termina en",
    "Only free names": "Solo nombres libres",
    "Stop": "Detener",
    "Check them all slowly": "Comprobarlos todos con calma",
    "Click a name to check it, click a free one to copy it.": "Haz clic en un nombre para comprobarlo, en uno libre para copiarlo.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Libre significa libre ahora mismo: al cogerlo, Discord aún puede rechazar un nombre reservado. El nombre se cambia en los ajustes de Discord.",
    "Can't reach Discord. Check your connection and try again.": "No se puede contactar con Discord. Revisa la conexión e inténtalo de nuevo.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord ha pedido un captcha, así que la búsqueda se ha detenido. Inténtalo más tarde.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord sigue rechazando por demasiadas solicitudes, así que la búsqueda se ha detenido. Inténtalo más tarde.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Implícitas — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Límite de Discord: las comprobaciones siguen en $1"],
    [/^"(.+)" is free$/, "\"$1\" está libre"],
    [/^"(.+)" is taken$/, "\"$1\" está ocupado"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" no está permitido: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 nombres, comprobados $2, libres $3"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Comprobando solo, quedan $1. Sigue mientras Discord esté abierto, aunque cierres esta ventana."],
    [/^First (\d+) shown$/, "Primeros $1 mostrados"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord respondió con un error (HTTP $1), así que la búsqueda se ha detenido."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "Ya son $1 nombres comprobados en esta sesión, así que la búsqueda se ha detenido. Puede continuar después de reiniciar Discord."],
];

export default { strings, rules } satisfies PluginStrings;
