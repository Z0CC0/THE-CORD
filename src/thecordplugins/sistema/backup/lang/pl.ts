/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Polish strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Kopia zapasowa ustawień i danych w folderze lub repozytorium git oraz aktualizacje Discorda dopiero po twoim potwierdzeniu",

    // option titles and descriptions
    "Automatic backup": "Automatyczna kopia",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Tworzy kopię samodzielnie: kilka minut po zmianie ustawienia (najwyżej raz na godzinę) oraz przy starcie Discorda, jeśli ostatnia kopia jest stara. Nic się nie dzieje, dopóki nie wybierzesz folderu",
    "Days before a backup is old": "Po ilu dniach kopia jest stara",
    "When Discord starts, back up if the last backup is older than this many days": "Przy starcie Discorda utwórz kopię, jeśli ostatnia jest starsza niż tyle dni",
    "Send to the repository": "Wysyłaj do repozytorium",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "Po każdej kopii wyślij ją też do repozytorium git (push). Wyłączone: kopia jest tylko zapisywana w folderze",
    "Include keys and passwords": "Dołącz klucze i hasła",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Zapisuj też klucze i hasła do innych usług przechowywane w opcjach wtyczek (na przykład klucz DeepL). Uwaga: zdalne repozytorium będzie je wtedy zawierać, a każdy, kto może je czytać, może ich użyć. Wyłączone: zostają poza kopią, a przywracanie zachowuje te, które już są na komputerze",
    "Include large data": "Dołącz duże dane",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Zapisuj też dane większe niż limit poniżej (na przykład wiele zapisanych obrazów)",
    "Size limit of a data entry (MB)": "Limit rozmiaru jednego wpisu danych (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "Większe dane są pomijane, chyba że opcja powyżej jest włączona. GitHub odrzuca pliki powyżej 100 MB",
    "Include Rivela's logs": "Dołącz dzienniki Riveli",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Zapisuj też wiadomości i zdarzenia zarejestrowane przez wtyczkę Rivela. To prywatne rozmowy i mogą zajmować dużo miejsca. Zapisane przez nią pliki załączników nigdy nie są dołączane",

    // panel
    "Backup": "Kopia zapasowa",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Zapisuje, które wtyczki są włączone, wszystkie opcje, twój QuickCSS, pliki motywów i dane wtyczek (foldery GIF-ów i podobne) w wybranym przez ciebie folderze oraz, jeśli chcesz, w repozytorium git. Po ponownej instalacji wybierasz ten folder jeszcze raz albo pobierasz repozytorium i przywracasz.",
    "Folder": "Folder",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Nie wybrano jeszcze folderu. Nic nie jest zapisywane, dopóki go nie wybierzesz.",
    "Choose folder": "Wybierz folder",
    "Open folder": "Otwórz folder",
    "Stop using this folder": "Przestań używać tego folderu",
    "Git repository (optional)": "Repozytorium git (opcjonalnie)",
    "Save address": "Zapisz adres",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Użyj prywatnego repozytorium: publiczne pokazałoby twoje ustawienia każdemu. Logowaniem zajmuje się sam git, korzystając z tego, co jest już skonfigurowane na tym komputerze: THE CORD nigdy nie prosi o hasło.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "Nie znaleziono gita na tym komputerze. Zainstaluj go z git-scm.com, aby korzystać z repozytorium. Folder działa bez niego.",
    "This folder is a git repository.": "Ten folder jest repozytorium git.",
    "Last backup": "Ostatnia kopia",
    "No backup yet.": "Nie ma jeszcze żadnej kopii.",
    "The last backup failed.": "Ostatnia kopia się nie powiodła.",
    "Automatic": "Automatyczna",
    "Nothing had changed since the backup before it.": "Od poprzedniej kopii nic się nie zmieniło.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "Nie znaleziono gita na tym komputerze, więc niczego nie zapisano ani nie wysłano. Pliki w folderze i tak są pełną kopią.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "Git nie odpowiedział na czas: być może czeka, aż się zalogujesz. Otwórz terminal w folderze i uruchom raz \"git push\". Pliki w folderze i tak są pełną kopią.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "Wysyłanie do repozytorium się nie powiodło. Pliki w folderze i tak są pełną kopią. Oto, co powiedział git:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "Git nie mógł pobrać najnowszej wersji z repozytorium. Nic nie zostało zmienione. Oto, co powiedział git:",
    "Git could not download the repository. This is what git said:": "Git nie mógł pobrać repozytorium. Oto, co powiedział git:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "Git nie mógł zapisać kopii. Pliki w folderze i tak są pełną kopią. Oto, co powiedział git:",
    "Sent to the repository.": "Wysłano do repozytorium.",
    "The repository already had everything.": "Repozytorium miało już wszystko.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Zapisano w repozytorium na tym komputerze, nie wysłano: wysyłanie jest wyłączone.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Zapisano w repozytorium na tym komputerze. Nie ma ono jeszcze adresu, na który można wysyłać.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Inna kopia lub przywracanie nadal trwa. Spróbuj ponownie za chwilę.",
    "Choose the backup folder first.": "Najpierw wybierz folder kopii.",
    "The backup could not be written.": "Nie udało się zapisać kopii.",
    "OK": "OK",

    // restore
    "Written on": "Zapisano",
    "THE CORD version": "Wersja THE CORD",
    "Plugins with settings": "Wtyczki z ustawieniami",
    "Plugins switched on": "Włączone wtyczki",
    "Data entries": "Wpisy danych",
    "Theme files": "Pliki motywów",
    "Messages of Rivela's log": "Wiadomości z dziennika Riveli",
    "What will be replaced": "Co zostanie zastąpione",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "Wszystkie ustawienia THE CORD i jego wtyczek oraz twój QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "Wpisy danych z kopii. Wpisy, które są na tym komputerze, ale nie ma ich w kopii, pozostają bez zmian.",
    "Theme files with the same name.": "Pliki motywów o tej samej nazwie.",
    "Rivela's messages are added to its log: none is deleted.": "Wiadomości Riveli są dodawane do jej dziennika: żadna nie jest usuwana.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Ta kopia zawiera klucze i hasła do innych usług: zastąpią te na tym komputerze.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "Kluczy i haseł do innych usług nie ma w tej kopii: te na tym komputerze zostają zachowane.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Najpierw zapisywana jest kopia tego, co zostanie zastąpione, więc możesz cofnąć przywracanie.",
    "Restore": "Przywróć",
    "There is no saved copy to go back to.": "Nie ma zapisanej kopii, do której można wrócić.",
    "There is no backup in this folder.": "W tym folderze nie ma kopii zapasowej.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "Nie można odczytać listy plików kopii (manifest.json). Nic nie zostało zmienione.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Ta kopia została zapisana przez nowszą wersję THE CORD. Najpierw zaktualizuj THE CORD, potem przywracaj. Nic nie zostało zmienione.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Niektórych plików kopii brakuje albo zostały zmienione po jej zapisaniu, więc nie została przywrócona. Nic nie zostało zmienione.",
    "Restored, but some entries could not be put back": "Przywrócono, ale niektórych wpisów nie udało się odtworzyć",
    "Restore complete": "Przywracanie zakończone",
    "Keys and passwords kept from this PC": "Klucze i hasła zachowane z tego komputera",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Uruchom Discorda ponownie teraz: do tego czasu działające wtyczki mogą zapisać swoje stare dane na przywróconych.",
    "Restart now": "Uruchom ponownie teraz",
    "Later": "Później",
    "Go back to the copy saved before the last restore?": "Wrócić do kopii zapisanej przed ostatnim przywracaniem?",
    "Restore this backup?": "Przywrócić tę kopię?",
    "Cancel": "Anuluj",
    "Restoring...": "Przywracanie...",
    "Restore failed": "Przywracanie się nie powiodło",
    "The restore stopped before it was complete.": "Przywracanie zatrzymało się przed końcem.",

    // restore from a git address
    "Git could not download the repository.": "Git nie mógł pobrać repozytorium.",
    "That folder already has files in it. Choose an empty folder.": "Ten folder zawiera już pliki. Wybierz pusty folder.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "Ten folder znajduje się w folderze danych THE CORD, który ponowna instalacja może wyczyścić. Wybierz inny.",
    "The repository could not be downloaded.": "Nie udało się pobrać repozytorium.",
    "Restore from a git address": "Przywróć z adresu git",
    "Choose folder and download": "Wybierz folder i pobierz",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Wpisz adres repozytorium, które zawiera twoją kopię. Następnie wybierasz pusty folder: repozytorium zostanie tam pobrane, a ten folder stanie się twoim folderem kopii.",
    "Downloading the repository...": "Pobieranie repozytorium...",

    // panel: progress and results
    "Loading...": "Wczytywanie...",
    "Something went wrong.": "Coś poszło nie tak.",
    "Waiting for you to choose a folder...": "Czekam, aż wybierzesz folder...",
    "The folder could not be used.": "Nie udało się użyć folderu.",
    "Saving the address...": "Zapisywanie adresu...",
    "Address saved.": "Adres zapisany.",
    "Address removed.": "Adres usunięty.",
    "Backing up...": "Tworzenie kopii...",
    "The backup is in the folder, but git had a problem: see the panel.": "Kopia jest w folderze, ale git miał problem: zobacz panel.",
    "Nothing had changed since the last backup.": "Od ostatniej kopii nic się nie zmieniło.",
    "Backup done.": "Kopia gotowa.",
    "Checking the backup...": "Sprawdzanie kopii...",
    "Asking git for the latest version...": "Pobieranie najnowszej wersji przez git...",
    "Git could not get the latest version from the repository.": "Git nie mógł pobrać najnowszej wersji z repozytorium.",
    "Saving...": "Zapisywanie...",
    "Back up now": "Utwórz kopię teraz",
    "Restore from the folder": "Przywróć z folderu",
    "Pull and restore": "Pobierz najnowszą wersję i przywróć",
    "Undo the last restore": "Cofnij ostatnie przywracanie",
    "The backup writes files and runs git, so it only works in the desktop app.": "Kopia zapisuje pliki i uruchamia gita, więc działa tylko w aplikacji na komputer.",

    // repository address problems
    "Type the address of the repository first.": "Najpierw wpisz adres repozytorium.",
    "The address is too long.": "Adres jest za długi.",
    "The address cannot start with a dash.": "Adres nie może zaczynać się od myślnika.",
    "The address cannot contain spaces.": "Adres nie może zawierać spacji.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Akceptowane są tylko adresy zaczynające się od https:// albo w postaci git@host:ścieżka.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "Adres zawiera nazwę użytkownika, hasło lub token: usuń je. Git loguje się sam, korzystając z tego, co jest już skonfigurowane na tym komputerze.",
    "The server name in the address is not valid.": "Nazwa serwera w adresie jest nieprawidłowa.",
    "The part of the address after the server name is not valid.": "Część adresu po nazwie serwera jest nieprawidłowa.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "Automatyczna kopia się nie powiodła. Otwórz ustawienia wtyczki Sistema, aby zobaczyć dlaczego.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "Pliki: $1, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "Pominięte wpisy danych: $1 (za duże, prywatne lub niemożliwe do zapisania). Lista jest w manifest.json."],
];

export default { strings, rules } satisfies PluginStrings;
