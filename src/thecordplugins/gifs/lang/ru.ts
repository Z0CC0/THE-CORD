/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Russian strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "Выбор GIF, который остаётся открытым после отправки и открывается на Избранном, папки помимо Избранного, сбор GIF из выбранных каналов, GIF, которые показываются сразу, и создатель GIF, который подписывает любое медиа в чате или в выборе GIF и стикеры WhatsApp, импортированные как GIF",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Не закрывать окно GIF",
    "Keep the GIF picker open after sending a GIF": "Оставляет окно выбора GIF открытым после отправки GIF",
    "Close With Ctrl": "Закрывать по Ctrl",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+клик по GIF отправляет её и закрывает окно, как Discord делает обычно",
    "Focus Chat After Send": "Фокус в чат после отправки",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "Возвращает фокус в поле чата после отправки GIF (выкл = фокус остаётся в поиске GIF)",
    "Fast Gifs": "Быстрые GIF",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "Сразу показывать GIF в низком качестве и улучшать по мере загрузки больших версий (окно GIF и чат)",
    "Fast Gifs Direct Tenor": "Быстрые GIF и в чате",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "В чате Discord грузит GIF Tenor через свой прокси, где есть только большая версия: грузить их напрямую с Tenor (Tenor видит твой IP, как уже в окне GIF)",
    "Collections": "Коллекции",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "Папки в окне GIF помимо Избранного. Правый клик по GIF в чате или в окне выбора, чтобы добавить её в папку",
    "Only Show Collections": "Только коллекции",
    "Show only your folders in the picker, hide Tenor's trending categories": "Показывает в окне выбора только твои папки и скрывает популярные категории Tenor",
    "Prevent Duplicates": "Без дубликатов",
    "Refuse to add the same GIF twice to a folder": "Не даёт добавить одну и ту же GIF в папку дважды",
    "Confirm Deletions": "Подтверждать удаление",
    "Ask before deleting a folder or removing a GIF from it": "Спрашивает перед удалением папки или GIF из неё",
    "Collections Sort": "Сортировка коллекций",
    "How folders are sorted in the picker": "Как сортировать папки в окне выбора",
    "Collections Tools": "Инструменты коллекций",
    "Import, export or wipe your folders": "Импорт, экспорт или удаление всех папок",
    "Farm Channels": "Каналы для сбора",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "Сбор GIF: ID каналов для сбора через запятую. Каждая отправленная там GIF сохраняется в папку с именем канала",
    "Farm History": "Собирать историю",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Собирает также прошлые сообщения каналов (сканирует всю историю, после перезапуска продолжает с места остановки)",
    "Farm Panel": "Панель сбора",
    "Farming status": "Состояние сбора",

    // sort component
    "Sort by": "Сортировать по",
    "Name": "Имя",
    "Creation date": "Дата создания",
    "Last update": "Последнее изменение",
    "Order": "Порядок",
    "Ascending": "По возрастанию",
    "Descending": "По убыванию",

    // tools
    "Import folders": "Импортировать папки",
    "Export folders": "Экспортировать папки",
    "Delete all folders": "Удалить все папки",
    "Importing replaces all your current folders.": "Импорт заменит все текущие папки.",
    "Import": "Импортировать",
    "Cancel": "Отмена",
    "This deletes every folder and every GIF in them.": "Будут удалены все папки и все GIF в них.",
    "Delete everything": "Удалить всё",
    "Folders imported.": "Папки импортированы.",

    // context menus
    "Add to folder": "Добавить в папку",
    "New folder": "Новая папка",
    "Folder info": "О папке",
    "Rename": "Переименовать",
    "Delete folder": "Удалить папку",
    "Remove": "Убрать",
    "Info": "Информация",
    "Copy URL": "Копировать URL",
    "URL copied": "URL скопирован",
    "Move to folder": "Переместить в папку",
    "Delete this folder and everything in it?": "Удалить эту папку и всё её содержимое?",
    "Remove this GIF from the folder?": "Убрать эту GIF из папки?",
    "Delete": "Удалить",
    "That folder already exists": "Папка с таким именем уже есть",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "Не удалось прочитать папки с GIF, поэтому ничего не сохранено. Перезапустите Discord.",
    "This GIF is already in the folder": "Эта GIF уже есть в папке",

    // modals
    "Folder": "Папка",
    "GIFs": "GIF",
    "Created": "Создана",
    "Last updated": "Последнее изменение",
    "GIF": "GIF",
    "Added": "Добавлена",
    "Width": "Ширина",
    "Height": "Высота",
    "Close": "Закрыть",
    "Pick the destination folder": "Выбери папку назначения",
    "Folder name": "Имя папки",
    "Create": "Создать",
    "Rename folder": "Переименовать папку",
    "New name": "Новое имя",
    "Name can't be longer than 24 characters": "Имя не может быть длиннее 24 символов",
    "Unknown": "Неизвестно",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Нет каналов для сбора. Вставь один или несколько ID каналов в поле выше.",
    "Scan past": "Сканировать историю",
    "Resume": "Продолжить",
    "Rescan past": "Сканировать историю заново",
    "Stop": "Стоп",
    "Forget progress": "Забыть прогресс",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Открывать на Избранном",
    "Open the GIF picker on your Favorites instead of the trending categories": "Открывать выбор GIF на ваших Избранных вместо популярных категорий",
    "Gif Maker": "Создатель GIF",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: правый клик по изображению, видео или GIF в чате либо по результату в выборе GIF, чтобы сделать из него GIF с подписью или речевым пузырём, затем отправить или сохранить",
    "Gif Maker Max Width": "Максимальная предлагаемая ширина",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "Наибольшая ширина, которую создатель GIF предлагает для новой GIF (большие источники уменьшаются, вручную можно ввести до 1024)",
    "Gif Maker Max Height": "Максимальная предлагаемая высота",
    "Largest height the GIF maker proposes for a new GIF": "Наибольшая высота, которую создатель GIF предлагает для новой GIF",
    "Make GIF": "Создать GIF",
    "Edit GIF": "Изменить GIF",
    "Send": "Отправить",
    "Export": "Экспорт",
    "Generating GIF...": "Создание GIF...",
    "Captions": "Подписи",
    "None": "Нет",
    "Caption": "Подпись",
    "Bubble": "Пузырь",
    "Text": "Текст",
    "Enter caption...": "Введите подпись...",
    "Font": "Шрифт",
    "Font size": "Размер шрифта",
    "Pick a font": "Выберите шрифт",
    "Click on the preview to position the bubble tip": "Нажмите на предпросмотр, чтобы поставить кончик пузыря",
    "Tip base": "Основание кончика",
    "Dimensions": "Размеры",
    "Video load timed out": "Время загрузки видео истекло",
    "Video capture timed out": "Время захвата видео истекло",
    "Unsupported animated image format": "Неподдерживаемый формат анимированного изображения",

    // sticker import
    "Sticker Import": "Импорт стикеров",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "Стикеры WhatsApp (или любые изображения) в папку как GIF: перетащи их из WhatsApp Desktop",
    "Import stickers": "Импорт стикеров",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Перетащи сюда стикеры из WhatsApp Desktop или выбери файлы изображений. Они станут GIF в папке выбора GIF.",
    "Drop stickers here": "Перетащи стикеры сюда",
    "Choose files": "Выбрать файлы",
    "Clear": "Очистить",
    "Size": "Размер",
    "Small (160 px)": "Маленький (160 px)",
    "Medium (256 px)": "Средний (256 px)",
    "Large (512 px, as on WhatsApp)": "Большой (512 px, как в WhatsApp)",
    "Import stickers here": "Импортировать стикеры сюда",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "Сохранено GIF: $1 · сканирование истории: прочитано сообщений: $2$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "Сохранено GIF: $1 · история просканирована полностью (сообщений: $2)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "Сохранено GIF: $1 · сканирование остановлено на сообщении $2$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "Сохранено GIF: $1 · история ещё не просканирована$2"],
    [/ · error: /, " · ошибка: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "Не удалось загрузить изображение: $1"],
    [/^fetch failed: (\d+)$/, "Загрузка не удалась: $1"],
    [/^Video load failed: (.+)$/, "Не удалось загрузить видео: $1"],
    [/^Invalid video: (.+)$/, "Недопустимое видео: $1"],
    [/^Video failed while playing \((.+)\)$/, "Ошибка видео во время воспроизведения ($1)"],
    [/^(\d+) files ready$/, "Готово файлов: $1"],
    [/^Converting (\d+) of (\d+)$/, "Конвертация $1 из $2"],
    [/^Sending (\d+) of (\d+)$/, "Отправка $1 из $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "Они отправляются один раз в $1, и все там их видят. GIF в папке нужна ссылка, так она её получает: используй канал, который видишь только ты, например на своём сервере."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "Добавлено $1, уже импортировано $2, ошибок $3"],
];

export default { strings, rules } satisfies PluginStrings;
