/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Brazilian Portuguese strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Um só lugar para cada imagem, vídeo, GIF, arquivo e link que passou pelas suas conversas: uma galeria de todas elas com filtros por pessoa, conversa, data e texto. Tudo fica neste PC",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Mensagens diretas",
    "Collect from direct messages and group chats": "Coletar das mensagens diretas e dos grupos",
    "Servers": "Servidores",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Coletar dos servidores. O tráfego ao vivo dos servidores é enorme: por padrão só são lidos os canais que você abre",
    "Only the channels I open": "Só os canais que eu abro",
    "Every channel, as messages arrive": "Todos os canais, conforme as mensagens chegam",
    "Never": "Nunca",
    "Age Restricted": "Canais com restrição de idade",
    "Collect from age-restricted (NSFW) channels too": "Coletar também dos canais com restrição de idade (NSFW)",
    "Max Items": "Número máximo de itens",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Número máximo de itens guardados: acima dele os mais antigos são descartados (0 = sem limite). 50000 itens ocupam algumas dezenas de megabytes",
    "Max Age Days": "Idade máxima em dias",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Descartar os itens de mensagens com mais do que estes dias (0 = manter seja qual for a idade)",
    "Renew Links": "Renovar links",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Renovar os links expirados do Discord do que está na tela na biblioteca (no máximo um pedido ao Discord a cada poucos segundos, nenhum com a biblioteca fechada)",
    "Toolbar Button": "Botão na barra",
    "Library button in the title bar, next to the inbox": "Botão da biblioteca na barra de título, ao lado da caixa de entrada",
    "Storage": "Armazenamento",
    "What the library holds": "O que a biblioteca contém",

    // settings panel
    "Counting…": "Contando…",
    "Open library": "Abrir a biblioteca",
    "Count again": "Contar de novo",
    "Collect everywhere again": "Voltar a coletar em todo lugar",
    "Forget everything": "Esquecer tudo",

    // confirmations
    "Forget everything?": "Esquecer tudo?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Todos os itens da biblioteca são removidos deste PC. As mensagens no Discord não são tocadas.",
    "Cancel": "Cancelar",
    "Forget this chat?": "Esquecer esta conversa?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Todos os itens coletados desta conversa são removidos deste PC. As mensagens no Discord não são tocadas.",
    "Forget this chat": "Esquecer esta conversa",

    // channel and user menus
    "Library of this chat": "Biblioteca desta conversa",
    "Library of this person": "Biblioteca desta pessoa",
    "Do not collect here": "Não coletar aqui",
    "Chat forgotten": "Conversa esquecida",

    // item menu
    "Open": "Abrir",
    "Jump to message": "Ir para a mensagem",
    "Copy link": "Copiar link",
    "Download": "Baixar",
    "Only this person": "Só esta pessoa",
    "Only this chat": "Só esta conversa",
    "Forget this item": "Esquecer este item",
    "Download failed: opening the link in the browser instead": "O download falhou: abrindo o link no navegador",

    // the window
    "Library": "Biblioteca",
    "Media": "Mídia",
    "Links": "Links",
    "Files": "Arquivos",
    "Anyone": "Qualquer pessoa",
    "Everywhere": "Em todo lugar",
    "From": "De",
    "To": "Até",
    "By size": "Por tamanho",
    "By date": "Por data",
    "Largest first": "Maiores primeiro",
    "Smallest first": "Menores primeiro",
    "Newest first": "Mais recentes primeiro",
    "Oldest first": "Mais antigos primeiro",
    "Loading…": "Carregando…",
    "Nothing matches these filters": "Nada corresponde a estes filtros",
    "Nothing here yet": "Ainda não há nada aqui",
    "Items appear as messages arrive and as you open chats.": "Os itens aparecem conforme as mensagens chegam e você abre conversas.",
    "Discord refused to renew expired links: paused for a few minutes": "O Discord recusou renovar os links expirados: em pausa por alguns minutos",
    "New items: refresh": "Novos itens: atualizar",
    "Type to narrow the list": "Digite para reduzir a lista",
    "Nothing found": "Nada encontrado",
    "Server": "Servidor",
    "Direct messages": "Mensagens diretas",
    "Unknown": "Desconhecido",
    "Video": "Vídeo",
    "Deleted": "Excluído",
    "Forwarded": "Encaminhado",
    "Preview": "Prévia",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 itens, cerca de $2 neste PC"],
    [/^Not collecting in (\d+) chats$/, "Sem coleta em $1 conversas"],
    [/^([\d.,'\s]+) items$/, "$1 itens"],
    [/^([\d.,'\s]+) found so far$/, "$1 encontrados até agora"],
    [/^([\d.,'\s]+) found$/, "$1 encontrados"],
];

export default { strings, rules } satisfies PluginStrings;
