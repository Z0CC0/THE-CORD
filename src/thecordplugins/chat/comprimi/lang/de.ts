/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** German strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Dateien verkleinern",
    "Compress Without Asking": "Ohne Nachfrage verkleinern",
    "Compress Limit": "Limit fürs Verkleinern",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Wenn ein Bild oder ein Video über dem Upload-Limit liegt, anbieten, es passend zu verkleinern. Es wird nichts gesendet: die kleinere Datei landet im Nachrichtenfeld",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Dateien über dem Limit sofort verkleinern, ohne vorher zu fragen (das Fenster zeigt trotzdem den Fortschritt und lässt sich abbrechen)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Upload-Limit in MB, auf das Dateien verkleinert werden. 0 = das Limit, das Discord dir hier gibt (Nitro und Server-Boosts eingerechnet), oder 10 MB, wenn es sich nicht auslesen lässt",

    // the window
    "Shrink to fit": "Passend verkleinern",
    "Shrink": "Verkleinern",
    "Cancel": "Abbrechen",
    "Close": "Schließen",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Discords Limit ließ sich nicht auslesen, daher werden 10 MB angenommen. In den Optionen des Chat-Plugins kannst du ein anderes festlegen.",
    "Reading the file…": "Datei wird gelesen…",
    "Waiting for its turn": "Wartet, bis sie an der Reihe ist",
    "In the message box": "Im Nachrichtenfeld",
    "Quality: high": "Qualität: hoch",
    "Quality: good": "Qualität: gut",
    "Quality: fair": "Qualität: ordentlich",
    "Quality: low": "Qualität: niedrig",
    "Stays a JPEG, as sharp as fits": "Bleibt ein JPEG, so scharf wie das Limit erlaubt",
    "Becomes a WebP, as sharp as fits": "Wird ein WebP, so scharf wie das Limit erlaubt",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "Animierte GIFs lassen sich nicht verkleinern",
    "Animated images cannot be shrunk": "Animierte Bilder lassen sich nicht verkleinern",
    "This kind of file cannot be shrunk": "Diese Art von Datei lässt sich nicht verkleinern",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "Der Ton liegt in einem Format vor, das sich hier nicht dekodieren lässt: die Kopie wird stumm sein",
    "The sound could not be encoded here: the copy is silent": "Der Ton ließ sich hier nicht kodieren: die Kopie ist stumm",
    "The chat this file was for is gone": "Den Chat, für den diese Datei gedacht war, gibt es nicht mehr",
    "Something went wrong while shrinking this file": "Beim Verkleinern dieser Datei ist etwas schiefgegangen",
    "This image cannot be encoded here": "Dieses Bild lässt sich hier nicht kodieren",
    "This image cannot be read here": "Dieses Bild lässt sich hier nicht lesen",
    "This image could not be brought under the limit": "Dieses Bild ließ sich nicht unter das Limit bringen",
    "This file has no video that can be read here": "Diese Datei enthält kein Video, das sich hier lesen lässt",
    "This video's format cannot be decoded here": "Das Format dieses Videos lässt sich hier nicht dekodieren",
    "This video cannot be read here": "Dieses Video lässt sich hier nicht lesen",
    "No video encoder is available here": "Hier steht kein Video-Encoder zur Verfügung",
    "This video cannot be converted here": "Dieses Video lässt sich hier nicht umwandeln",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "Animierte GIFs lassen sich nicht passend zum Upload-Limit verkleinern",
    "Only images and videos can be shrunk to fit the upload limit": "Nur Bilder und Videos lassen sich passend zum Upload-Limit verkleinern",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Über dem Upload-Limit hier ($1). Die kleineren Kopien landen im Nachrichtenfeld: es wird nichts gesendet."],
    [/^(.+) → about (.+)$/, "$1 → etwa $2"],
    [/^(.+) → at most (.+)$/, "$1 → höchstens $2"],
    [/^Quality: (\d+)%$/, "Qualität: $1 %"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Zu lang, um zu passen: $1 in $2 lassen $3 kbps übrig, und eine ansehbare Kopie braucht $4 kbps. Etwa $5 dieses Videos würden passen."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "Die Kopie wurde $1 groß, über dem Limit, und eine kleinere wäre nicht mehr ansehbar"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "Die erste Kopie wurde $1 groß: noch ein Versuch, kleiner"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "Nach zwei Versuchen immer noch $1, über dem Limit von $2"],
    [/^Shrunk from (.+) to (.+)$/, "Von $1 auf $2 verkleinert"],
];

export default { strings, rules } satisfies PluginStrings;
