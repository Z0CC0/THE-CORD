/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Russian strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Развёрнутые роли и профили, значки платформ, отсчёт тайм-аута, неявные связи во вкладке друзей и поиск свободных имён пользователя",
    "Profile Popout": "Всплывающий профиль",
    "What opens when you click a name or an avatar": "Что открывается по клику на имя или аватар",
    "Discord's popout": "Всплывающее окно Discord",
    "Popout with every role shown": "Всплывающее окно со всеми ролями",
    "The full profile instead of the popout": "Полный профиль вместо всплывающего окна",
    "Platform Indicators": "Индикаторы платформы",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Показывать, с какой платформы подключены люди (компьютер, телефон, веб, консоль, VR)",
    "Indicators In Member List": "Индикаторы в списке участников",
    "Show platform indicators in the member list": "Показывать индикаторы платформы в списке участников",
    "Indicators In Profiles": "Индикаторы в профилях",
    "Show platform indicators in user profiles, as badges": "Показывать индикаторы платформы в профилях пользователей в виде значков",
    "Indicators In Messages": "Индикаторы в сообщениях",
    "Show platform indicators next to the name in messages": "Показывать индикаторы платформы рядом с именем в сообщениях",
    "Color Mobile Indicator": "Красить мобильный индикатор",
    "Make the mobile indicator match the color of the user status": "Красить мобильный индикатор в цвет статуса пользователя",
    "Timeout Duration": "Длительность тайм-аута",
    "Show how much longer a timed out member's timeout will last": "Показывать, сколько ещё продлится тайм-аут участника",
    "Timeout Display": "Где показывать тайм-аут",
    "Where to show the timeout duration": "Где показывать длительность тайм-аута",
    "In the tooltip": "Во всплывающей подсказке",
    "Next to the timeout icon": "Рядом со значком тайм-аута",
    "Implicit Relationships": "Неявные связи",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Показывать раздел Неявные во вкладке Друзья: люди, с которыми вы часто общаетесь, но не дружите",
    "Sort By Affinity": "Сортировать по близости",
    "Sort implicit relationships by how much you interact with them": "Сортировать неявные связи по тому, насколько много вы общаетесь",
    "timeout remaining": "до конца тайм-аута",
    "Implicit": "Неявные",
    "Desktop": "Компьютер",
    "Web": "Веб",
    "Mobile": "Телефон",
    "Embedded (Console or Game)": "Встроенный (консоль или игра)",
    "VR": "VR",

    // free username finder
    "Find free usernames": "Найти свободные имена",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "Фильтруй сколько хочешь, считаются только проверки: Discord разрешает около 20, затем пауза примерно 35 минут.",
    "Done": "Готово",
    "Try a name": "Проверить имя",
    "Check": "Проверить",
    "2 to 32 characters: letters, numbers, _ and a single .": "От 2 до 32 символов: буквы, цифры, _ и одна .",
    "Copy": "Копировать",
    "Filters": "Фильтры",
    "Italian and English": "Итальянские и английские",
    "Italian": "Итальянские",
    "English": "Английские",
    "Invented": "Придуманные",
    "Other names": "Другие имена",
    "Must contain these letters": "Должно содержать эти буквы",
    "Starts with": "Начинается с",
    "Ends with": "Заканчивается на",
    "Only free names": "Только свободные",
    "Stop": "Стоп",
    "Check them all slowly": "Проверить все не спеша",
    "Click a name to check it, click a free one to copy it.": "Нажми на имя, чтобы проверить, на свободное, чтобы скопировать.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Свободно значит свободно сейчас: когда ты его займёшь, Discord ещё может отказать в зарезервированном имени. Имя меняется в настройках Discord.",
    "Can't reach Discord. Check your connection and try again.": "Нет связи с Discord. Проверь подключение и повтори.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord запросил капчу, поэтому поиск остановлен. Попробуй позже.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord продолжает отказывать из-за слишком большого числа запросов, поэтому поиск остановлен. Попробуй позже.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Неявные — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Лимит Discord: проверки продолжатся через $1"],
    [/^"(.+)" is free$/, "\"$1\" свободно"],
    [/^"(.+)" is taken$/, "\"$1\" занято"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" нельзя использовать: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "Имён: $1, проверено: $2, свободно: $3"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Проверяет само, осталось $1. Продолжает, пока Discord открыт, даже если закрыть это окно."],
    [/^First (\d+) shown$/, "Показаны первые $1"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord ответил ошибкой (HTTP $1), поэтому поиск остановлен."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "За этот сеанс проверено имён: $1, поэтому поиск остановлен. Его можно продолжить после перезапуска Discord."],
];

export default { strings, rules } satisfies PluginStrings;
