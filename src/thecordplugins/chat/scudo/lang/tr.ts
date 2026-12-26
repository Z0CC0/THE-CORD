/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Turkish strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Dolandırıcılık Kalkanı",
    "Scam Shield Files": "Dolandırıcılık Kalkanı: dosyalar",
    "Scam Shield Trusted": "Dolandırıcılık Kalkanı: güvenilen alan adları",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Bir bağlantı, dosya ya da yazı dolandırıcılığa benzediğinde mesajın altında söyler ve açmadan önce yeniden onay ister. Yalnızca bu bilgisayarda denetlenir: hiçbir yere bir şey gönderilmez",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Dolandırıcılık kalkanı: dosya adlarını da oku (programlar, photo.jpg.exe gibi çift uzantılar, gerçek türü gizleyen adlar)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Dolandırıcılık kalkanı: sessiz kaldığı alan adları, virgülle ayrılmış (bir uyarının altındaki 'Bu alan adına güven' buraya ekler)",
    "Careful": "Dikkat",
    "Looks like a scam": "Dolandırıcılığa benziyor",
    "Likely a scam": "Büyük olasılıkla dolandırıcılık",
    "Trust this domain": "Bu alan adına güven",
    "This link hides an IP address behind a number": "Bu bağlantı bir IP adresini bir sayının arkasına gizliyor",
    "This link goes to a bare IP address instead of a site name": "Bu bağlantı site adı yerine çıplak bir IP adresine gidiyor",
    "This domain mixes alphabets to look like another one": "Bu alan adı başka birine benzemek için alfabeleri karıştırıyor",
    "This domain is made of bait words": "Bu alan adı yem sözcüklerden oluşuyor",
    "This link downloads a program": "Bu bağlantı bir program indiriyor",
    "This file name is written to hide its real type": "Bu dosya adı gerçek türünü gizleyecek biçimde yazılmış",
    "This file pretends to be a picture or a document, but it is a program": "Bu dosya resim ya da belge gibi görünüyor ama bir program",
    "This file type runs when opened and is rarely sent for a good reason": "Bu dosya türü açılınca çalışır ve nadiren iyi bir nedenle gönderilir",
    "This file is a program: open it only if you trust who sent it": "Bu dosya bir program: yalnızca gönderene güveniyorsan aç",
    "This file is named like a scam tool": "Bu dosyanın adı bir dolandırıcılık aracına benziyor",
    "Reads like the free Nitro scam": "Bedava Nitro dolandırıcılığına benziyor",
    "Reads like the \"I accidentally reported you\" scam": "\"Seni yanlışlıkla şikayet ettim\" dolandırıcılığına benziyor",
    "Reads like the \"try my game\" scam": "\"Oyunumu dene\" dolandırıcılığına benziyor",
    "Reads like a gift card scam": "Hediye kartı dolandırıcılığına benziyor",
    "Reads like a crypto giveaway scam": "Kripto çekilişi dolandırıcılığına benziyor",
    "Reads like the QR code login scam": "QR kodla giriş dolandırıcılığına benziyor",
    "Reads like a fake account warning": "Sahte hesap uyarısına benziyor",
    "Reads like a skin giveaway scam": "Skin dağıtma dolandırıcılığına benziyor",
    "Reads like adult spam": "Yetişkin spam'ine benziyor",
    "Reads like the \"is this you?\" bait": "\"Bu sen misin?\" yemine benziyor",
    "Pings everyone": "Herkesi etiketliyor",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Bu alan adı benzer görünen harflerle $1 adresini taklit ediyor"],
    [/^This domain imitates (\S+)$/, "Bu alan adı $1 adresini taklit ediyor"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Bu adres $1 gibi başlıyor ama $2 adresine ait"],
    [/^The real address is the part after the @: (\S+)$/, "Gerçek adres @ işaretinden sonraki kısım: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "Bağlantı metni $1 gösteriyor ama $2 açılıyor"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Bu alan adı $1 adını kullanıyor ama gerçeği değil"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Bu bağlantı yolunda $1 gösteriyor ama $2 adresine ait"],
    [/^Sends you to (\S+)$/, "Seni $1 adresine gönderiyor"],
    [/^Trust (\S+)$/, "$1 adresine güven"],
];

export default { strings, rules } satisfies PluginStrings;
