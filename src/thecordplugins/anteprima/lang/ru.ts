/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Russian strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Последнее сообщение под каждым ЛС и всплывающее окно в Discord с текстом новых сообщений",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "Превью в ЛС",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Показывать последнее сообщение под каждым ЛС и группой в списке личных сообщений и сколько времени назад оно пришло",
    "Preview Hide Muted": "Без превью для заглушённых",
    "No preview for muted DMs and groups": "Нет превью для заглушённых ЛС и групп",
    "Popups": "Всплывающие окна",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Всплывающее окно в Discord с автором и текстом, когда приходит сообщение в чат, который ты не смотришь. Нажми, чтобы открыть чат",
    "Popup Direct Messages": "Окна для ЛС",
    "Pop-ups for direct messages": "Всплывающие окна для личных сообщений",
    "Popup Groups": "Окна для групп",
    "Pop-ups for group DMs": "Всплывающие окна для групповых ЛС",
    "Popup Server Messages": "Окна с серверов",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Какие сообщения серверов дают всплывающее окно. Заглушённый сервер, категория или канал не даёт его никогда; «Не беспокоить» их не останавливает",
    "None": "Никакие",
    "Following the notification setting of each server and channel": "По настройкам уведомлений каждого сервера и канала",
    "Discord's setting, plus every message from a friend": "Настройки Discord, плюс каждое сообщение друга",
    "Popup Length": "Длина окна",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Самый длинный текст в окне, в символах (длинные сообщения обрезаются)",
    "Popup Only Focused": "Только когда Discord активен",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Только когда Discord — активное окно: иначе вместо этого Windows показывает уведомление Discord, и один и тот же чат даёт окно то да, то нет",
    "Popup Hide In Streamer Mode": "Без окон в режиме стримера",
    "No pop-ups in Streamer Mode": "Без окон в режиме стримера",
    "Popup Ignore Users": "Пользователи без окон",
    "User IDs that never get a pop-up, separated by commas": "ID пользователей, для которых окна не показываются, через запятую",

    // DM list
    "You": "Вы",
    "Official Discord Message": "Официальное сообщение Discord",
    "voice message": "голосовое сообщение",
    "link": "ссылка",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "Участников: $1"],
    [/^1 image$/, "1 изображение"],
    [/^(\d+) images$/, "Изображений: $1"],
    [/^1 video$/, "1 видео"],
    [/^(\d+) videos$/, "Видео: $1"],
    [/^1 file$/, "1 файл"],
    [/^(\d+) files$/, "Файлов: $1"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "GIF: $1"],
    [/^sticker (.+)$/, "стикер $1"],
];

export default { strings, rules } satisfies PluginStrings;
