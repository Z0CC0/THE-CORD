/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Brazilian Portuguese strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Perfis de notificação que mantêm em silêncio as conversas escolhidas enquanto estão ativos, e um resumo do que você perdeu ao voltar",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Perfis Focus: enquanto um perfil está ativo, as conversas que ele lista não dão notificação, som nem pop-up. As marcas de não lido e os contadores de menções continuam, as chamadas ainda tocam",
    "Focus Keybind": "Atalho do Focus",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Atalho que desliga o Focus, ou o liga de novo com o último perfil usado, por exemplo Alt+F ou Ctrl+Shift+M. Vazio para nenhum",
    "Recap": "Resumo",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Resumo: quando você volta, um pequeno aviso oferece um painel com o que você perdeu (menções e respostas, mensagens diretas não lidas, as pessoas que sempre passam, as conversas mais animadas, o que o Focus silenciou)",
    "Recap Threshold": "Limite do resumo",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Minutos de ausência (Discord fora do primeiro plano, ou PC ocioso) antes de um resumo ser oferecido",
    "At least 1 minute": "Pelo menos 1 minuto",
    "Recap On Start": "Resumo ao iniciar",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Oferecer um resumo também quando o Discord inicia. Do tempo em que o Discord ficou fechado há apenas contagens, não mensagens",
    "Recap Keybind": "Atalho do resumo",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Atalho que abre o resumo, por exemplo Alt+R. Vazio para nenhum",
    "Open the recap of what you missed": "Abrir o resumo do que você perdeu",

    // button in the server list, its menu, toasts
    "Focus is off": "O Focus está desligado",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus ativo: Trabalho",
    "Focus on: Game": "Focus ativo: Jogo",
    "Focus on: Night": "Focus ativo: Noite",
    "Off": "Desligado",
    "Open recap": "Abrir resumo",
    "Edit profiles": "Editar perfis",
    "silenced": "silenciadas",
    "Work": "Trabalho",
    "Game": "Jogo",
    "Night": "Noite",

    // recap panel
    "Since": "Desde",
    "Close": "Fechar",
    "Nothing new.": "Nada de novo.",
    "Mentions and replies": "Menções e respostas",
    "Other mentions Discord counts, without the message": "Outras menções contadas pelo Discord, sem a mensagem",
    "mentions": "menções",
    "Direct messages and groups": "Mensagens diretas e grupos",
    "People who always get through": "Pessoas que sempre passam",
    "Liveliest conversations": "Conversas mais animadas",
    "messages": "mensagens",
    "message": "mensagem",
    "reactions": "reações",
    "Unread": "Não lido",
    "Unread channels, counted by Discord": "Canais não lidos, contados pelo Discord",
    "unread": "não lidas",
    "Silenced by Focus": "Silenciadas pelo Focus",
    "still on": "ainda ativo",
    "For the time Discord was closed there are only counts, not messages.": "Do tempo em que o Discord ficou fechado há apenas contagens, não mensagens.",
    "No text (attachment or embed)": "Sem texto (anexo ou incorporação)",

    // profiles in the settings
    "Focus profiles": "Perfis Focus",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "Um perfil fica ativo por vez, ou nenhum. Troque pelo botão redondo no topo da lista de servidores, pelo atalho, ou deixe o horário cuidar disso.",
    "On": "Ativo",
    "Scheduled": "Com horário",
    "Turn on": "Ativar",
    "Turn off": "Desligar",
    "Edit": "Editar",
    "Delete": "Excluir",
    "New profile": "Novo perfil",
    "Delete profile": "Excluir perfil",
    "Delete this profile? Its lists and its schedule are lost.": "Excluir este perfil? As listas e o horário dele serão perdidos.",
    "Cancel": "Cancelar",

    // profile editor
    "Edit profile": "Editar perfil",
    "Save": "Salvar",
    "Name": "Nome",
    "Quiet while this profile is on": "Em silêncio enquanto o perfil está ativo",
    "Every server": "Todos os servidores",
    "Servers": "Servidores",
    "Single channels": "Canais específicos",
    "Every direct message and group": "Todas as mensagens diretas e grupos",
    "Always get through": "Sempre passam",
    "People": "Pessoas",
    "Words, separated by commas": "Palavras, separadas por vírgulas",
    "A message from one of these people, or with one of these words, is never silenced.": "Uma mensagem de uma dessas pessoas, ou com uma dessas palavras, nunca é silenciada.",
    "Schedule": "Horário",
    "Turn on by itself at these times": "Liga sozinho nestes horários",
    "Mon": "Seg",
    "Tue": "Ter",
    "Wed": "Qua",
    "Thu": "Qui",
    "Fri": "Sex",
    "Sat": "Sáb",
    "Sun": "Dom",
    "From": "Das",
    "to": "às",
    "ends the next day": "termina no dia seguinte",
    "Remove": "Remover",
    "Add a time range": "Adicionar uma faixa de horário",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Uma faixa que passa da meia-noite pertence ao dia em que começa. Se você desligar o perfil manualmente, ele fica desligado até a próxima faixa começar.",
    "Group": "Grupo",
    "Nothing found": "Nada encontrado",
    "Type to find the others": "Digite para encontrar os outros",
};

const units = { min: "$1 min", h: "$1 h", d: "$1 d" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Você ficou fora por <D>. Menções: $2 · Conversas com novidades: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "O Discord ficou fechado por <D>. Menções: $2 · Conversas com novidades: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "O Focus ficou ativo por <D>. Mensagens silenciadas: $2 · Conversas: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Enquanto o Discord estava fechado. Menções: $1 · Conversas com novidades: $2"],
    [/^Focus on: (.+)$/, "Focus ativo: $1"],
];

export default { strings, rules } satisfies PluginStrings;
