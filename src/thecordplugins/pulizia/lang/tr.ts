/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Turkish strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Nitro'su olmayanlar için Discord'un reklamlarını gizler: her şeyden önce Görevler, sonra Nitro ve Mağaza teklifleri ve istersen takviye ve uygulama tanıtımları. Yalnızca gizler: hiçbir şeyin kilidi açılmaz, hiçbir şey taklit edilmez",

    // option titles (generated from the option keys) and descriptions
    "Quests": "Görevler",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "Görevler: doğrudan mesajlardaki Görevler sekmesi, kullanıcı panelinin üstündeki görev çubuğu, Şu An Aktif'teki ve üye listesindeki görevler, Keşfet'teki Görevler sekmesi, sohbetteki görev yerleştirmeleri, görev açılır pencereleri, rozetleri ve bildirimleri. Discord sunucularından görev istemeyi bırakır",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: doğrudan mesajlardaki Nitro sekmesi, mesaj kutusundaki hediye düğmesi, üst çubuktaki Nitro teklifleri, denemeleri ve hatırlatmaları, Nitro açılır pencereleri, rozetleri ve duyuru pencereleri, ayarlardaki Nitro satırı",
    "Shop": "Mağaza",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "Mağaza: doğrudan mesajlardaki Mağaza sekmesi, kullanıcı panelinin üstündeki oyun teklifi kartı, mağaza açılır pencereleri ve rozetleri",
    "Locked Emojis": "Kilitli Emojiler",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "Emoji seçicide, emojileri yalnızca Nitro ile kullanılabilen diğer sunucuların kategorilerini gösterme",
    "Server Boosts": "Sunucu Takviyeleri",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "Sunucu takviyeleri: kanal listesinin üstündeki takviye ilerleme çubuğu, takviye açılır pencereleri, ayarlardaki Sunucu Takviyesi satırı. Sunucu ayarlarına dokunulmaz",
    "Apps And Activities": "Uygulamalar ve Etkinlikler",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "Uygulamalar ve etkinlikler: mesaj kutusundaki uygulamalar düğmesi ve uygulama ile etkinlik tanıtan açılır pencereler. Eğik çizgi komutları çalışmaya devam eder",
    "Other Notices": "Diğer Bildirimler",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "Diğer bildirimler: uygulamayı indirmeni, Spotify veya YouTube bağlamanı ya da bir ankete katılmanı isteyen çubuklar ve oyun hesaplarını bağlama önerileri"
};

export default { strings } satisfies PluginStrings;
