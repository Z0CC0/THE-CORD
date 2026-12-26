/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Brazilian Portuguese strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Escudo antigolpe",
    "Scam Shield Files": "Escudo antigolpe: arquivos",
    "Scam Shield Trusted": "Escudo antigolpe: domínios confiáveis",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Avisa embaixo de uma mensagem quando um link, um arquivo ou o texto parecem golpe, e pede confirmação de novo antes de abrir. Verificado só neste PC: nada é enviado",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Escudo antigolpe: lê também os nomes dos arquivos (programas, extensões duplas como photo.jpg.exe, nomes escritos para esconder o tipo real)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Escudo antigolpe: domínios sobre os quais ele fica em silêncio, separados por vírgula ('Confiar neste domínio' embaixo de um aviso adiciona aqui)",
    "Careful": "Cuidado",
    "Looks like a scam": "Parece golpe",
    "Likely a scam": "Provável golpe",
    "Trust this domain": "Confiar neste domínio",
    "This link hides an IP address behind a number": "Este link esconde um endereço IP atrás de um número",
    "This link goes to a bare IP address instead of a site name": "Este link leva a um endereço IP puro em vez do nome de um site",
    "This domain mixes alphabets to look like another one": "Este domínio mistura alfabetos para parecer outro",
    "This domain is made of bait words": "Este domínio é feito de palavras-isca",
    "This link downloads a program": "Este link baixa um programa",
    "This file name is written to hide its real type": "O nome deste arquivo foi escrito para esconder o tipo real",
    "This file pretends to be a picture or a document, but it is a program": "Este arquivo finge ser uma imagem ou um documento, mas é um programa",
    "This file type runs when opened and is rarely sent for a good reason": "Este tipo de arquivo roda ao ser aberto e raramente é enviado por um bom motivo",
    "This file is a program: open it only if you trust who sent it": "Este arquivo é um programa: abra só se confiar em quem enviou",
    "This file is named like a scam tool": "Este arquivo tem nome de ferramenta de golpe",
    "Reads like the free Nitro scam": "Parece o golpe do Nitro grátis",
    "Reads like the \"I accidentally reported you\" scam": "Parece o golpe do \"te denunciei sem querer\"",
    "Reads like the \"try my game\" scam": "Parece o golpe do \"testa meu jogo\"",
    "Reads like a gift card scam": "Parece um golpe de cartão-presente",
    "Reads like a crypto giveaway scam": "Parece um golpe de sorteio de criptomoedas",
    "Reads like the QR code login scam": "Parece o golpe do login por código QR",
    "Reads like a fake account warning": "Parece um aviso falso sobre a conta",
    "Reads like a skin giveaway scam": "Parece um golpe de doação de skins",
    "Reads like adult spam": "Parece spam adulto",
    "Reads like the \"is this you?\" bait": "Parece a isca do \"é você?\"",
    "Pings everyone": "Menciona todos",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Este domínio imita $1 com letras parecidas"],
    [/^This domain imitates (\S+)$/, "Este domínio imita $1"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Este endereço começa como $1 mas pertence a $2"],
    [/^The real address is the part after the @: (\S+)$/, "O endereço real é a parte depois do @: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "O texto do link mostra $1 mas abre $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Este domínio usa o nome de $1 mas não é o verdadeiro"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Este link mostra $1 no caminho mas pertence a $2"],
    [/^Sends you to (\S+)$/, "Manda você para $1"],
    [/^Trust (\S+)$/, "Confiar em $1"],
];

export default { strings, rules } satisfies PluginStrings;
