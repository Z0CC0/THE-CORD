/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Brazilian Portuguese strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Cargos e perfis expandidos, indicadores de plataforma, contagem do castigo, relações implícitas na aba Amigos e busca de nomes de usuário livres",
    "Profile Popout": "Pop-up de perfil",
    "What opens when you click a name or an avatar": "O que abre ao clicar em um nome ou um avatar",
    "Discord's popout": "O pop-up do Discord",
    "Popout with every role shown": "O pop-up com todos os cargos à mostra",
    "The full profile instead of the popout": "O perfil completo no lugar do pop-up",
    "Platform Indicators": "Indicadores de plataforma",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Mostrar de qual plataforma as pessoas estão conectadas (desktop, celular, web, console, RV)",
    "Indicators In Member List": "Indicadores na lista de membros",
    "Show platform indicators in the member list": "Mostrar os indicadores de plataforma na lista de membros",
    "Indicators In Profiles": "Indicadores nos perfis",
    "Show platform indicators in user profiles, as badges": "Mostrar os indicadores de plataforma nos perfis, como insígnias",
    "Indicators In Messages": "Indicadores nas mensagens",
    "Show platform indicators next to the name in messages": "Mostrar os indicadores de plataforma ao lado do nome nas mensagens",
    "Color Mobile Indicator": "Colorir indicador de celular",
    "Make the mobile indicator match the color of the user status": "Dar ao indicador de celular a cor do status do usuário",
    "Timeout Duration": "Duração do castigo",
    "Show how much longer a timed out member's timeout will last": "Mostrar quanto tempo ainda dura o castigo de um membro",
    "Timeout Display": "Onde mostrar o castigo",
    "Where to show the timeout duration": "Onde mostrar a duração do castigo",
    "In the tooltip": "Na dica de contexto",
    "Next to the timeout icon": "Ao lado do ícone de castigo",
    "Implicit Relationships": "Relações implícitas",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Mostrar uma seção Implícitas na aba Amigos: pessoas com quem você fala bastante mas que não são suas amigas",
    "Sort By Affinity": "Ordenar por afinidade",
    "Sort implicit relationships by how much you interact with them": "Ordenar as relações implícitas pelo quanto você interage com elas",
    "timeout remaining": "de castigo restantes",
    "Implicit": "Implícitas",
    "Desktop": "Desktop",
    "Web": "Web",
    "Mobile": "Celular",
    "Embedded (Console or Game)": "Integrado (console ou jogo)",
    "VR": "RV",

    // free username finder
    "Find free usernames": "Encontrar nomes de usuário livres",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "Filtre à vontade, só as verificações contam: o Discord permite cerca de 20, depois uma pausa de cerca de 35 minutos.",
    "Done": "Concluído",
    "Try a name": "Teste um nome",
    "Check": "Verificar",
    "2 to 32 characters: letters, numbers, _ and a single .": "De 2 a 32 caracteres: letras, números, _ e um único .",
    "Copy": "Copiar",
    "Filters": "Filtros",
    "Italian and English": "Italiano e inglês",
    "Italian": "Italiano",
    "English": "Inglês",
    "Invented": "Inventados",
    "Other names": "Outros nomes",
    "Must contain these letters": "Deve conter estas letras",
    "Starts with": "Começa com",
    "Ends with": "Termina com",
    "Only free names": "Só nomes livres",
    "Stop": "Parar",
    "Check them all slowly": "Verificar todos com calma",
    "Click a name to check it, click a free one to copy it.": "Clique em um nome para verificar, em um livre para copiar.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Livre quer dizer livre agora: quando você pegar, o Discord ainda pode recusar um nome reservado. O nome é trocado nas configurações do Discord.",
    "Can't reach Discord. Check your connection and try again.": "Não foi possível falar com o Discord. Verifique a conexão e tente de novo.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "O Discord pediu um captcha, então a busca parou. Tente mais tarde.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "O Discord continua recusando por excesso de solicitações, então a busca parou. Tente mais tarde.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Implícitas — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Limite do Discord: as verificações voltam em $1"],
    [/^"(.+)" is free$/, "\"$1\" está livre"],
    [/^"(.+)" is taken$/, "\"$1\" está ocupado"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" não é permitido: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 nomes, $2 verificados, $3 livres"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Verificando sozinho, faltam $1. Continua enquanto o Discord estiver aberto, mesmo se você fechar esta janela."],
    [/^First (\d+) shown$/, "Primeiros $1 exibidos"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "O Discord respondeu com um erro (HTTP $1), então a busca parou."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "Já são $1 nomes verificados nesta sessão, então a busca parou. Ela pode continuar depois que você reiniciar o Discord."],
];

export default { strings, rules } satisfies PluginStrings;
