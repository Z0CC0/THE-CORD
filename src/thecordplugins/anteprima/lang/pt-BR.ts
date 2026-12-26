/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Brazilian Portuguese strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Última mensagem sob cada DM, e um aviso dentro do Discord com o texto das mensagens novas",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "Prévia nas DMs",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Mostrar a última mensagem sob cada DM e grupo na lista de Mensagens diretas, com há quanto tempo chegou",
    "Preview Hide Muted": "Sem prévia se silenciado",
    "No preview for muted DMs and groups": "Sem prévia para DMs e grupos silenciados",
    "Popups": "Avisos",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Aviso dentro do Discord com quem escreveu e o quê, quando chega uma mensagem num chat que você não está vendo. Clique para abrir o chat",
    "Popup Direct Messages": "Avisos de DMs",
    "Pop-ups for direct messages": "Avisos para mensagens diretas",
    "Popup Groups": "Avisos de grupos",
    "Pop-ups for group DMs": "Avisos para DMs em grupo",
    "Popup Server Messages": "Avisos de servidores",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Quais mensagens de servidores dão um aviso. Um servidor, categoria ou canal silenciado nunca dá; Não perturbe não os bloqueia",
    "None": "Nenhum",
    "Following the notification setting of each server and channel": "Conforme a configuração de notificações de cada servidor e canal",
    "Discord's setting, plus every message from a friend": "A configuração do Discord, mais cada mensagem de um amigo",
    "Popup Length": "Tamanho do aviso",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Texto mais longo mostrado num aviso, em caracteres (mensagens maiores são cortadas)",
    "Popup Only Focused": "Só com o Discord em primeiro plano",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Só quando o Discord é a janela ativa: senão o Windows mostra no lugar a notificação do Discord, então o mesmo chat dá um aviso uma vez sim e outra não",
    "Popup Hide In Streamer Mode": "Sem avisos no modo streamer",
    "No pop-ups in Streamer Mode": "Sem avisos no modo streamer",
    "Popup Ignore Users": "Usuários sem avisos",
    "User IDs that never get a pop-up, separated by commas": "IDs de usuário que nunca geram aviso, separados por vírgula",

    // DM list
    "You": "Você",
    "Official Discord Message": "Mensagem oficial do Discord",
    "voice message": "mensagem de voz",
    "link": "link",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "$1 membros"],
    [/^1 image$/, "1 imagem"],
    [/^(\d+) images$/, "$1 imagens"],
    [/^1 video$/, "1 vídeo"],
    [/^(\d+) videos$/, "$1 vídeos"],
    [/^1 file$/, "1 arquivo"],
    [/^(\d+) files$/, "$1 arquivos"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "$1 GIFs"],
    [/^sticker (.+)$/, "figurinha $1"],
];

export default { strings, rules } satisfies PluginStrings;
