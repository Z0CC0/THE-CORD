/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Polish strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "Wybór GIF-ów, który zostaje otwarty po wysłaniu i otwiera się na Ulubionych, foldery oprócz Ulubionych, zbieranie GIF-ów z wybranych kanałów, GIF-y widoczne od razu i kreator GIF-ów, który podpisuje dowolne media w czacie lub w wyborze oraz naklejki z WhatsAppa importowane jako GIF",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Nie zamykaj okna GIF-ów",
    "Keep the GIF picker open after sending a GIF": "Zostawia okno wyboru GIF-ów otwarte po wysłaniu GIF-a",
    "Close With Ctrl": "Zamykaj z Ctrl",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+kliknięcie GIF-a wysyła go i zamyka okno, jak Discord robi to normalnie",
    "Focus Chat After Send": "Fokus na czacie po wysłaniu",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "Przywraca fokus do pola czatu po wysłaniu GIF-a (wył. = fokus zostaje w wyszukiwarce GIF-ów)",
    "Fast Gifs": "Szybkie GIF-y",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "Pokazuj GIF-y od razu w niskiej jakości, a potem wyostrzaj, gdy dotrą większe wersje (wybór i czat)",
    "Fast Gifs Direct Tenor": "Szybkie GIF-y także w czacie",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "W czacie Discord ładuje GIF-y Tenor przez swoje proxy, które ma tylko dużą wersję: ładuj je bezpośrednio z Tenor (Tenor widzi twoje IP, jak już w wyborze GIF-ów)",
    "Collections": "Kolekcje",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "Foldery w oknie GIF-ów oprócz Ulubionych. Kliknij GIF-a prawym przyciskiem na czacie lub w oknie wyboru, aby dodać go do folderu",
    "Only Show Collections": "Pokazuj tylko kolekcje",
    "Show only your folders in the picker, hide Tenor's trending categories": "Pokazuje w oknie wyboru tylko twoje foldery i ukrywa popularne kategorie Tenor",
    "Prevent Duplicates": "Bez duplikatów",
    "Refuse to add the same GIF twice to a folder": "Nie pozwala dodać tego samego GIF-a dwa razy do folderu",
    "Confirm Deletions": "Potwierdzaj usuwanie",
    "Ask before deleting a folder or removing a GIF from it": "Pyta przed usunięciem folderu lub GIF-a z niego",
    "Collections Sort": "Sortowanie kolekcji",
    "How folders are sorted in the picker": "Jak sortować foldery w oknie wyboru",
    "Collections Tools": "Narzędzia kolekcji",
    "Import, export or wipe your folders": "Importuj, eksportuj lub wyczyść swoje foldery",
    "Farm Channels": "Kanały do zbierania",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "Zbieranie GIF-ów: ID kanałów do zbierania, rozdzielone przecinkami. Każdy GIF wysłany tam trafia do folderu o nazwie kanału",
    "Farm History": "Zbieraj historię",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Zbiera też wcześniejsze wiadomości z kanałów (skanuje całą historię, po ponownym uruchomieniu wznawia od miejsca zatrzymania)",
    "Farm Panel": "Panel zbierania",
    "Farming status": "Stan zbierania",

    // sort component
    "Sort by": "Sortuj według",
    "Name": "Nazwa",
    "Creation date": "Data utworzenia",
    "Last update": "Ostatnia zmiana",
    "Order": "Kolejność",
    "Ascending": "Rosnąco",
    "Descending": "Malejąco",

    // tools
    "Import folders": "Importuj foldery",
    "Export folders": "Eksportuj foldery",
    "Delete all folders": "Usuń wszystkie foldery",
    "Importing replaces all your current folders.": "Import zastępuje wszystkie obecne foldery.",
    "Import": "Importuj",
    "Cancel": "Anuluj",
    "This deletes every folder and every GIF in them.": "To usuwa wszystkie foldery i wszystkie GIF-y w nich.",
    "Delete everything": "Usuń wszystko",
    "Folders imported.": "Foldery zaimportowane.",

    // context menus
    "Add to folder": "Dodaj do folderu",
    "New folder": "Nowy folder",
    "Folder info": "Informacje o folderze",
    "Rename": "Zmień nazwę",
    "Delete folder": "Usuń folder",
    "Remove": "Usuń z folderu",
    "Info": "Informacje",
    "Copy URL": "Kopiuj URL",
    "URL copied": "Skopiowano URL",
    "Move to folder": "Przenieś do folderu",
    "Delete this folder and everything in it?": "Usunąć ten folder i całą jego zawartość?",
    "Remove this GIF from the folder?": "Usunąć tego GIF-a z folderu?",
    "Delete": "Usuń",
    "That folder already exists": "Folder o tej nazwie już istnieje",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "Nie udało się odczytać folderów GIF, więc nic nie zapisano. Uruchom Discorda ponownie.",
    "This GIF is already in the folder": "Ten GIF już jest w folderze",

    // modals
    "Folder": "Folder",
    "GIFs": "GIF-y",
    "Created": "Utworzono",
    "Last updated": "Ostatnia zmiana",
    "GIF": "GIF",
    "Added": "Dodano",
    "Width": "Szerokość",
    "Height": "Wysokość",
    "Close": "Zamknij",
    "Pick the destination folder": "Wybierz folder docelowy",
    "Folder name": "Nazwa folderu",
    "Create": "Utwórz",
    "Rename folder": "Zmień nazwę folderu",
    "New name": "Nowa nazwa",
    "Name can't be longer than 24 characters": "Nazwa nie może mieć więcej niż 24 znaki",
    "Unknown": "Nieznane",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Brak kanałów do zbierania. Wklej jedno lub więcej ID kanału w polu powyżej.",
    "Scan past": "Skanuj historię",
    "Resume": "Wznów",
    "Rescan past": "Skanuj historię ponownie",
    "Stop": "Zatrzymaj",
    "Forget progress": "Zapomnij postęp",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Otwieraj na Ulubionych",
    "Open the GIF picker on your Favorites instead of the trending categories": "Otwiera wybór GIF-ów na Twoich Ulubionych zamiast na popularnych kategoriach",
    "Gif Maker": "Kreator GIF-ów",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: kliknij prawym przyciskiem obraz, wideo lub GIF w czacie albo wynik w wyborze, aby zrobić z niego GIF z podpisem lub dymkiem, a potem wyślij lub zapisz",
    "Gif Maker Max Width": "Maksymalna proponowana szerokość",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "Największa szerokość, jaką kreator GIF-ów proponuje dla nowego GIF-a (większe źródła są zmniejszane, nadal możesz wpisać do 1024)",
    "Gif Maker Max Height": "Maksymalna proponowana wysokość",
    "Largest height the GIF maker proposes for a new GIF": "Największa wysokość, jaką kreator GIF-ów proponuje dla nowego GIF-a",
    "Make GIF": "Utwórz GIF",
    "Edit GIF": "Edytuj GIF",
    "Send": "Wyślij",
    "Export": "Eksportuj",
    "Generating GIF...": "Tworzenie GIF-a...",
    "Captions": "Podpisy",
    "None": "Brak",
    "Caption": "Podpis",
    "Bubble": "Dymek",
    "Text": "Tekst",
    "Enter caption...": "Wpisz podpis...",
    "Font": "Czcionka",
    "Font size": "Rozmiar czcionki",
    "Pick a font": "Wybierz czcionkę",
    "Click on the preview to position the bubble tip": "Kliknij podgląd, aby ustawić koniec dymka",
    "Tip base": "Podstawa końca",
    "Dimensions": "Wymiary",
    "Video load timed out": "Przekroczono czas ładowania wideo",
    "Video capture timed out": "Przekroczono czas przechwytywania wideo",
    "Unsupported animated image format": "Nieobsługiwany format animowanego obrazu",

    // sticker import
    "Sticker Import": "Import naklejek",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "Naklejki z WhatsAppa (lub dowolne obrazy) do folderu jako GIF: przeciągnij je z WhatsApp Desktop",
    "Import stickers": "Importuj naklejki",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Przeciągnij tu naklejki z WhatsApp Desktop albo wybierz pliki obrazów. Staną się GIF-ami w folderze wyboru GIF.",
    "Drop stickers here": "Upuść tu naklejki",
    "Choose files": "Wybierz pliki",
    "Clear": "Wyczyść",
    "Size": "Rozmiar",
    "Small (160 px)": "Mały (160 px)",
    "Medium (256 px)": "Średni (256 px)",
    "Large (512 px, as on WhatsApp)": "Duży (512 px, jak w WhatsAppie)",
    "Import stickers here": "Importuj naklejki tutaj",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "Zapisanych GIF-ów: $1 · skanowanie historii: przeczytanych wiadomości: $2$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "Zapisanych GIF-ów: $1 · historia przeskanowana w całości (wiadomości: $2)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "Zapisanych GIF-ów: $1 · skanowanie wstrzymane na wiadomości $2$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "Zapisanych GIF-ów: $1 · historia jeszcze nieprzeskanowana$2"],
    [/ · error: /, " · błąd: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "Nie udało się wczytać obrazu: $1"],
    [/^fetch failed: (\d+)$/, "Pobieranie nie powiodło się: $1"],
    [/^Video load failed: (.+)$/, "Nie udało się wczytać wideo: $1"],
    [/^Invalid video: (.+)$/, "Nieprawidłowe wideo: $1"],
    [/^Video failed while playing \((.+)\)$/, "Błąd wideo podczas odtwarzania ($1)"],
    [/^(\d+) files ready$/, "Gotowych plików: $1"],
    [/^Converting (\d+) of (\d+)$/, "Konwersja $1 z $2"],
    [/^Sending (\d+) of (\d+)$/, "Wysyłanie $1 z $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "Są wysyłane raz w $1 i wszyscy tam je widzą. GIF w folderze potrzebuje linku i tak go dostaje: użyj kanału, który widzisz tylko ty, np. na własnym serwerze."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "Dodano $1, już zaimportowano $2, nieudane $3"],
];

export default { strings, rules } satisfies PluginStrings;
