/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Spanish strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Comprimir archivos",
    "Compress Without Asking": "Comprimir sin preguntar",
    "Compress Limit": "Límite para comprimir",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Cuando una imagen o un vídeo supera el límite de subida, ofrece reducirlo para que quepa. No se envía nada: el archivo reducido queda en el cuadro del mensaje",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Reduce enseguida los archivos que superan el límite, sin preguntar antes (la ventana sigue mostrando el progreso y se puede cancelar)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Límite de subida en MB al que reducir los archivos. 0 = el que Discord te da aquí (Nitro y mejoras del servidor incluidos), o 10 MB cuando no se puede leer",

    // the window
    "Shrink to fit": "Reducir para que quepa",
    "Shrink": "Reducir",
    "Cancel": "Cancelar",
    "Close": "Cerrar",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "No se pudo leer el límite de Discord, así que se usan 10 MB. Puedes poner otro en las opciones del plugin Chat.",
    "Reading the file…": "Leyendo el archivo…",
    "Waiting for its turn": "Esperando su turno",
    "In the message box": "En el cuadro del mensaje",
    "Quality: high": "Calidad: alta",
    "Quality: good": "Calidad: buena",
    "Quality: fair": "Calidad: aceptable",
    "Quality: low": "Calidad: baja",
    "Stays a JPEG, as sharp as fits": "Sigue siendo un JPEG, tan nítido como permite el límite",
    "Becomes a WebP, as sharp as fits": "Pasa a ser un WebP, tan nítido como permite el límite",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "Los GIF animados no se pueden reducir",
    "Animated images cannot be shrunk": "Las imágenes animadas no se pueden reducir",
    "This kind of file cannot be shrunk": "Este tipo de archivo no se puede reducir",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "El sonido está en un formato que aquí no se puede decodificar: la copia quedará muda",
    "The sound could not be encoded here: the copy is silent": "Aquí no se pudo codificar el sonido: la copia es muda",
    "The chat this file was for is gone": "El chat al que iba este archivo ya no existe",
    "Something went wrong while shrinking this file": "Algo salió mal al reducir este archivo",
    "This image cannot be encoded here": "Esta imagen no se puede codificar aquí",
    "This image cannot be read here": "Esta imagen no se puede leer aquí",
    "This image could not be brought under the limit": "No se pudo dejar esta imagen por debajo del límite",
    "This file has no video that can be read here": "Este archivo no tiene un vídeo que se pueda leer aquí",
    "This video's format cannot be decoded here": "El formato de este vídeo no se puede decodificar aquí",
    "This video cannot be read here": "Este vídeo no se puede leer aquí",
    "No video encoder is available here": "Aquí no hay ningún codificador de vídeo disponible",
    "This video cannot be converted here": "Este vídeo no se puede convertir aquí",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "Los GIF animados no se pueden reducir para que quepan en el límite de subida",
    "Only images and videos can be shrunk to fit the upload limit": "Solo las imágenes y los vídeos se pueden reducir para que quepan en el límite de subida",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Por encima del límite de subida de aquí ($1). Las copias reducidas quedan en el cuadro del mensaje: no se envía nada."],
    [/^(.+) → about (.+)$/, "$1 → unos $2"],
    [/^(.+) → at most (.+)$/, "$1 → como mucho $2"],
    [/^Quality: (\d+)%$/, "Calidad: $1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Demasiado largo para caber: $1 en $2 dejan $3 kbps, y una copia que se pueda ver necesita $4 kbps. De este vídeo cabrían unos $5."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "La copia salió de $1, por encima del límite, y una más pequeña no se podría ver"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "La primera copia salió de $1: se intenta una vez más, más pequeña"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "Sigue en $1 tras dos intentos, por encima del límite de $2"],
    [/^Shrunk from (.+) to (.+)$/, "Reducido de $1 a $2"],
];

export default { strings, rules } satisfies PluginStrings;
