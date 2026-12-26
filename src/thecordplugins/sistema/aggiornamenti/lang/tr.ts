/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Turkish strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Discord güncellemeleri yalnızca onaydan sonra",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Bir güncellemeyi onaylayana kadar Discord masaüstü uygulamasını ve yerel modüllerini sendeki sürümde tutar, bekleyen bir güncelleme olduğunda haber verir (yalnızca Windows, bir sonraki yeniden başlatmada başlar). Discord'un her açılışta sunucularından yüklediği web arayüzü bekletilmez",
    "Hold Max Days": "En fazla bekleme günü",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Bir güncellemenin, bekletme kendiliğinden bitmeden önce bekleyebileceği gün sayısı. Eski bir sürümde güvenlik düzeltmeleri eksiktir ve Discord sunucularının beklediğinden uzaklaşır, bu yüzden beklemenin her zaman bir sonu vardır",
    "Warn Web Build Change": "Web derlemesi değişince uyar",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Discord web arayüzünün yeni bir derlemesini yüklediğinde açılışta haber verir; bu kısım bekletilemez ve arayüz kancaları buna bağlıdır (yaklaşık günde bir kez)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "Burada kullanılamıyor: bekletme yalnızca Windows x64 üzerindeki Discord için yazıldı ve denetlendi.",
    "The hold is off: Discord updates by itself.": "Bekletme kapalı: Discord kendi kendine güncellenir.",
    "Turned on. Restart Discord to start holding.": "Açıldı. Bekletmeyi başlatmak için Discord'u yeniden başlat.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Bekletilmiyor: Discord'un güncelleyicisi bekletmenin beklediği biçimde yüklenmedi, bu yüzden Discord kendi kendine güncellenir.",
    "Update allowed: Discord installs it at its next start.": "Güncellemeye izin verildi: Discord bir sonraki açılışında kurar.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "Bekletme en fazla gün sayısından sonra kendiliğinden bitti: Discord kendi kendine güncellenir.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Bekletilmiyor: bu kurulum bir güncellemenin ortasında, bu yüzden Discord'un güncelleyicisine dokunulmuyor.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "Bilinen bekleyen bir güncelleme yok: Discord'un güncelleme sunucusuna henüz sorulmadı.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Web arayüzü: bekletilmiyor, Discord'un her açılışı veya yeniden yüklenmesi en yenisini yükler.",
    "The newest web build is the one you are running.": "En yeni web derlemesi şu an kullandığın derleme.",
    "A newer web build is out: the next start or reload of Discord loads it.": "Daha yeni bir web derlemesi çıktı: Discord'un bir sonraki açılışı veya yeniden yüklenmesi onu yükler.",
    "Reading the state of the hold": "Bekletme durumu okunuyor",
    "Check now": "Şimdi denetle",
    "Update now": "Şimdi güncelle",

    // the two choices
    "Update Discord now?": "Discord şimdi güncellensin mi?",
    "Newer native modules will replace the ones you have.": "Daha yeni yerel modüller sendekilerin yerini alacak.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord yeniden başlar ve güncellemeyi kurar. Bir güncelleme bu modun kancalandığı kodu değiştirebilir: arayüz oluşturucuyla yapılan düzenler, ayarlanana kadar bozulabilir.",
    "The restart also loads the newest web interface, as every start of Discord does.": "Yeniden başlatma, Discord'un her açılışında olduğu gibi en yeni web arayüzünü de yükler.",
    "Later": "Sonra",
    "The hold could not be lifted. Turn the option off to update.": "Bekletme kaldırılamadı. Güncellemek için seçeneği kapat.",

    // notifications
    "Discord update waiting": "Discord güncellemesi bekliyor",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Discord için daha yeni yerel modüller bekletiliyor. Seçmek için tıkla: şimdi güncelle veya sonra.",
    "New Discord web build": "Yeni Discord web derlemesi",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 bekletiliyor."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Bekliyor: Discord $1, ilk görülme $2. Bekletme $3 tarihinde kendiliğinden biter."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "Bekliyor: Discord $1, ilk görülme $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Bekliyor: daha yeni yerel modüller, ilk görülme $1. Bekletme $2 tarihinde kendiliğinden biter."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "Bekliyor: daha yeni yerel modüller, ilk görülme $1."],
    [/^No update waiting, checked on (.+)\.$/, "Bekleyen güncelleme yok, denetlenme zamanı $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Discord'un güncelleme sunucusuna sorulamadı: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Web arayüzü: derleme $1, $2 tarihinden beri burada yükleniyor. Bekletilmiyor: Discord'un her açılışı veya yeniden yüklenmesi en yenisini yükler."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1, $2 sürümünün yerini alacak."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 bekletiliyor, sende $2 var. Seçmek için tıkla: şimdi güncelle veya sonra."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord $1 web derlemesini yükledi, önceki $2 idi. Arayüzde bir şey tuhaf görünüyorsa olası neden budur."],
];

export default { strings, rules } satisfies PluginStrings;
