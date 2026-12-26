/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Russian strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Резервная копия настроек и данных в папку или git-репозиторий, а обновления Discord только после вашего подтверждения",

    // option titles and descriptions
    "Automatic backup": "Автоматическая копия",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Копирует сам: через несколько минут после изменения настройки (не чаще раза в час) и при запуске Discord, если последняя копия старая. Ничего не происходит, пока вы не выберете папку",
    "Days before a backup is old": "Через сколько дней копия считается старой",
    "When Discord starts, back up if the last backup is older than this many days": "При запуске Discord делать копию, если последняя старше этого числа дней",
    "Send to the repository": "Отправлять в репозиторий",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "После каждой копии также отправлять её в git-репозиторий (push). Выключено: копия записывается только в папке",
    "Include keys and passwords": "Включать ключи и пароли",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Сохранять также ключи и пароли других сервисов, которые хранятся в настройках плагинов (например, ключ DeepL). Внимание: тогда они окажутся в удалённом репозитории, и любой, кто может его читать, сможет ими воспользоваться. Выключено: они не попадают в копию, а при восстановлении остаются те, что уже есть на ПК",
    "Include large data": "Включать большие данные",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Сохранять также данные больше указанного ниже предела (например, много сохранённых изображений)",
    "Size limit of a data entry (MB)": "Предел размера одной записи данных (МБ)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "Данные больше этого размера не попадают в копию, если не включена опция выше. GitHub не принимает файлы больше 100 МБ",
    "Include Rivela's logs": "Включать журналы Rivela",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Сохранять также сообщения и события, записанные плагином Rivela. Это личная переписка, и она может быть большой. Сохранённые им файлы вложений никогда не включаются",

    // panel
    "Backup": "Резервная копия",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Сохраняет, какие плагины включены, все настройки, ваш QuickCSS, файлы тем и данные плагинов (папки GIF и тому подобное) в выбранную вами папку и, при желании, в git-репозиторий. После переустановки вы снова выбираете эту папку или скачиваете репозиторий и восстанавливаете.",
    "Folder": "Папка",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Папка ещё не выбрана. Ничего не копируется, пока вы её не выберете.",
    "Choose folder": "Выбрать папку",
    "Open folder": "Открыть папку",
    "Stop using this folder": "Больше не использовать эту папку",
    "Git repository (optional)": "Git-репозиторий (необязательно)",
    "Save address": "Сохранить адрес",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Используйте приватный репозиторий: публичный показал бы ваши настройки кому угодно. Входом занимается сам git, с тем, что уже настроено на этом ПК: THE CORD никогда не спрашивает пароль.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "Git не найден на этом ПК. Установите его с git-scm.com, чтобы использовать репозиторий. Папка работает и без него.",
    "This folder is a git repository.": "Эта папка является git-репозиторием.",
    "Last backup": "Последняя копия",
    "No backup yet.": "Копий пока нет.",
    "The last backup failed.": "Последняя копия не удалась.",
    "Automatic": "Автоматически",
    "Nothing had changed since the backup before it.": "С предыдущей копии ничего не изменилось.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "Git не найден на этом ПК, поэтому ничего не записано и не отправлено. Файлы в папке всё равно являются полной копией.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "Git не ответил вовремя: возможно, он ждёт, что вы войдёте. Откройте терминал в папке и один раз выполните \"git push\". Файлы в папке всё равно являются полной копией.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "Отправка в репозиторий не удалась. Файлы в папке всё равно являются полной копией. Вот что сообщил git:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "Git не смог получить последнюю версию из репозитория. Ничего не изменено. Вот что сообщил git:",
    "Git could not download the repository. This is what git said:": "Git не смог скачать репозиторий. Вот что сообщил git:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "Git не смог записать копию. Файлы в папке всё равно являются полной копией. Вот что сообщил git:",
    "Sent to the repository.": "Отправлено в репозиторий.",
    "The repository already had everything.": "В репозитории уже всё было.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Записано в репозитории на этом ПК, не отправлено: отправка выключена.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Записано в репозитории на этом ПК. У него пока нет адреса для отправки.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Другое копирование или восстановление ещё выполняется. Повторите через минуту.",
    "Choose the backup folder first.": "Сначала выберите папку для копий.",
    "The backup could not be written.": "Не удалось записать копию.",
    "OK": "ОК",

    // restore
    "Written on": "Записана",
    "THE CORD version": "Версия THE CORD",
    "Plugins with settings": "Плагины с настройками",
    "Plugins switched on": "Включённые плагины",
    "Data entries": "Записи данных",
    "Theme files": "Файлы тем",
    "Messages of Rivela's log": "Сообщения из журнала Rivela",
    "What will be replaced": "Что будет заменено",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "Все настройки THE CORD и его плагинов, а также ваш QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "Записи данных из копии. Записи, которые есть на этом ПК, но отсутствуют в копии, остаются как есть.",
    "Theme files with the same name.": "Файлы тем с тем же именем.",
    "Rivela's messages are added to its log: none is deleted.": "Сообщения Rivela добавляются в его журнал: ни одно не удаляется.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Эта копия содержит ключи и пароли других сервисов: они заменят те, что есть на этом ПК.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "Ключей и паролей других сервисов в этой копии нет: остаются те, что есть на этом ПК.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Сначала сохраняется копия того, что заменяется, чтобы восстановление можно было отменить.",
    "Restore": "Восстановить",
    "There is no saved copy to go back to.": "Нет сохранённой копии, к которой можно вернуться.",
    "There is no backup in this folder.": "В этой папке нет резервной копии.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "Не удаётся прочитать список файлов копии (manifest.json). Ничего не изменено.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Эта копия записана более новой версией THE CORD. Сначала обновите THE CORD, затем восстанавливайте. Ничего не изменено.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Некоторые файлы копии отсутствуют или были изменены после записи, поэтому она не восстановлена. Ничего не изменено.",
    "Restored, but some entries could not be put back": "Восстановлено, но некоторые записи вернуть не удалось",
    "Restore complete": "Восстановление завершено",
    "Keys and passwords kept from this PC": "Ключи и пароли, оставленные с этого ПК",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Перезапустите Discord сейчас: до этого работающие плагины могут записать свои старые данные поверх восстановленных.",
    "Restart now": "Перезапустить сейчас",
    "Later": "Позже",
    "Go back to the copy saved before the last restore?": "Вернуться к копии, сохранённой перед последним восстановлением?",
    "Restore this backup?": "Восстановить эту копию?",
    "Cancel": "Отмена",
    "Restoring...": "Восстановление...",
    "Restore failed": "Восстановление не удалось",
    "The restore stopped before it was complete.": "Восстановление остановилось, не завершившись.",

    // restore from a git address
    "Git could not download the repository.": "Git не смог скачать репозиторий.",
    "That folder already has files in it. Choose an empty folder.": "В этой папке уже есть файлы. Выберите пустую папку.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "Эта папка находится внутри папки данных THE CORD, которую может стереть переустановка. Выберите другую.",
    "The repository could not be downloaded.": "Не удалось скачать репозиторий.",
    "Restore from a git address": "Восстановить по git-адресу",
    "Choose folder and download": "Выбрать папку и скачать",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Введите адрес репозитория, в котором лежит ваша копия. Затем выберите пустую папку: репозиторий будет скачан туда, и эта папка станет вашей папкой для копий.",
    "Downloading the repository...": "Скачивание репозитория...",

    // panel: progress and results
    "Loading...": "Загрузка...",
    "Something went wrong.": "Что-то пошло не так.",
    "Waiting for you to choose a folder...": "Ожидание выбора папки...",
    "The folder could not be used.": "Не удалось использовать папку.",
    "Saving the address...": "Сохранение адреса...",
    "Address saved.": "Адрес сохранён.",
    "Address removed.": "Адрес удалён.",
    "Backing up...": "Создание копии...",
    "The backup is in the folder, but git had a problem: see the panel.": "Копия лежит в папке, но у git возникла проблема: смотрите панель.",
    "Nothing had changed since the last backup.": "С последней копии ничего не изменилось.",
    "Backup done.": "Копия готова.",
    "Checking the backup...": "Проверка копии...",
    "Asking git for the latest version...": "Запрос последней версии у git...",
    "Git could not get the latest version from the repository.": "Git не смог получить последнюю версию из репозитория.",
    "Saving...": "Сохранение...",
    "Back up now": "Создать копию сейчас",
    "Restore from the folder": "Восстановить из папки",
    "Pull and restore": "Получить последнюю версию и восстановить",
    "Undo the last restore": "Отменить последнее восстановление",
    "The backup writes files and runs git, so it only works in the desktop app.": "Резервное копирование записывает файлы и запускает git, поэтому работает только в настольном приложении.",

    // repository address problems
    "Type the address of the repository first.": "Сначала введите адрес репозитория.",
    "The address is too long.": "Адрес слишком длинный.",
    "The address cannot start with a dash.": "Адрес не может начинаться с дефиса.",
    "The address cannot contain spaces.": "Адрес не может содержать пробелы.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Принимаются только адреса, которые начинаются с https:// или имеют вид git@host:путь.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "Адрес содержит имя пользователя, пароль или токен: уберите их. Git входит сам, с тем, что уже настроено на этом ПК.",
    "The server name in the address is not valid.": "Имя сервера в адресе недопустимо.",
    "The part of the address after the server name is not valid.": "Часть адреса после имени сервера недопустима.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "Автоматическая копия не удалась. Откройте настройки плагина Sistema, чтобы узнать причину.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "Файлов: $1, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "Записей данных пропущено: $1 (слишком большие, личные или несохраняемые). Список в manifest.json."],
];

export default { strings, rules } satisfies PluginStrings;
