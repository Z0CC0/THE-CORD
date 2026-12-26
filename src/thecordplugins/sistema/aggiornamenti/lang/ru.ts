/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Russian strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Обновления Discord только после подтверждения",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Держит настольное приложение Discord и его нативные модули на вашей версии, пока вы не подтвердите обновление, и сообщает, когда оно ждёт (только Windows, начинает работать со следующего перезапуска). Веб-интерфейс, который Discord загружает со своих серверов при каждом запуске, не удерживается",
    "Hold Max Days": "Максимум дней ожидания",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Сколько дней обновление может ждать, прежде чем удержание закончится само. В старой версии нет исправлений безопасности, и она расходится с тем, чего ждут серверы Discord, поэтому у ожидания всегда есть конец",
    "Warn Web Build Change": "Сообщать о новой веб-сборке",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Сообщает при запуске, что Discord загрузил новую сборку веб-интерфейса, то есть ту часть, которую нельзя удержать и от которой зависят привязки интерфейса (примерно раз в день)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "Здесь недоступно: удержание написано и проверено только для Discord на Windows x64.",
    "The hold is off: Discord updates by itself.": "Удержание выключено: Discord обновляется сам.",
    "Turned on. Restart Discord to start holding.": "Включено. Перезапустите Discord, чтобы начать удерживать обновления.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Удержания нет: модуль обновления Discord загрузился не так, как ожидает удержание, поэтому Discord обновляется сам.",
    "Update allowed: Discord installs it at its next start.": "Обновление разрешено: Discord установит его при следующем запуске.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "Удержание закончилось само после максимального числа дней: Discord обновляется сам.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Удержания нет: эта установка находится в середине обновления, поэтому модуль обновления Discord не трогается.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "Ожидающих обновлений не известно: сервер обновлений Discord ещё не опрашивался.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Веб-интерфейс: не удерживается, каждый запуск или перезагрузка Discord загружает самый новый.",
    "The newest web build is the one you are running.": "Самая новая веб-сборка та, что у вас сейчас.",
    "A newer web build is out: the next start or reload of Discord loads it.": "Вышла более новая веб-сборка: следующий запуск или перезагрузка Discord загрузит её.",
    "Reading the state of the hold": "Чтение состояния удержания",
    "Check now": "Проверить сейчас",
    "Update now": "Обновить сейчас",

    // the two choices
    "Update Discord now?": "Обновить Discord сейчас?",
    "Newer native modules will replace the ones you have.": "Более новые нативные модули заменят те, что у вас есть.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord перезапустится и установит обновление. Обновление может изменить код, за который цепляется этот мод: макеты, сделанные в конструкторе интерфейса, могут сломаться, пока их не поправят.",
    "The restart also loads the newest web interface, as every start of Discord does.": "Перезапуск также загрузит самый новый веб-интерфейс, как и любой запуск Discord.",
    "Later": "Позже",
    "The hold could not be lifted. Turn the option off to update.": "Не удалось снять удержание. Выключите опцию, чтобы обновиться.",

    // notifications
    "Discord update waiting": "Обновление Discord ждёт",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Более новые нативные модули Discord удерживаются. Нажмите, чтобы выбрать: обновить сейчас или позже.",
    "New Discord web build": "Новая веб-сборка Discord",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 удерживается."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Ждёт: Discord $1, впервые замечено $2. Удержание закончится само $3."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "Ждёт: Discord $1, впервые замечено $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Ждут: более новые нативные модули, впервые замечены $1. Удержание закончится само $2."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "Ждут: более новые нативные модули, впервые замечены $1."],
    [/^No update waiting, checked on (.+)\.$/, "Ожидающих обновлений нет, проверено $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Не удалось опросить сервер обновлений Discord: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Веб-интерфейс: сборка $1, загружается здесь с $2. Он не удерживается: каждый запуск или перезагрузка Discord загружает самый новый."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 заменит $2."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 удерживается, у вас $2. Нажмите, чтобы выбрать: обновить сейчас или позже."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord загрузил веб-сборку $1, раньше была $2. Если что-то в интерфейсе выглядит не так, вероятная причина в этом."],
];

export default { strings, rules } satisfies PluginStrings;
