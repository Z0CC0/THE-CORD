/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Spanish strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Actualizaciones de Discord solo tras confirmar",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Mantiene la app de escritorio de Discord y sus módulos nativos en la versión que tienes hasta que confirmes una actualización, y te avisa cuando hay una esperando (solo Windows, empieza en el próximo reinicio). La interfaz web, que Discord carga desde sus servidores en cada inicio, no se retiene",
    "Hold Max Days": "Días máximos de espera",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Días que una actualización puede quedar en espera antes de que la retención termine sola. Una versión antigua no tiene las correcciones de seguridad y se aleja de lo que esperan los servidores de Discord, así que la espera siempre tiene un final",
    "Warn Web Build Change": "Avisar cuando cambie la build web",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Te avisa al iniciar cuando Discord ha cargado una nueva build de su interfaz web, la parte que no se puede retener y de la que dependen los enganches de la interfaz (ocurre más o menos una vez al día)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "No disponible aquí: la retención se escribió y se comprobó solo para Discord en Windows x64.",
    "The hold is off: Discord updates by itself.": "La retención está apagada: Discord se actualiza solo.",
    "Turned on. Restart Discord to start holding.": "Activada. Reinicia Discord para empezar a retener.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Sin retención: el actualizador de Discord no se cargó como la retención espera, así que Discord se actualiza solo.",
    "Update allowed: Discord installs it at its next start.": "Actualización permitida: Discord la instala en su próximo inicio.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "La retención terminó sola tras el número máximo de días: Discord se actualiza solo.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Sin retención: esta instalación está a mitad de una actualización, así que se deja trabajar al actualizador de Discord.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "No se conoce ninguna actualización en espera: todavía no se ha consultado el servidor de actualizaciones de Discord.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Interfaz web: no se retiene, cada inicio o recarga de Discord carga la más reciente.",
    "The newest web build is the one you are running.": "La build web más reciente es la que estás usando.",
    "A newer web build is out: the next start or reload of Discord loads it.": "Hay una build web más reciente: el próximo inicio o recarga de Discord la carga.",
    "Reading the state of the hold": "Leyendo el estado de la retención",
    "Check now": "Comprobar ahora",
    "Update now": "Actualizar ahora",

    // the two choices
    "Update Discord now?": "¿Actualizar Discord ahora?",
    "Newer native modules will replace the ones you have.": "Módulos nativos más recientes sustituirán a los que tienes.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord se reinicia e instala la actualización. Una actualización puede cambiar el código al que se engancha este mod: los diseños hechos con el constructor de interfaz pueden romperse hasta que se ajusten.",
    "The restart also loads the newest web interface, as every start of Discord does.": "El reinicio también carga la interfaz web más reciente, como cada inicio de Discord.",
    "Later": "Más tarde",
    "The hold could not be lifted. Turn the option off to update.": "No se pudo quitar la retención. Apaga la opción para actualizar.",

    // notifications
    "Discord update waiting": "Actualización de Discord en espera",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Hay módulos nativos más recientes de Discord retenidos. Haz clic para elegir: actualizar ahora o más tarde.",
    "New Discord web build": "Nueva build web de Discord",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Reteniendo Discord $1."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "En espera: Discord $1, vista por primera vez el $2. La retención termina sola el $3."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "En espera: Discord $1, vista por primera vez el $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "En espera: módulos nativos más recientes, vistos por primera vez el $1. La retención termina sola el $2."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "En espera: módulos nativos más recientes, vistos por primera vez el $1."],
    [/^No update waiting, checked on (.+)\.$/, "Ninguna actualización en espera, comprobado el $1."],
    [/^Discord's update server could not be asked: (.+)$/, "No se pudo consultar el servidor de actualizaciones de Discord: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Interfaz web: build $1, cargada aquí desde el $2. No se retiene: cada inicio o recarga de Discord carga la más reciente."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 sustituirá a $2."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 está retenido, tienes $2. Haz clic para elegir: actualizar ahora o más tarde."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord cargó la build web $1, antes era la $2. Si algo de la interfaz se ve raro, esta es la causa probable."],
];

export default { strings, rules } satisfies PluginStrings;
