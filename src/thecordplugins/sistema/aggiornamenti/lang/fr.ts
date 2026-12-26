/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** French strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Mises à jour de Discord seulement après confirmation",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Garde l'application de bureau de Discord et ses modules natifs à la version que vous avez jusqu'à ce que vous confirmiez une mise à jour, et vous prévient quand il y en a une en attente (Windows uniquement, à partir du prochain redémarrage). L'interface web, que Discord charge depuis ses serveurs à chaque démarrage, n'est pas retenue",
    "Hold Max Days": "Jours d'attente maximum",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Nombre de jours pendant lesquels une mise à jour peut rester en attente avant que le blocage ne prenne fin de lui-même. Une ancienne version n'a pas les correctifs de sécurité et s'éloigne de ce que les serveurs de Discord attendent, donc l'attente a toujours une fin",
    "Warn Web Build Change": "Prévenir quand la build web change",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Vous prévient au démarrage quand Discord a chargé une nouvelle build de son interface web, la partie qui ne peut pas être retenue et dont dépendent les accroches de l'interface (environ une fois par jour)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "Indisponible ici : le blocage a été écrit et vérifié uniquement pour Discord sur Windows x64.",
    "The hold is off: Discord updates by itself.": "Le blocage est désactivé : Discord se met à jour tout seul.",
    "Turned on. Restart Discord to start holding.": "Activé. Redémarrez Discord pour commencer à retenir les mises à jour.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Pas de blocage : le programme de mise à jour de Discord ne s'est pas chargé comme le blocage l'attend, donc Discord se met à jour tout seul.",
    "Update allowed: Discord installs it at its next start.": "Mise à jour autorisée : Discord l'installe à son prochain démarrage.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "Le blocage a pris fin de lui-même après le nombre maximum de jours : Discord se met à jour tout seul.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Pas de blocage : cette installation est au milieu d'une mise à jour, donc le programme de mise à jour de Discord est laissé tranquille.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "Aucune mise à jour en attente connue : le serveur de mises à jour de Discord n'a pas encore été interrogé.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Interface web : non retenue, chaque démarrage ou rechargement de Discord charge la plus récente.",
    "The newest web build is the one you are running.": "La build web la plus récente est celle que vous utilisez.",
    "A newer web build is out: the next start or reload of Discord loads it.": "Une build web plus récente est sortie : le prochain démarrage ou rechargement de Discord la charge.",
    "Reading the state of the hold": "Lecture de l'état du blocage",
    "Check now": "Vérifier maintenant",
    "Update now": "Mettre à jour maintenant",

    // the two choices
    "Update Discord now?": "Mettre à jour Discord maintenant ?",
    "Newer native modules will replace the ones you have.": "Des modules natifs plus récents remplaceront ceux que vous avez.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord redémarre et installe la mise à jour. Une mise à jour peut changer le code auquel ce mod s'accroche : les dispositions faites avec le constructeur d'interface peuvent casser jusqu'à ce qu'elles soient ajustées.",
    "The restart also loads the newest web interface, as every start of Discord does.": "Le redémarrage charge aussi l'interface web la plus récente, comme chaque démarrage de Discord.",
    "Later": "Plus tard",
    "The hold could not be lifted. Turn the option off to update.": "Le blocage n'a pas pu être levé. Désactivez l'option pour mettre à jour.",

    // notifications
    "Discord update waiting": "Mise à jour de Discord en attente",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Des modules natifs plus récents pour Discord sont retenus. Cliquez pour choisir : mettre à jour maintenant ou plus tard.",
    "New Discord web build": "Nouvelle build web de Discord",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 est retenu."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "En attente : Discord $1, vue pour la première fois le $2. Le blocage prend fin de lui-même le $3."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "En attente : Discord $1, vue pour la première fois le $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "En attente : modules natifs plus récents, vus pour la première fois le $1. Le blocage prend fin de lui-même le $2."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "En attente : modules natifs plus récents, vus pour la première fois le $1."],
    [/^No update waiting, checked on (.+)\.$/, "Aucune mise à jour en attente, vérifié le $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Le serveur de mises à jour de Discord n'a pas pu être interrogé : $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Interface web : build $1, chargée ici depuis le $2. Elle n'est pas retenue : chaque démarrage ou rechargement de Discord charge la plus récente."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 remplacera $2."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 est retenu, vous avez $2. Cliquez pour choisir : mettre à jour maintenant ou plus tard."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord a chargé la build web $1, c'était la $2. Si quelque chose dans l'interface semble décalé, c'est la cause probable."],
];

export default { strings, rules } satisfies PluginStrings;
