/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Russian strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Сжимать файлы",
    "Compress Without Asking": "Сжимать без вопроса",
    "Compress Limit": "Лимит для сжатия",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Когда изображение или видео превышает лимит загрузки, предлагать уменьшить его, чтобы оно поместилось. Ничего не отправляется: уменьшенный файл попадает в поле сообщения",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Сразу уменьшать файлы сверх лимита, не спрашивая (окно всё равно показывает ход работы, и её можно отменить)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Лимит загрузки в МБ, до которого уменьшать файлы. 0 = тот, что Discord даёт вам здесь (с учётом Nitro и бустов сервера), или 10 МБ, если его не удалось прочитать",

    // the window
    "Shrink to fit": "Уменьшить, чтобы поместилось",
    "Shrink": "Уменьшить",
    "Cancel": "Отмена",
    "Close": "Закрыть",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Не удалось прочитать лимит Discord, поэтому принято 10 МБ. Другой можно задать в настройках плагина Chat.",
    "Reading the file…": "Чтение файла…",
    "Waiting for its turn": "Ждёт своей очереди",
    "In the message box": "В поле сообщения",
    "Quality: high": "Качество: высокое",
    "Quality: good": "Качество: хорошее",
    "Quality: fair": "Качество: среднее",
    "Quality: low": "Качество: низкое",
    "Stays a JPEG, as sharp as fits": "Остаётся JPEG, настолько чётким, насколько позволяет лимит",
    "Becomes a WebP, as sharp as fits": "Становится WebP, настолько чётким, насколько позволяет лимит",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "Анимированные GIF нельзя уменьшить",
    "Animated images cannot be shrunk": "Анимированные изображения нельзя уменьшить",
    "This kind of file cannot be shrunk": "Файл такого типа нельзя уменьшить",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "Звук в формате, который здесь не удаётся декодировать: копия будет без звука",
    "The sound could not be encoded here: the copy is silent": "Звук здесь не удалось закодировать: копия без звука",
    "The chat this file was for is gone": "Чата, для которого был этот файл, больше нет",
    "Something went wrong while shrinking this file": "При уменьшении этого файла что-то пошло не так",
    "This image cannot be encoded here": "Это изображение здесь не удаётся закодировать",
    "This image cannot be read here": "Это изображение здесь не удаётся прочитать",
    "This image could not be brought under the limit": "Это изображение не удалось уложить в лимит",
    "This file has no video that can be read here": "В этом файле нет видео, которое здесь можно прочитать",
    "This video's format cannot be decoded here": "Формат этого видео здесь не удаётся декодировать",
    "This video cannot be read here": "Это видео здесь не удаётся прочитать",
    "No video encoder is available here": "Здесь нет доступного видеокодировщика",
    "This video cannot be converted here": "Это видео здесь не удаётся преобразовать",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "Анимированные GIF нельзя уменьшить под лимит загрузки",
    "Only images and videos can be shrunk to fit the upload limit": "Под лимит загрузки можно уменьшить только изображения и видео",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Больше здешнего лимита загрузки ($1). Уменьшенные копии попадают в поле сообщения: ничего не отправляется."],
    [/^(.+) → about (.+)$/, "$1 → около $2"],
    [/^(.+) → at most (.+)$/, "$1 → не больше $2"],
    [/^Quality: (\d+)%$/, "Качество: $1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Слишком длинное, не поместится: $1 в $2 оставляют $3 кбит/с, а копии, которую можно смотреть, нужно $4 кбит/с. Поместилось бы около $5 этого видео."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "Копия получилась $1, больше лимита, а копию меньше уже нельзя было бы смотреть"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "Первая копия получилась $1: ещё одна попытка, поменьше"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "После двух попыток всё ещё $1, больше лимита $2"],
    [/^Shrunk from (.+) to (.+)$/, "Уменьшено с $1 до $2"],
];

export default { strings, rules } satisfies PluginStrings;
