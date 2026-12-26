/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Turkish strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "Konuşurken Spotify çalmaya devam eder, sol alttaki oynatıcıyla geçebilir, duraklatabilir ve sarabilirsin",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify durmasın",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "Ses kanalında 30 saniyeden uzun konuştuğunda Spotify'ı duraklatma",
    "Keep Spotify Activity On Idle": "Boştayken Spotify etkinliği",
    "Keep showing what you listen to in your status while you are idle": "Boştayken de durumunda ne dinlediğini göstermeye devam et",
    "Player": "Oynatıcı",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "Sol alttaki hesap panelinin üstünde Spotify oynatıcısı (Discord Bağlantılar'da Spotify bağlı olmalı)",
    "Hover Controls": "Üzerine gelince kontroller",
    "Show the player buttons only when the mouse is over it": "Oynatıcı düğmelerini yalnızca fare üzerindeyken göster",
    "Match Background": "Arka plan temayla aynı",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "Oynatıcıyı arkasındaki arka planla kaynaştırır ve en iyi kontrast için metni ve simgeleri siyah ya da beyaza çevirir",
    "Media Keys Fallback": "Yedek medya tuşları",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Spotify Premium yoksa oynat, duraklat, sonraki ve önceki medya tuşu olarak gönderilir (ses, sarma, karıştırma ve tekrar Premium ister)",
    "Previous Button Restarts Track": "Önceki parçayı baştan başlatır",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "Parça 3 saniyeden uzun çalıyorsa önceki tuşu onu baştan başlatır",
    "Use Spotify Uris": "Spotify uygulamasında aç",
    "Open links in the Spotify app instead of the browser": "Bağlantıları tarayıcı yerine Spotify uygulamasında aç",

    // player
    "Copy Song Name": "Şarkı adını kopyala",
    "Copy Song Link": "Şarkı bağlantısını kopyala",
    "Open Song in Spotify": "Şarkıyı Spotify'da aç",
    "Copy Artist Name": "Sanatçı adını kopyala",
    "Copy Artist Link": "Sanatçı bağlantısını kopyala",
    "Open Artist in Spotify": "Sanatçıyı Spotify'da aç",
    "Copy Album Name": "Albüm adını kopyala",
    "Copy Album Link": "Albüm bağlantısını kopyala",
    "Open Album in Spotify": "Albümü Spotify'da aç",
    "Open Album": "Albümü aç",
    "View Album Cover": "Albüm kapağını gör",
    "Volume": "Ses",
    "by": "—",
    "on": "albüm",
    "Failed to render Spotify Modal :(": "Spotify oynatıcısı gösterilemedi :(",
    "Check the console for errors": "Hataları konsolda kontrol et",
};

export default { strings } satisfies PluginStrings;
