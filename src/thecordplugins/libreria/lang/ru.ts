/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Russian strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Одно место для всех изображений, видео, GIF, файлов и ссылок из ваших чатов: галерея по всем чатам с фильтрами по человеку, чату, дате и тексту. Всё остаётся на этом ПК",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Личные сообщения",
    "Collect from direct messages and group chats": "Собирать из личных сообщений и групп",
    "Servers": "Серверы",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Собирать с серверов. Живой поток серверов огромен: по умолчанию читаются только каналы, которые вы открываете",
    "Only the channels I open": "Только каналы, которые я открываю",
    "Every channel, as messages arrive": "Все каналы, по мере поступления сообщений",
    "Never": "Никогда",
    "Age Restricted": "Каналы с возрастным ограничением",
    "Collect from age-restricted (NSFW) channels too": "Собирать и из каналов с возрастным ограничением (NSFW)",
    "Max Items": "Максимум элементов",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Наибольшее число хранимых элементов: сверх него удаляются самые старые (0 = без ограничения). 50000 элементов занимают несколько десятков мегабайт",
    "Max Age Days": "Максимальный возраст в днях",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Удалять элементы сообщений старше указанного числа дней (0 = хранить независимо от возраста)",
    "Renew Links": "Обновлять ссылки",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Обновлять истёкшие ссылки Discord для того, что на экране в библиотеке (не чаще одного запроса к Discord раз в несколько секунд, ни одного при закрытой библиотеке)",
    "Toolbar Button": "Кнопка на панели",
    "Library button in the title bar, next to the inbox": "Кнопка библиотеки в заголовке окна, рядом с входящими",
    "Storage": "Хранилище",
    "What the library holds": "Что хранит библиотека",

    // settings panel
    "Counting…": "Подсчёт…",
    "Open library": "Открыть библиотеку",
    "Count again": "Пересчитать",
    "Collect everywhere again": "Снова собирать везде",
    "Forget everything": "Забыть всё",

    // confirmations
    "Forget everything?": "Забыть всё?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Все элементы библиотеки удаляются с этого ПК. Сообщения в Discord не затрагиваются.",
    "Cancel": "Отмена",
    "Forget this chat?": "Забыть этот чат?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Все элементы, собранные из этого чата, удаляются с этого ПК. Сообщения в Discord не затрагиваются.",
    "Forget this chat": "Забыть этот чат",

    // channel and user menus
    "Library of this chat": "Библиотека этого чата",
    "Library of this person": "Библиотека этого человека",
    "Do not collect here": "Не собирать здесь",
    "Chat forgotten": "Чат забыт",

    // item menu
    "Open": "Открыть",
    "Jump to message": "Перейти к сообщению",
    "Copy link": "Копировать ссылку",
    "Download": "Скачать",
    "Only this person": "Только этот человек",
    "Only this chat": "Только этот чат",
    "Forget this item": "Забыть этот элемент",
    "Download failed: opening the link in the browser instead": "Не удалось скачать: ссылка открывается в браузере",

    // the window
    "Library": "Библиотека",
    "Media": "Медиа",
    "Links": "Ссылки",
    "Files": "Файлы",
    "Anyone": "Кто угодно",
    "Everywhere": "Везде",
    "From": "С",
    "To": "По",
    "By size": "По размеру",
    "By date": "По дате",
    "Largest first": "Сначала большие",
    "Smallest first": "Сначала маленькие",
    "Newest first": "Сначала новые",
    "Oldest first": "Сначала старые",
    "Loading…": "Загрузка…",
    "Nothing matches these filters": "Ничего не подходит под эти фильтры",
    "Nothing here yet": "Здесь пока ничего нет",
    "Items appear as messages arrive and as you open chats.": "Элементы появляются по мере поступления сообщений и открытия чатов.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord отказался обновлять истёкшие ссылки: пауза на несколько минут",
    "New items: refresh": "Новые элементы: обновить",
    "Type to narrow the list": "Начните вводить, чтобы сузить список",
    "Nothing found": "Ничего не найдено",
    "Server": "Сервер",
    "Direct messages": "Личные сообщения",
    "Unknown": "Неизвестно",
    "Video": "Видео",
    "Deleted": "Удалено",
    "Forwarded": "Переслано",
    "Preview": "Предпросмотр",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "Элементов: $1, около $2 на этом ПК"],
    [/^Not collecting in (\d+) chats$/, "Чатов без сбора: $1"],
    [/^([\d.,'\s]+) items$/, "Элементов: $1"],
    [/^([\d.,'\s]+) found so far$/, "Найдено на данный момент: $1"],
    [/^([\d.,'\s]+) found$/, "Найдено: $1"],
];

export default { strings, rules } satisfies PluginStrings;
