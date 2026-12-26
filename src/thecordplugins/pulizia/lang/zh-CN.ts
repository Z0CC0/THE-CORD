/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Simplified Chinese strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "为没有 Nitro 的人隐藏 Discord 的广告：首先是任务，其次是 Nitro 和商店的优惠，如果你愿意，还有助力和应用的推广。只做隐藏：不解锁也不伪造任何东西",

    // option titles (generated from the option keys) and descriptions
    "Quests": "任务",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "任务：私信中的任务标签、用户面板上方的任务栏、正在活跃和成员列表中的任务、发现中的任务标签、聊天中的任务嵌入、任务弹窗、徽章和通知。Discord 不再向其服务器请求任务",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro：私信中的 Nitro 标签、消息框中的礼物按钮、顶部栏中的 Nitro 优惠、试用和提醒、Nitro 弹窗、徽章和公告窗口、设置中的 Nitro 一行",
    "Shop": "商店",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "商店：私信中的商店标签、用户面板上方的游戏优惠卡片、商店弹窗和徽章",
    "Locked Emojis": "锁定的表情",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "在表情选择器中，不显示其他服务器中只有 Nitro 才能使用的表情分类",
    "Server Boosts": "服务器助力",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "服务器助力：频道列表顶部的助力进度条、助力弹窗、设置中的服务器助力一行。服务器设置不受影响",
    "Apps And Activities": "应用和活动",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "应用和活动：消息框中的应用按钮，以及推广应用和活动的弹窗。斜杠命令照常可用",
    "Other Notices": "其他通知",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "其他通知：要求你下载应用、连接 Spotify 或 YouTube、或填写调查的通知栏，以及关联游戏账号的提示"
};

export default { strings } satisfies PluginStrings;
