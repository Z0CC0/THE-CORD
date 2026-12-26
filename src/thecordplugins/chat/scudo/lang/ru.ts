/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Russian strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Щит от мошенников",
    "Scam Shield Files": "Щит от мошенников: файлы",
    "Scam Shield Trusted": "Щит от мошенников: доверенные домены",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Пишет под сообщением, когда ссылка, файл или текст похожи на мошенничество, и переспрашивает перед открытием. Проверка только на этом ПК: ничего никуда не отправляется",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Щит от мошенников: читать и имена файлов (программы, двойные расширения вроде photo.jpg.exe, имена, скрывающие настоящий тип)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Щит от мошенников: домены, о которых он молчит, через запятую (кнопка «Доверять этому домену» под предупреждением добавляет сюда)",
    "Careful": "Осторожно",
    "Looks like a scam": "Похоже на мошенничество",
    "Likely a scam": "Вероятно, мошенничество",
    "Trust this domain": "Доверять этому домену",
    "This link hides an IP address behind a number": "Эта ссылка прячет IP-адрес за числом",
    "This link goes to a bare IP address instead of a site name": "Эта ссылка ведёт на голый IP-адрес вместо имени сайта",
    "This domain mixes alphabets to look like another one": "Этот домен смешивает алфавиты, чтобы походить на другой",
    "This domain is made of bait words": "Этот домен составлен из слов-приманок",
    "This link downloads a program": "Эта ссылка скачивает программу",
    "This file name is written to hide its real type": "Имя этого файла написано так, чтобы скрыть настоящий тип",
    "This file pretends to be a picture or a document, but it is a program": "Этот файл притворяется картинкой или документом, но это программа",
    "This file type runs when opened and is rarely sent for a good reason": "Файлы этого типа запускаются при открытии, и их редко присылают с добрыми намерениями",
    "This file is a program: open it only if you trust who sent it": "Этот файл — программа: открывай, только если доверяешь отправителю",
    "This file is named like a scam tool": "Этот файл назван как инструмент мошенников",
    "Reads like the free Nitro scam": "Похоже на развод с бесплатным Nitro",
    "Reads like the \"I accidentally reported you\" scam": "Похоже на развод «я случайно на тебя пожаловался»",
    "Reads like the \"try my game\" scam": "Похоже на развод «попробуй мою игру»",
    "Reads like a gift card scam": "Похоже на развод с подарочными картами",
    "Reads like a crypto giveaway scam": "Похоже на развод с раздачей криптовалюты",
    "Reads like the QR code login scam": "Похоже на развод со входом по QR-коду",
    "Reads like a fake account warning": "Похоже на поддельное предупреждение об аккаунте",
    "Reads like a skin giveaway scam": "Похоже на развод с раздачей скинов",
    "Reads like adult spam": "Похоже на спам для взрослых",
    "Reads like the \"is this you?\" bait": "Похоже на приманку «это ты?»",
    "Pings everyone": "Упоминает всех",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Этот домен подделывает $1 похожими буквами"],
    [/^This domain imitates (\S+)$/, "Этот домен подделывает $1"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Этот адрес начинается как $1, но принадлежит $2"],
    [/^The real address is the part after the @: (\S+)$/, "Настоящий адрес — часть после @: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "Текст ссылки показывает $1, а открывает $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Этот домен использует имя $1, но он не настоящий"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Эта ссылка показывает $1 в пути, но принадлежит $2"],
    [/^Sends you to (\S+)$/, "Ведёт на $1"],
    [/^Trust (\S+)$/, "Доверять $1"],
];

export default { strings, rules } satisfies PluginStrings;
