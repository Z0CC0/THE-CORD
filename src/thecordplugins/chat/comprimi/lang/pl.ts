/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Polish strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Zmniejszaj pliki",
    "Compress Without Asking": "Zmniejszaj bez pytania",
    "Compress Limit": "Limit dla zmniejszania",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Gdy obraz lub film przekracza limit wysyłania, zaproponuj zmniejszenie go tak, żeby się zmieścił. Nic nie jest wysyłane: mniejszy plik trafia do pola wiadomości",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Zmniejszaj pliki ponad limit od razu, bez pytania (okno i tak pokazuje postęp i można je anulować)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Limit wysyłania w MB, do którego zmniejszać pliki. 0 = ten, który Discord daje ci tutaj (z Nitro i ulepszeniami serwera), albo 10 MB, gdy nie da się go odczytać",

    // the window
    "Shrink to fit": "Zmniejsz, żeby się zmieściło",
    "Shrink": "Zmniejsz",
    "Cancel": "Anuluj",
    "Close": "Zamknij",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Nie udało się odczytać limitu Discorda, więc przyjęto 10 MB. Inny możesz ustawić w opcjach wtyczki Chat.",
    "Reading the file…": "Odczytywanie pliku…",
    "Waiting for its turn": "Czeka na swoją kolej",
    "In the message box": "W polu wiadomości",
    "Quality: high": "Jakość: wysoka",
    "Quality: good": "Jakość: dobra",
    "Quality: fair": "Jakość: przeciętna",
    "Quality: low": "Jakość: niska",
    "Stays a JPEG, as sharp as fits": "Zostaje JPEG-iem, tak ostrym, jak pozwala limit",
    "Becomes a WebP, as sharp as fits": "Staje się WebP, tak ostrym, jak pozwala limit",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "Animowanych GIF-ów nie da się zmniejszyć",
    "Animated images cannot be shrunk": "Animowanych obrazów nie da się zmniejszyć",
    "This kind of file cannot be shrunk": "Tego rodzaju pliku nie da się zmniejszyć",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "Dźwięk jest w formacie, którego nie da się tu zdekodować: kopia będzie niema",
    "The sound could not be encoded here: the copy is silent": "Dźwięku nie udało się tu zakodować: kopia jest niema",
    "The chat this file was for is gone": "Czatu, do którego miał trafić ten plik, już nie ma",
    "Something went wrong while shrinking this file": "Coś poszło nie tak przy zmniejszaniu tego pliku",
    "This image cannot be encoded here": "Tego obrazu nie da się tu zakodować",
    "This image cannot be read here": "Tego obrazu nie da się tu odczytać",
    "This image could not be brought under the limit": "Nie udało się zmieścić tego obrazu w limicie",
    "This file has no video that can be read here": "W tym pliku nie ma filmu, który da się tu odczytać",
    "This video's format cannot be decoded here": "Formatu tego filmu nie da się tu zdekodować",
    "This video cannot be read here": "Tego filmu nie da się tu odczytać",
    "No video encoder is available here": "Nie ma tu dostępnego kodera wideo",
    "This video cannot be converted here": "Tego filmu nie da się tu przekonwertować",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "Animowanych GIF-ów nie da się zmniejszyć do limitu wysyłania",
    "Only images and videos can be shrunk to fit the upload limit": "Do limitu wysyłania da się zmniejszyć tylko obrazy i filmy",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Ponad tutejszy limit wysyłania ($1). Mniejsze kopie trafiają do pola wiadomości: nic nie jest wysyłane."],
    [/^(.+) → about (.+)$/, "$1 → około $2"],
    [/^(.+) → at most (.+)$/, "$1 → najwyżej $2"],
    [/^Quality: (\d+)%$/, "Jakość: $1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Za długi, żeby się zmieścić: $1 w $2 zostawia $3 kb/s, a kopia nadająca się do oglądania potrzebuje $4 kb/s. Zmieściłoby się około $5 tego filmu."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "Kopia wyszła $1, ponad limit, a mniejsza nie nadawałaby się do oglądania"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "Pierwsza kopia wyszła $1: jeszcze jedna próba, mniejsza"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "Po dwóch próbach nadal $1, ponad limit $2"],
    [/^Shrunk from (.+) to (.+)$/, "Zmniejszono z $1 do $2"],
];

export default { strings, rules } satisfies PluginStrings;
