/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Brazilian Portuguese strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Esconde a publicidade do Discord para quem não tem Nitro: antes de tudo as Missões, depois as ofertas do Nitro e da Loja e, se você quiser, as promoções de impulsos e de apps. Só esconde: nada é desbloqueado nem simulado",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Missões",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Missões: a aba Missões nas mensagens diretas, a barra de missões acima do seu painel de usuário, as missões em Ativo agora e na lista de membros, a aba Missões em Explorar, as missões incorporadas no chat, os pop-ups, insígnias e avisos de missões. O Discord para de pedir missões aos servidores dele",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: a aba Nitro nas mensagens diretas, o botão de presente na caixa de mensagem, ofertas, testes e lembretes do Nitro na barra do topo, pop-ups, insígnias e anúncios do Nitro, a linha Nitro nas configurações",
    "Shop": "Loja",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Loja: a aba Loja nas mensagens diretas, o cartão de ofertas de jogos acima do seu painel de usuário, os pop-ups e insígnias da loja",
    "Locked Emojis": "Emojis bloqueados",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "No seletor de emojis, deixa de fora as categorias de outros servidores cujos emojis só podem ser usados com Nitro",
    "Server Boosts": "Impulsos de servidor",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Impulsos de servidor: a barra de progresso de impulsos no topo da lista de canais, os pop-ups de impulso, a linha Impulso de servidor nas configurações. As configurações do servidor não são tocadas",
    "Apps And Activities": "Apps e atividades",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "Apps e atividades: o botão de apps na caixa de mensagem e os pop-ups que anunciam apps e atividades. Os comandos de barra continuam funcionando",
    "Other Notices": "Outros avisos",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Outros avisos: as barras que pedem para baixar o app, conectar o Spotify ou o YouTube ou responder uma pesquisa, e os convites para vincular contas de jogos"
};

export default { strings } satisfies PluginStrings;
