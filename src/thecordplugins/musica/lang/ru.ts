/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Russian strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "Spotify продолжает играть, пока ты говоришь, и плеер слева внизу, чтобы переключать, ставить на паузу и перематывать",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify не ставится на паузу",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "Не ставить Spotify на паузу, когда ты говоришь в голосовом канале дольше 30 секунд",
    "Keep Spotify Activity On Idle": "Статус Spotify при бездействии",
    "Keep showing what you listen to in your status while you are idle": "Показывать в статусе, что ты слушаешь, даже при бездействии",
    "Player": "Плеер",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Плеер Spotify над панелью аккаунта слева внизу (нужен Spotify, подключённый в «Интеграциях» Discord)",
    "Hover Controls": "Кнопки при наведении",
    "Show the player buttons only when the mouse is over it": "Показывать кнопки плеера только при наведении мыши",
    "Match Background": "Фон как у темы",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Сливает плеер с фоном за ним и делает текст и значки чёрными или белыми для лучшего контраста",
    "Media Keys Fallback": "Мультимедийные клавиши как запасной вариант",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Без Spotify Premium воспроизведение, пауза, вперёд и назад отправляются мультимедийными клавишами (громкость, перемотка, перемешивание и повтор требуют Premium)",
    "Previous Button Restarts Track": "«Назад» перезапускает трек",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "«Назад» перезапускает текущий трек, если он играет дольше 3 секунд",
    "Use Spotify Uris": "Открывать в приложении Spotify",
    "Open links in the Spotify app instead of the browser": "Открывать ссылки в приложении Spotify, а не в браузере",

    // player
    "Copy Song Name": "Копировать название трека",
    "Copy Song Link": "Копировать ссылку на трек",
    "Open Song in Spotify": "Открыть трек в Spotify",
    "Copy Artist Name": "Копировать имя исполнителя",
    "Copy Artist Link": "Копировать ссылку на исполнителя",
    "Open Artist in Spotify": "Открыть исполнителя в Spotify",
    "Copy Album Name": "Копировать название альбома",
    "Copy Album Link": "Копировать ссылку на альбом",
    "Open Album in Spotify": "Открыть альбом в Spotify",
    "Open Album": "Открыть альбом",
    "View Album Cover": "Показать обложку",
    "Volume": "Громкость",
    "by": "—",
    "on": "из",
    "Failed to render Spotify Modal :(": "Не удалось показать плеер Spotify :(",
    "Check the console for errors": "Проверь ошибки в консоли",
};

export default { strings } satisfies PluginStrings;
