/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Russian strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Скрывает рекламу Discord для тех, у кого нет Nitro: прежде всего задания, затем предложения Nitro и Магазина и, если хотите, рекламу бустов и приложений. Только скрытие: ничего не разблокируется и не подделывается",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Задания",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Задания: вкладка «Задания» в личных сообщениях, панель заданий над вашей панелью пользователя, задания в разделе «Сейчас активны» и в списке участников, вкладка «Задания» в разделе «Обзор», встроенные задания в чате, всплывающие окна, значки и уведомления заданий. Discord перестаёт запрашивать задания у своих серверов",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: вкладка Nitro в личных сообщениях, кнопка подарка в поле сообщения, предложения, пробные периоды и напоминания Nitro в верхней панели, всплывающие окна, значки и анонсы Nitro, строка Nitro в настройках",
    "Shop": "Магазин",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Магазин: вкладка «Магазин» в личных сообщениях, карточка игровых предложений над вашей панелью пользователя, всплывающие окна и значки магазина",
    "Locked Emojis": "Недоступные эмодзи",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "В выборе эмодзи не показывать категории других серверов, эмодзи которых доступны только с Nitro",
    "Server Boosts": "Бусты сервера",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Бусты сервера: полоса прогресса бустов вверху списка каналов, всплывающие окна бустов, строка «Буст сервера» в настройках. Настройки сервера не затрагиваются",
    "Apps And Activities": "Приложения и активности",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "Приложения и активности: кнопка приложений в поле сообщения и всплывающие окна с рекламой приложений и активностей. Команды через косую черту продолжают работать",
    "Other Notices": "Другие уведомления",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Другие уведомления: панели с просьбой скачать приложение, подключить Spotify или YouTube или пройти опрос, а также предложения привязать игровые аккаунты"
};

export default { strings } satisfies PluginStrings;
