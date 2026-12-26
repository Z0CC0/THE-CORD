/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Brazilian Portuguese strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Comprimir arquivos",
    "Compress Without Asking": "Comprimir sem perguntar",
    "Compress Limit": "Limite para comprimir",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Quando uma imagem ou um vídeo passa do limite de envio, oferece reduzi-lo para caber. Nada é enviado: o arquivo menor fica na caixa de mensagem",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Reduz na hora os arquivos acima do limite, sem perguntar antes (a janela continua mostrando o progresso e dá para cancelar)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Limite de envio em MB para o qual reduzir os arquivos. 0 = o que o Discord te dá aqui (Nitro e impulsos do servidor incluídos), ou 10 MB quando não dá para ler",

    // the window
    "Shrink to fit": "Reduzir para caber",
    "Shrink": "Reduzir",
    "Cancel": "Cancelar",
    "Close": "Fechar",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Não foi possível ler o limite do Discord, então 10 MB são usados. Você pode definir outro nas opções do plugin Chat.",
    "Reading the file…": "Lendo o arquivo…",
    "Waiting for its turn": "Esperando a vez",
    "In the message box": "Na caixa de mensagem",
    "Quality: high": "Qualidade: alta",
    "Quality: good": "Qualidade: boa",
    "Quality: fair": "Qualidade: razoável",
    "Quality: low": "Qualidade: baixa",
    "Stays a JPEG, as sharp as fits": "Continua JPEG, tão nítido quanto o limite permite",
    "Becomes a WebP, as sharp as fits": "Vira WebP, tão nítido quanto o limite permite",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "GIFs animados não podem ser reduzidos",
    "Animated images cannot be shrunk": "Imagens animadas não podem ser reduzidas",
    "This kind of file cannot be shrunk": "Este tipo de arquivo não pode ser reduzido",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "O som está em um formato que não dá para decodificar aqui: a cópia ficará muda",
    "The sound could not be encoded here: the copy is silent": "Não foi possível codificar o som aqui: a cópia está muda",
    "The chat this file was for is gone": "O chat para onde este arquivo ia não existe mais",
    "Something went wrong while shrinking this file": "Algo deu errado ao reduzir este arquivo",
    "This image cannot be encoded here": "Esta imagem não pode ser codificada aqui",
    "This image cannot be read here": "Esta imagem não pode ser lida aqui",
    "This image could not be brought under the limit": "Não foi possível deixar esta imagem abaixo do limite",
    "This file has no video that can be read here": "Este arquivo não tem um vídeo que possa ser lido aqui",
    "This video's format cannot be decoded here": "O formato deste vídeo não pode ser decodificado aqui",
    "This video cannot be read here": "Este vídeo não pode ser lido aqui",
    "No video encoder is available here": "Não há nenhum codificador de vídeo disponível aqui",
    "This video cannot be converted here": "Este vídeo não pode ser convertido aqui",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "GIFs animados não podem ser reduzidos para caber no limite de envio",
    "Only images and videos can be shrunk to fit the upload limit": "Só imagens e vídeos podem ser reduzidos para caber no limite de envio",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Acima do limite de envio daqui ($1). As cópias menores ficam na caixa de mensagem: nada é enviado."],
    [/^(.+) → about (.+)$/, "$1 → cerca de $2"],
    [/^(.+) → at most (.+)$/, "$1 → no máximo $2"],
    [/^Quality: (\d+)%$/, "Qualidade: $1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Longo demais para caber: $1 em $2 deixam $3 kbps, e uma cópia assistível precisa de $4 kbps. Caberiam cerca de $5 deste vídeo."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "A cópia saiu com $1, acima do limite, e uma menor não seria assistível"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "A primeira cópia saiu com $1: tentando mais uma vez, menor"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "Ainda $1 depois de duas tentativas, acima do limite de $2"],
    [/^Shrunk from (.+) to (.+)$/, "Reduzido de $1 para $2"],
];

export default { strings, rules } satisfies PluginStrings;
