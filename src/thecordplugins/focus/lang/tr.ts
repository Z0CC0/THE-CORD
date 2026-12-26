/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Turkish strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "Açıkken seçtiğin sohbetleri sessiz tutan bildirim profilleri ve döndüğünde kaçırdıklarının özeti",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Focus profilleri: bir profil açıkken listelediği sohbetler bildirim, ses ve açılır pencere vermez. Okunmadı işaretleri ve bahsetme rozetleri kalır, aramalar yine çalar",
    "Focus Keybind": "Focus kısayolu",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Focus'u kapatan ya da son kullanılan profille yeniden açan kısayol, örneğin Alt+F veya Ctrl+Shift+M. Boş bırakırsan yok",
    "Recap": "Özet",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "Özet: döndüğünde küçük bir bildirim, kaçırdıklarını gösteren bir panel önerir (bahsetmeler ve yanıtlar, okunmamış direkt mesajlar, her zaman geçen kişiler, en hareketli konuşmalar, Focus'un susturdukları)",
    "Recap Threshold": "Özet eşiği",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "Özet önerilmeden önce uzak kalınan dakika (Discord önde değilken ya da bilgisayar boştayken)",
    "At least 1 minute": "En az 1 dakika",
    "Recap On Start": "Başlangıçta özet",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Discord başladığında da özet öner. Discord'un kapalı olduğu süre için yalnızca sayılar vardır, mesajlar yoktur",
    "Recap Keybind": "Özet kısayolu",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "Özeti açan kısayol, örneğin Alt+R. Boş bırakırsan yok",
    "Open the recap of what you missed": "Kaçırdıklarının özetini aç",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus kapalı",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus açık: İş",
    "Focus on: Game": "Focus açık: Oyun",
    "Focus on: Night": "Focus açık: Gece",
    "Off": "Kapalı",
    "Open recap": "Özeti aç",
    "Edit profiles": "Profilleri düzenle",
    "silenced": "susturuldu",
    "Work": "İş",
    "Game": "Oyun",
    "Night": "Gece",

    // recap panel
    "Since": "Başlangıç:",
    "Close": "Kapat",
    "Nothing new.": "Yeni bir şey yok.",
    "Mentions and replies": "Bahsetmeler ve yanıtlar",
    "Other mentions Discord counts, without the message": "Discord'un saydığı diğer bahsetmeler, mesaj olmadan",
    "mentions": "bahsetme",
    "Direct messages and groups": "Direkt mesajlar ve gruplar",
    "People who always get through": "Her zaman geçen kişiler",
    "Liveliest conversations": "En hareketli konuşmalar",
    "messages": "mesaj",
    "message": "mesaj",
    "reactions": "tepki",
    "Unread": "Okunmadı",
    "Unread channels, counted by Discord": "Okunmamış kanallar, Discord'un sayımıyla",
    "unread": "okunmamış",
    "Silenced by Focus": "Focus'un susturdukları",
    "still on": "hâlâ açık",
    "For the time Discord was closed there are only counts, not messages.": "Discord'un kapalı olduğu süre için yalnızca sayılar vardır, mesajlar yoktur.",
    "No text (attachment or embed)": "Metin yok (ek veya gömülü içerik)",

    // profiles in the settings
    "Focus profiles": "Focus profilleri",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "Aynı anda bir profil açık olur ya da hiçbiri. Sunucu listesinin üstündeki yuvarlak düğmeden, kısayolla değiştir ya da zamanlamaya bırak.",
    "On": "Açık",
    "Scheduled": "Zamanlı",
    "Turn on": "Aç",
    "Turn off": "Kapat",
    "Edit": "Düzenle",
    "Delete": "Sil",
    "New profile": "Yeni profil",
    "Delete profile": "Profili sil",
    "Delete this profile? Its lists and its schedule are lost.": "Bu profil silinsin mi? Listeleri ve zamanlaması kaybolur.",
    "Cancel": "İptal",

    // profile editor
    "Edit profile": "Profili düzenle",
    "Save": "Kaydet",
    "Name": "Ad",
    "Quiet while this profile is on": "Bu profil açıkken sessiz olanlar",
    "Every server": "Tüm sunucular",
    "Servers": "Sunucular",
    "Single channels": "Tek tek kanallar",
    "Every direct message and group": "Tüm direkt mesajlar ve gruplar",
    "Always get through": "Her zaman geçer",
    "People": "Kişiler",
    "Words, separated by commas": "Kelimeler, virgülle ayrılmış",
    "A message from one of these people, or with one of these words, is never silenced.": "Bu kişilerden birinin mesajı ya da bu kelimelerden birini içeren mesaj asla susturulmaz.",
    "Schedule": "Zamanlama",
    "Turn on by itself at these times": "Bu saatlerde kendiliğinden açılır",
    "Mon": "Pzt",
    "Tue": "Sal",
    "Wed": "Çar",
    "Thu": "Per",
    "Fri": "Cum",
    "Sat": "Cmt",
    "Sun": "Paz",
    "From": "Başlangıç",
    "to": "bitiş",
    "ends the next day": "ertesi gün biter",
    "Remove": "Kaldır",
    "Add a time range": "Zaman aralığı ekle",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "Gece yarısını geçen bir aralık, başladığı güne aittir. Profili elle kapatırsan, bir sonraki aralık başlayana kadar kapalı kalır.",
    "Group": "Grup",
    "Nothing found": "Bir şey bulunamadı",
    "Type to find the others": "Diğerlerini bulmak için yaz",
};

const units = { min: "$1 dk", h: "$1 sa", d: "$1 gün" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "<D> uzaktaydın. Bahsetmeler: $2 · Yenilik olan sohbetler: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord <D> kapalıydı. Bahsetmeler: $2 · Yenilik olan sohbetler: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus <D> açıktı. Susturulan mesajlar: $2 · Sohbetler: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Discord kapalıyken. Bahsetmeler: $1 · Yenilik olan sohbetler: $2"],
    [/^Focus on: (.+)$/, "Focus açık: $1"],
];

export default { strings, rules } satisfies PluginStrings;
