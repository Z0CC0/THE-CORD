/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Spanish strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Escudo antiestafas",
    "Scam Shield Files": "Escudo antiestafas: archivos",
    "Scam Shield Trusted": "Escudo antiestafas: dominios de confianza",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Avisa debajo de un mensaje cuando un enlace, un archivo o el texto parecen una estafa, y vuelve a pedir confirmación antes de abrirlo. Se comprueba solo en este PC: no se envía nada",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Escudo antiestafas: lee también los nombres de archivo (programas, dobles extensiones como photo.jpg.exe, nombres escritos para ocultar el tipo real)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Escudo antiestafas: dominios sobre los que guarda silencio, separados por comas ('Confiar en este dominio' bajo un aviso añade aquí)",
    "Careful": "Cuidado",
    "Looks like a scam": "Parece una estafa",
    "Likely a scam": "Probable estafa",
    "Trust this domain": "Confiar en este dominio",
    "This link hides an IP address behind a number": "Este enlace esconde una dirección IP detrás de un número",
    "This link goes to a bare IP address instead of a site name": "Este enlace lleva a una dirección IP en lugar del nombre de un sitio",
    "This domain mixes alphabets to look like another one": "Este dominio mezcla alfabetos para parecerse a otro",
    "This domain is made of bait words": "Este dominio está hecho de palabras cebo",
    "This link downloads a program": "Este enlace descarga un programa",
    "This file name is written to hide its real type": "El nombre de este archivo está escrito para ocultar su tipo real",
    "This file pretends to be a picture or a document, but it is a program": "Este archivo finge ser una imagen o un documento, pero es un programa",
    "This file type runs when opened and is rarely sent for a good reason": "Este tipo de archivo se ejecuta al abrirlo y rara vez se envía por un buen motivo",
    "This file is a program: open it only if you trust who sent it": "Este archivo es un programa: ábrelo solo si confías en quien lo envió",
    "This file is named like a scam tool": "Este archivo tiene nombre de herramienta de estafa",
    "Reads like the free Nitro scam": "Parece la estafa del Nitro gratis",
    "Reads like the \"I accidentally reported you\" scam": "Parece la estafa de \"te reporté por error\"",
    "Reads like the \"try my game\" scam": "Parece la estafa de \"prueba mi juego\"",
    "Reads like a gift card scam": "Parece una estafa de tarjetas regalo",
    "Reads like a crypto giveaway scam": "Parece una estafa de sorteo de criptomonedas",
    "Reads like the QR code login scam": "Parece la estafa del inicio de sesión con código QR",
    "Reads like a fake account warning": "Parece un aviso falso sobre la cuenta",
    "Reads like a skin giveaway scam": "Parece una estafa de regalo de skins",
    "Reads like adult spam": "Parece spam para adultos",
    "Reads like the \"is this you?\" bait": "Parece el cebo de \"¿eres tú?\"",
    "Pings everyone": "Menciona a todos",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Este dominio imita a $1 con letras que parecen iguales"],
    [/^This domain imitates (\S+)$/, "Este dominio imita a $1"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Esta dirección empieza como $1 pero pertenece a $2"],
    [/^The real address is the part after the @: (\S+)$/, "La dirección real es la parte después de la @: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "El texto del enlace muestra $1 pero abre $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Este dominio usa el nombre de $1 pero no es el auténtico"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Este enlace muestra $1 en su ruta pero pertenece a $2"],
    [/^Sends you to (\S+)$/, "Te lleva a $1"],
    [/^Trust (\S+)$/, "Confiar en $1"],
];

export default { strings, rules } satisfies PluginStrings;
