/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Turkish strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "Dosyaları sıkıştır",
    "Compress Without Asking": "Sormadan sıkıştır",
    "Compress Limit": "Sıkıştırma sınırı",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "Bir görsel veya video yükleme sınırını aştığında, sığması için küçültmeyi önerir. Hiçbir şey gönderilmez: küçültülen dosya mesaj kutusuna gelir",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "Sınırı aşan dosyaları önce sormadan hemen küçültür (pencere yine de ilerlemeyi gösterir ve iptal edilebilir)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "Dosyaların küçültüleceği yükleme sınırı, MB olarak. 0 = Discord'un sana burada verdiği sınır (Nitro ve sunucu takviyeleri dahil), okunamazsa 10 MB",

    // the window
    "Shrink to fit": "Sığacak kadar küçült",
    "Shrink": "Küçült",
    "Cancel": "İptal",
    "Close": "Kapat",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Discord'un sınırı okunamadı, bu yüzden 10 MB varsayılıyor. Chat eklentisinin seçeneklerinden başka bir sınır belirleyebilirsin.",
    "Reading the file…": "Dosya okunuyor…",
    "Waiting for its turn": "Sırasını bekliyor",
    "In the message box": "Mesaj kutusunda",
    "Quality: high": "Kalite: yüksek",
    "Quality: good": "Kalite: iyi",
    "Quality: fair": "Kalite: orta",
    "Quality: low": "Kalite: düşük",
    "Stays a JPEG, as sharp as fits": "JPEG olarak kalır, sınırın izin verdiği kadar net",
    "Becomes a WebP, as sharp as fits": "WebP olur, sınırın izin verdiği kadar net",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "Hareketli GIF'ler küçültülemez",
    "Animated images cannot be shrunk": "Hareketli görseller küçültülemez",
    "This kind of file cannot be shrunk": "Bu tür dosya küçültülemez",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "Ses, burada çözülemeyen bir biçimde: kopya sessiz olacak",
    "The sound could not be encoded here: the copy is silent": "Ses burada kodlanamadı: kopya sessiz",
    "The chat this file was for is gone": "Bu dosyanın gideceği sohbet artık yok",
    "Something went wrong while shrinking this file": "Bu dosya küçültülürken bir şeyler ters gitti",
    "This image cannot be encoded here": "Bu görsel burada kodlanamıyor",
    "This image cannot be read here": "Bu görsel burada okunamıyor",
    "This image could not be brought under the limit": "Bu görsel sınırın altına indirilemedi",
    "This file has no video that can be read here": "Bu dosyada burada okunabilecek bir video yok",
    "This video's format cannot be decoded here": "Bu videonun biçimi burada çözülemiyor",
    "This video cannot be read here": "Bu video burada okunamıyor",
    "No video encoder is available here": "Burada kullanılabilir bir video kodlayıcı yok",
    "This video cannot be converted here": "Bu video burada dönüştürülemiyor",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "Hareketli GIF'ler yükleme sınırına sığacak şekilde küçültülemez",
    "Only images and videos can be shrunk to fit the upload limit": "Yükleme sınırına sığacak şekilde yalnızca görseller ve videolar küçültülebilir",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "Buradaki yükleme sınırının ($1) üzerinde. Küçültülen kopyalar mesaj kutusuna gelir: hiçbir şey gönderilmez."],
    [/^(.+) → about (.+)$/, "$1 → yaklaşık $2"],
    [/^(.+) → at most (.+)$/, "$1 → en fazla $2"],
    [/^Quality: (\d+)%$/, "Kalite: %$1"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "Sığmayacak kadar uzun: $1, $2 içinde $3 kbps bırakıyor, izlenebilir bir kopya ise $4 kbps istiyor. Bu videonun yaklaşık $5 kadarı sığardı."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "Kopya $1 çıktı, sınırın üzerinde, daha küçüğü de izlenebilir olmazdı"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "İlk kopya $1 çıktı: bir kez daha, daha küçük deneniyor"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "İki denemeden sonra hâlâ $1, $2 sınırının üzerinde"],
    [/^Shrunk from (.+) to (.+)$/, "$1 boyutundan $2 boyutuna küçültüldü"],
];

export default { strings, rules } satisfies PluginStrings;
