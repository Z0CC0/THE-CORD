/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** German strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Discord-Updates erst nach Bestätigung",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Hält die Desktop-App von Discord und ihre nativen Module auf der Version, die du hast, bis du ein Update bestätigst, und meldet dir, wenn eines wartet (nur Windows, ab dem nächsten Neustart). Die Weboberfläche, die Discord bei jedem Start von seinen Servern lädt, wird nicht zurückgehalten",
    "Hold Max Days": "Maximale Wartetage",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Tage, die ein Update warten darf, bevor die Sperre von selbst endet. Einer alten Version fehlen Sicherheitskorrekturen und sie entfernt sich von dem, was die Server von Discord erwarten, deshalb hat das Warten immer ein Ende",
    "Warn Web Build Change": "Bei neuem Web-Build warnen",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Meldet dir beim Start, wenn Discord einen neuen Build seiner Weboberfläche geladen hat, den Teil, der sich nicht zurückhalten lässt und von dem die Einhängepunkte der Oberfläche abhängen (etwa einmal am Tag)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "Hier nicht verfügbar: Die Sperre wurde nur für Discord unter Windows x64 geschrieben und geprüft.",
    "The hold is off: Discord updates by itself.": "Die Sperre ist aus: Discord aktualisiert sich selbst.",
    "Turned on. Restart Discord to start holding.": "Eingeschaltet. Starte Discord neu, damit Updates zurückgehalten werden.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Keine Sperre: Der Updater von Discord wurde nicht so geladen, wie die Sperre es erwartet, also aktualisiert sich Discord selbst.",
    "Update allowed: Discord installs it at its next start.": "Update erlaubt: Discord installiert es beim nächsten Start.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "Die Sperre ist nach der maximalen Anzahl von Tagen von selbst geendet: Discord aktualisiert sich selbst.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Keine Sperre: Diese Installation steckt mitten in einem Update, also bleibt der Updater von Discord unangetastet.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "Kein wartendes Update bekannt: Der Update-Server von Discord wurde noch nicht gefragt.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Weboberfläche: nicht zurückgehalten, jeder Start oder jedes Neuladen von Discord lädt die neueste.",
    "The newest web build is the one you are running.": "Der neueste Web-Build ist der, den du gerade nutzt.",
    "A newer web build is out: the next start or reload of Discord loads it.": "Ein neuerer Web-Build ist da: Der nächste Start oder das nächste Neuladen von Discord lädt ihn.",
    "Reading the state of the hold": "Zustand der Sperre wird gelesen",
    "Check now": "Jetzt prüfen",
    "Update now": "Jetzt aktualisieren",

    // the two choices
    "Update Discord now?": "Discord jetzt aktualisieren?",
    "Newer native modules will replace the ones you have.": "Neuere native Module ersetzen die, die du hast.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord startet neu und installiert das Update. Ein Update kann den Code ändern, in den sich diese Mod einhängt: Layouts aus dem Oberflächen-Baukasten können kaputtgehen, bis sie angepasst sind.",
    "The restart also loads the newest web interface, as every start of Discord does.": "Der Neustart lädt auch die neueste Weboberfläche, wie jeder Start von Discord.",
    "Later": "Später",
    "The hold could not be lifted. Turn the option off to update.": "Die Sperre konnte nicht aufgehoben werden. Schalte die Option aus, um zu aktualisieren.",

    // notifications
    "Discord update waiting": "Discord-Update wartet",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Neuere native Module für Discord werden zurückgehalten. Klicke, um zu wählen: jetzt aktualisieren oder später.",
    "New Discord web build": "Neuer Web-Build von Discord",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 wird gehalten."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Wartet: Discord $1, zuerst gesehen am $2. Die Sperre endet von selbst am $3."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "Wartet: Discord $1, zuerst gesehen am $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Wartet: neuere native Module, zuerst gesehen am $1. Die Sperre endet von selbst am $2."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "Wartet: neuere native Module, zuerst gesehen am $1."],
    [/^No update waiting, checked on (.+)\.$/, "Kein Update wartet, geprüft am $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Der Update-Server von Discord konnte nicht gefragt werden: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Weboberfläche: Build $1, hier geladen seit $2. Sie wird nicht zurückgehalten: Jeder Start oder jedes Neuladen von Discord lädt die neueste."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 ersetzt $2."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 wird zurückgehalten, du hast $2. Klicke, um zu wählen: jetzt aktualisieren oder später."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord hat den Web-Build $1 geladen, vorher war es $2. Wenn an der Oberfläche etwas seltsam aussieht, ist das die wahrscheinliche Ursache."],
];

export default { strings, rules } satisfies PluginStrings;
