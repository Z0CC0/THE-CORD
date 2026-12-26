/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Turkish strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "Genişletilmiş roller ve profiller, platform göstergeleri, zaman aşımı geri sayımı, Arkadaşlar sekmesinde örtük ilişkiler ve boş kullanıcı adı bulucu",
    "Profile Popout": "Profil açılır penceresi",
    "What opens when you click a name or an avatar": "Bir ada veya avatara tıklayınca ne açılır",
    "Discord's popout": "Discord'un açılır penceresi",
    "Popout with every role shown": "Tüm roller gösterilen açılır pencere",
    "The full profile instead of the popout": "Açılır pencere yerine tam profil",
    "Platform Indicators": "Platform göstergeleri",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "Kişilerin hangi platformdan bağlandığını göster (masaüstü, mobil, web, konsol, VR)",
    "Indicators In Member List": "Üye listesinde göstergeler",
    "Show platform indicators in the member list": "Platform göstergelerini üye listesinde göster",
    "Indicators In Profiles": "Profillerde göstergeler",
    "Show platform indicators in user profiles, as badges": "Platform göstergelerini kullanıcı profillerinde rozet olarak göster",
    "Indicators In Messages": "Mesajlarda göstergeler",
    "Show platform indicators next to the name in messages": "Platform göstergelerini mesajlarda ismin yanında göster",
    "Color Mobile Indicator": "Mobil göstergeyi renklendir",
    "Make the mobile indicator match the color of the user status": "Mobil göstergeye kullanıcı durumunun rengini ver",
    "Timeout Duration": "Zaman aşımı süresi",
    "Show how much longer a timed out member's timeout will last": "Zaman aşımındaki bir üyenin zaman aşımının daha ne kadar süreceğini göster",
    "Timeout Display": "Zaman aşımı gösterimi",
    "Where to show the timeout duration": "Zaman aşımı süresinin nerede gösterileceği",
    "In the tooltip": "İpucunda",
    "Next to the timeout icon": "Zaman aşımı simgesinin yanında",
    "Implicit Relationships": "Örtük ilişkiler",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "Arkadaşlar sekmesinde bir Örtük bölümü göster: sık konuştuğun ama arkadaş olmadığın kişiler",
    "Sort By Affinity": "Yakınlığa göre sırala",
    "Sort implicit relationships by how much you interact with them": "Örtük ilişkileri onlarla ne kadar etkileşimde olduğuna göre sırala",
    "timeout remaining": "zaman aşımı kaldı",
    "Implicit": "Örtük",
    "Desktop": "Masaüstü",
    "Web": "Web",
    "Mobile": "Mobil",
    "Embedded (Console or Game)": "Gömülü (konsol veya oyun)",
    "VR": "VR",

    // free username finder
    "Find free usernames": "Boş kullanıcı adı bul",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "İstediğin kadar filtrele, sadece kontroller sayılır: Discord yaklaşık 20 kontrole izin verir, sonra yaklaşık 35 dakika ara.",
    "Done": "Tamam",
    "Try a name": "Bir ad dene",
    "Check": "Kontrol et",
    "2 to 32 characters: letters, numbers, _ and a single .": "2 ila 32 karakter: harf, rakam, _ ve tek bir .",
    "Copy": "Kopyala",
    "Filters": "Filtreler",
    "Italian and English": "İtalyanca ve İngilizce",
    "Italian": "İtalyanca",
    "English": "İngilizce",
    "Invented": "Uydurma",
    "Other names": "Başka adlar",
    "Must contain these letters": "Bu harfleri içermeli",
    "Starts with": "Şununla başlar",
    "Ends with": "Şununla biter",
    "Only free names": "Sadece boş adlar",
    "Stop": "Durdur",
    "Check them all slowly": "Hepsini yavaşça kontrol et",
    "Click a name to check it, click a free one to copy it.": "Kontrol etmek için bir ada, kopyalamak için boş bir ada tıkla.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "Boş, şu an boş demektir: alırken Discord ayrılmış bir adı yine de reddedebilir. Adı Discord'un kendi ayarlarından değiştirirsin.",
    "Can't reach Discord. Check your connection and try again.": "Discord'a ulaşılamıyor. Bağlantını kontrol edip yeniden dene.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord captcha istedi, bu yüzden arama durdu. Daha sonra yeniden dene.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord çok fazla istek nedeniyle reddetmeyi sürdürüyor, bu yüzden arama durdu. Daha sonra yeniden dene.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "Örtük — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Discord sınırı: kontroller $1 sonra sürer"],
    [/^"(.+)" is free$/, "\"$1\" boş"],
    [/^"(.+)" is taken$/, "\"$1\" alınmış"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" kullanılamaz: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 ad, $2 kontrol edildi, $3 boş"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "Kendi kendine kontrol ediyor, $1 kaldı. Bu pencereyi kapatsan da Discord açık kaldıkça sürer."],
    [/^First (\d+) shown$/, "İlk $1 gösteriliyor"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord hata ile yanıt verdi (HTTP $1), bu yüzden arama durdu."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "Bu oturumda $1 ad denetlendi, bu yüzden arama durdu. Discord'u yeniden başlattıktan sonra devam edebilir."],
];

export default { strings, rules } satisfies PluginStrings;
