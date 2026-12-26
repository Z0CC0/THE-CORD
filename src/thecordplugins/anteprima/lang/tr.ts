/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Turkish strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "Her DM'in altında son mesaj ve yeni mesajların metniyle Discord içinde açılır bildirim",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "DM önizlemesi",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "Direkt Mesajlar listesinde her DM ve grubun altında son mesajı ve ne zaman geldiğini göster",
    "Preview Hide Muted": "Sessizdeyse önizleme yok",
    "No preview for muted DMs and groups": "Sessize alınmış DM ve gruplar için önizleme yok",
    "Popups": "Açılır bildirimler",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "Bakmadığın bir sohbete mesaj gelince kimin ne yazdığını Discord içinde göster. Tıklayınca sohbet açılır",
    "Popup Direct Messages": "DM bildirimleri",
    "Pop-ups for direct messages": "Direkt mesajlar için bildirimler",
    "Popup Groups": "Grup bildirimleri",
    "Pop-ups for group DMs": "Grup DM'leri için bildirimler",
    "Popup Server Messages": "Sunucu mesajı bildirimleri",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "Hangi sunucu mesajlarının bildirim vereceği. Sessize alınmış bir sunucu, kategori veya kanal asla vermez; Rahatsız Etmeyin onları durdurmaz",
    "None": "Hiçbiri",
    "Following the notification setting of each server and channel": "Her sunucu ve kanalın bildirim ayarına göre",
    "Discord's setting, plus every message from a friend": "Discord'un ayarı, artı bir arkadaştan gelen her mesaj",
    "Popup Length": "Bildirim uzunluğu",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "Bildirimde gösterilen en uzun metin, karakter olarak (daha uzun mesajlar kesilir)",
    "Popup Only Focused": "Yalnızca Discord öndeyken",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Yalnızca Discord etkin pencereyken: aksi halde Windows onun yerine Discord'un kendi bildirimini gösterir, böylece aynı sohbet bir seferinde bildirim verir, sonrakinde vermez",
    "Popup Hide In Streamer Mode": "Yayıncı modunda gizle",
    "No pop-ups in Streamer Mode": "Yayıncı modunda bildirim yok",
    "Popup Ignore Users": "Bildirim gelmeyecek kullanıcılar",
    "User IDs that never get a pop-up, separated by commas": "Asla bildirim gelmeyecek kullanıcı ID'leri, virgülle ayrılmış",

    // DM list
    "You": "Sen",
    "Official Discord Message": "Resmi Discord mesajı",
    "voice message": "sesli mesaj",
    "link": "bağlantı",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "$1 üye"],
    [/^1 image$/, "1 görsel"],
    [/^(\d+) images$/, "$1 görsel"],
    [/^1 video$/, "1 video"],
    [/^(\d+) videos$/, "$1 video"],
    [/^1 file$/, "1 dosya"],
    [/^(\d+) files$/, "$1 dosya"],
    [/^1 GIF$/, "1 GIF"],
    [/^(\d+) GIFs$/, "$1 GIF"],
    [/^sticker (.+)$/, "çıkartma $1"],
];

export default { strings, rules } satisfies PluginStrings;
