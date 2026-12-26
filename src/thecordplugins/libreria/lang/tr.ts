/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Turkish strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "Sohbetlerinden geçen her resim, video, GIF, dosya ve bağlantı için tek bir yer: tüm sohbetleri kapsayan, kişi, sohbet, tarih ve metne göre filtrelenen bir galeri. Her şey bu bilgisayarda kalır",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "Direkt mesajlar",
    "Collect from direct messages and group chats": "Direkt mesajlardan ve grup sohbetlerinden topla",
    "Servers": "Sunucular",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "Sunuculardan topla. Sunucuların canlı trafiği çok büyüktür: varsayılan olarak yalnızca açtığın kanallar okunur",
    "Only the channels I open": "Yalnızca açtığım kanallar",
    "Every channel, as messages arrive": "Her kanal, mesajlar geldikçe",
    "Never": "Asla",
    "Age Restricted": "Yaş sınırlı kanallar",
    "Collect from age-restricted (NSFW) channels too": "Yaş sınırlı (NSFW) kanallardan da topla",
    "Max Items": "En fazla öğe sayısı",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "Saklanan en fazla öğe sayısı: aşılınca en eskiler atılır (0 = sınır yok). 50000 öğe birkaç on megabayt yer tutar",
    "Max Age Days": "En fazla yaş (gün)",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "Bu kadar günden eski mesajların öğelerini at (0 = yaşı ne olursa olsun sakla)",
    "Renew Links": "Bağlantıları yenile",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "Kitaplıkta ekranda olanların süresi dolmuş Discord bağlantılarını yenile (Discord'a en fazla birkaç saniyede bir istek, kitaplık kapalıyken hiç)",
    "Toolbar Button": "Çubuktaki düğme",
    "Library button in the title bar, next to the inbox": "Başlık çubuğunda, gelen kutusunun yanında kitaplık düğmesi",
    "Storage": "Depolama",
    "What the library holds": "Kitaplıkta ne var",

    // settings panel
    "Counting…": "Sayılıyor…",
    "Open library": "Kitaplığı aç",
    "Count again": "Yeniden say",
    "Collect everywhere again": "Yeniden her yerde topla",
    "Forget everything": "Her şeyi unut",

    // confirmations
    "Forget everything?": "Her şey unutulsun mu?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "Kitaplıktaki her öğe bu bilgisayardan kaldırılır. Discord'daki mesajlara dokunulmaz.",
    "Cancel": "İptal",
    "Forget this chat?": "Bu sohbet unutulsun mu?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "Bu sohbetten toplanan her öğe bu bilgisayardan kaldırılır. Discord'daki mesajlara dokunulmaz.",
    "Forget this chat": "Bu sohbeti unut",

    // channel and user menus
    "Library of this chat": "Bu sohbetin kitaplığı",
    "Library of this person": "Bu kişinin kitaplığı",
    "Do not collect here": "Burada toplama",
    "Chat forgotten": "Sohbet unutuldu",

    // item menu
    "Open": "Aç",
    "Jump to message": "Mesaja git",
    "Copy link": "Bağlantıyı kopyala",
    "Download": "İndir",
    "Only this person": "Yalnızca bu kişi",
    "Only this chat": "Yalnızca bu sohbet",
    "Forget this item": "Bu öğeyi unut",
    "Download failed: opening the link in the browser instead": "İndirme başarısız: bağlantı tarayıcıda açılıyor",

    // the window
    "Library": "Kitaplık",
    "Media": "Medya",
    "Links": "Bağlantılar",
    "Files": "Dosyalar",
    "Anyone": "Herkes",
    "Everywhere": "Her yer",
    "From": "Başlangıç",
    "To": "Bitiş",
    "By size": "Boyuta göre",
    "By date": "Tarihe göre",
    "Largest first": "Önce en büyükler",
    "Smallest first": "Önce en küçükler",
    "Newest first": "Önce en yeniler",
    "Oldest first": "Önce en eskiler",
    "Loading…": "Yükleniyor…",
    "Nothing matches these filters": "Bu filtrelere uyan bir şey yok",
    "Nothing here yet": "Burada henüz bir şey yok",
    "Items appear as messages arrive and as you open chats.": "Mesajlar geldikçe ve sohbetleri açtıkça öğeler belirir.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord süresi dolmuş bağlantıları yenilemeyi reddetti: birkaç dakika duraklatıldı",
    "New items: refresh": "Yeni öğeler: yenile",
    "Type to narrow the list": "Listeyi daraltmak için yaz",
    "Nothing found": "Hiçbir şey bulunamadı",
    "Server": "Sunucu",
    "Direct messages": "Direkt mesajlar",
    "Unknown": "Bilinmiyor",
    "Video": "Video",
    "Deleted": "Silindi",
    "Forwarded": "İletildi",
    "Preview": "Önizleme",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 öğe, bu bilgisayarda yaklaşık $2"],
    [/^Not collecting in (\d+) chats$/, "$1 sohbette toplanmıyor"],
    [/^([\d.,'\s]+) items$/, "$1 öğe"],
    [/^([\d.,'\s]+) found so far$/, "Şimdiye kadar $1 bulundu"],
    [/^([\d.,'\s]+) found$/, "$1 bulundu"],
];

export default { strings, rules } satisfies PluginStrings;
