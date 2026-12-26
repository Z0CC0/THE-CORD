/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Russian strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Профили уведомлений, которые держат выбранные чаты без звука, пока включены, и сводка пропущенного, когда вы возвращаетесь",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Профили Focus: пока профиль включён, перечисленные в нём чаты не дают ни уведомлений, ни звука, ни всплывающих окон. Отметки непрочитанного и счётчики упоминаний остаются, звонки по-прежнему звонят",
    "Focus Keybind": "Клавиша Focus",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Клавиша, которая выключает Focus или снова включает его с последним профилем, например Alt+F или Ctrl+Shift+M. Пусто — без клавиши",
    "Recap": "Сводка",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Сводка: когда вы возвращаетесь, небольшое уведомление предлагает панель с пропущенным (упоминания и ответы, непрочитанные личные сообщения, люди, которые проходят всегда, самые оживлённые разговоры, то, что заглушил Focus)",
    "Recap Threshold": "Порог сводки",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Сколько минут отсутствия (Discord не на переднем плане или компьютер простаивает) до предложения сводки",
    "At least 1 minute": "Не меньше 1 минуты",
    "Recap On Start": "Сводка при запуске",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Предлагать сводку и при запуске Discord. За время, когда Discord был закрыт, есть только счётчики, без сообщений",
    "Recap Keybind": "Клавиша сводки",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Клавиша, открывающая сводку, например Alt+R. Пусто — без клавиши",
    "Open the recap of what you missed": "Открыть сводку пропущенного",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus выключен",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus включён: Работа",
    "Focus on: Game": "Focus включён: Игра",
    "Focus on: Night": "Focus включён: Ночь",
    "Off": "Выключен",
    "Open recap": "Открыть сводку",
    "Edit profiles": "Изменить профили",
    "silenced": "заглушено",
    "Work": "Работа",
    "Game": "Игра",
    "Night": "Ночь",

    // recap panel
    "Since": "С",
    "Close": "Закрыть",
    "Nothing new.": "Ничего нового.",
    "Mentions and replies": "Упоминания и ответы",
    "Other mentions Discord counts, without the message": "Другие упоминания по счётчику Discord, без сообщения",
    "mentions": "упоминаний",
    "Direct messages and groups": "Личные сообщения и группы",
    "People who always get through": "Люди, которые проходят всегда",
    "Liveliest conversations": "Самые оживлённые разговоры",
    "messages": "сообщений",
    "message": "сообщение",
    "reactions": "реакций",
    "Unread": "Не прочитано",
    "Unread channels, counted by Discord": "Непрочитанные каналы по счётчику Discord",
    "unread": "непрочитанных",
    "Silenced by Focus": "Заглушено Focus",
    "still on": "ещё включён",
    "For the time Discord was closed there are only counts, not messages.": "За время, когда Discord был закрыт, есть только счётчики, без сообщений.",
    "No text (attachment or embed)": "Без текста (вложение или встраивание)",

    // profiles in the settings
    "Focus profiles": "Профили Focus",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "Одновременно включён один профиль или ни одного. Переключайте круглой кнопкой вверху списка серверов, клавишей или доверьте это расписанию.",
    "On": "Включён",
    "Scheduled": "По расписанию",
    "Turn on": "Включить",
    "Turn off": "Выключить",
    "Edit": "Изменить",
    "Delete": "Удалить",
    "New profile": "Новый профиль",
    "Delete profile": "Удалить профиль",
    "Delete this profile? Its lists and its schedule are lost.": "Удалить этот профиль? Его списки и расписание будут потеряны.",
    "Cancel": "Отмена",

    // profile editor
    "Edit profile": "Изменить профиль",
    "Save": "Сохранить",
    "Name": "Название",
    "Quiet while this profile is on": "Без звука, пока профиль включён",
    "Every server": "Все серверы",
    "Servers": "Серверы",
    "Single channels": "Отдельные каналы",
    "Every direct message and group": "Все личные сообщения и группы",
    "Always get through": "Проходят всегда",
    "People": "Люди",
    "Words, separated by commas": "Слова через запятую",
    "A message from one of these people, or with one of these words, is never silenced.": "Сообщение от одного из этих людей или с одним из этих слов никогда не заглушается.",
    "Schedule": "Расписание",
    "Turn on by itself at these times": "Включается сам в это время",
    "Mon": "Пн",
    "Tue": "Вт",
    "Wed": "Ср",
    "Thu": "Чт",
    "Fri": "Пт",
    "Sat": "Сб",
    "Sun": "Вс",
    "From": "С",
    "to": "до",
    "ends the next day": "заканчивается на следующий день",
    "Remove": "Убрать",
    "Add a time range": "Добавить промежуток времени",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Промежуток, переходящий через полночь, относится к дню, в который он начинается. Если выключить профиль вручную, он останется выключен до начала следующего промежутка.",
    "Group": "Группа",
    "Nothing found": "Ничего не найдено",
    "Type to find the others": "Введите текст, чтобы найти остальные",
};

const units = { min: "$1 мин", h: "$1 ч", d: "$1 дн." };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Вас не было <D>. Упоминания: $2 · Чаты с новым: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord был закрыт <D>. Упоминания: $2 · Чаты с новым: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus был включён <D>. Заглушено сообщений: $2 · Чаты: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Пока Discord был закрыт. Упоминания: $1 · Чаты с новым: $2"],
    [/^Focus on: (.+)$/, "Focus включён: $1"],
];

export default { strings, rules } satisfies PluginStrings;
