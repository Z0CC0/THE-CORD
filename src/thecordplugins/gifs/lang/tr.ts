/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Turkish strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "Gönderdikten sonra açık kalan ve Favoriler'de açılan GIF seçici, Favoriler dışında klasörler, seçilen kanallardan GIF toplama, hemen görünen GIF'ler ve sohbetteki ya da seçicideki her medyaya altyazı ekleyen bir GIF yapıcı ve GIF olarak içe aktarılan WhatsApp çıkartmaları",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Seçiciyi Açık Tut",
    "Keep the GIF picker open after sending a GIF": "GIF gönderdikten sonra GIF seçiciyi açık tut",
    "Close With Ctrl": "Ctrl ile Kapat",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Bir GIF'e Ctrl+tıklayınca gönderir ve Discord'un normalde yaptığı gibi seçiciyi kapatır",
    "Focus Chat After Send": "Gönderince Sohbete Odaklan",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "GIF gönderdikten sonra odağı sohbet kutusuna geri taşı (kapalı = odak GIF aramasında kalır)",
    "Fast Gifs": "Hızlı GIF'ler",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "GIF'leri önce düşük kalitede hemen göster, büyük sürümler geldikçe netleştir (seçici ve sohbet)",
    "Fast Gifs Direct Tenor": "Sohbette de hızlı GIF'ler",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "Sohbette Discord Tenor GIF'lerini yalnızca büyük sürümü olan kendi proxy'si üzerinden yükler: bunun yerine doğrudan Tenor'dan yükle (Tenor, seçicide olduğu gibi IP'ni görür)",
    "Collections": "Koleksiyonlar",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "GIF seçicide Favoriler dışındaki klasörler. Sohbetteki ya da seçicideki bir GIF'e sağ tıklayarak klasöre ekle",
    "Only Show Collections": "Yalnızca Koleksiyonları Göster",
    "Show only your folders in the picker, hide Tenor's trending categories": "Seçicide yalnızca kendi klasörlerini göster, Tenor'un trend kategorilerini gizle",
    "Prevent Duplicates": "Yinelenenleri Önle",
    "Refuse to add the same GIF twice to a folder": "Aynı GIF'i bir klasöre iki kez eklemeyi reddet",
    "Confirm Deletions": "Silmeleri Onayla",
    "Ask before deleting a folder or removing a GIF from it": "Bir klasörü silmeden veya içinden GIF kaldırmadan önce sor",
    "Collections Sort": "Koleksiyon Sıralaması",
    "How folders are sorted in the picker": "Klasörlerin seçicide nasıl sıralanacağı",
    "Collections Tools": "Koleksiyon Araçları",
    "Import, export or wipe your folders": "Klasörlerini içe aktar, dışa aktar veya tümünü sil",
    "Farm Channels": "Toplama Kanalları",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "GIF toplama: toplanacak kanalların ID'leri, virgülle ayrılmış. Oraya gönderilen her GIF, kanalın adını taşıyan bir klasöre kaydedilir",
    "Farm History": "Geçmişi Topla",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Toplanan kanalların geçmişini de topla (tüm geçmişi tarar, yeniden başlatmadan sonra kaldığı yerden devam eder)",
    "Farm Panel": "Toplama Paneli",
    "Farming status": "Toplama durumu",

    // sort component
    "Sort by": "Sıralama ölçütü",
    "Name": "Ad",
    "Creation date": "Oluşturulma tarihi",
    "Last update": "Son güncelleme",
    "Order": "Yön",
    "Ascending": "Artan",
    "Descending": "Azalan",

    // tools
    "Import folders": "Klasörleri içe aktar",
    "Export folders": "Klasörleri dışa aktar",
    "Delete all folders": "Tüm klasörleri sil",
    "Importing replaces all your current folders.": "İçe aktarma mevcut tüm klasörlerinin yerine geçer.",
    "Import": "İçe aktar",
    "Cancel": "İptal",
    "This deletes every folder and every GIF in them.": "Bu, tüm klasörleri ve içlerindeki tüm GIF'leri siler.",
    "Delete everything": "Her şeyi sil",
    "Folders imported.": "Klasörler içe aktarıldı.",

    // context menus
    "Add to folder": "Klasöre ekle",
    "New folder": "Yeni klasör",
    "Folder info": "Klasör bilgisi",
    "Rename": "Yeniden adlandır",
    "Delete folder": "Klasörü sil",
    "Remove": "Kaldır",
    "Info": "Bilgi",
    "Copy URL": "URL'yi kopyala",
    "URL copied": "URL kopyalandı",
    "Move to folder": "Klasöre taşı",
    "Delete this folder and everything in it?": "Bu klasör ve içindeki her şey silinsin mi?",
    "Remove this GIF from the folder?": "Bu GIF klasörden kaldırılsın mı?",
    "Delete": "Sil",
    "That folder already exists": "Bu adda bir klasör zaten var",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "GIF klasörlerin okunamadı, bu yüzden hiçbir şey kaydedilmedi. Discord'u yeniden başlat.",
    "This GIF is already in the folder": "Bu GIF zaten klasörde",

    // modals
    "Folder": "Klasör",
    "GIFs": "GIF'ler",
    "Created": "Oluşturulma",
    "Last updated": "Son güncelleme",
    "GIF": "GIF",
    "Added": "Eklenme",
    "Width": "Genişlik",
    "Height": "Yükseklik",
    "Close": "Kapat",
    "Pick the destination folder": "Hedef klasörü seç",
    "Folder name": "Klasör adı",
    "Create": "Oluştur",
    "Rename folder": "Klasörü yeniden adlandır",
    "New name": "Yeni ad",
    "Name can't be longer than 24 characters": "Ad 24 karakterden uzun olamaz",
    "Unknown": "Bilinmiyor",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Toplanacak kanal yok. Yukarıdaki alana bir veya daha fazla kanal ID'si yapıştır.",
    "Scan past": "Geçmişi tara",
    "Resume": "Devam et",
    "Rescan past": "Geçmişi yeniden tara",
    "Stop": "Durdur",
    "Forget progress": "İlerlemeyi unut",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Favoriler'de Aç",
    "Open the GIF picker on your Favorites instead of the trending categories": "GIF seçiciyi trend kategoriler yerine Favoriler'inde açar",
    "Gif Maker": "GIF Yapıcı",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: sohbetteki bir görsele, videoya veya GIF'e ya da seçicideki bir sonuca sağ tıklayarak onu altyazılı veya konuşma balonlu bir GIF'e çevir, sonra gönder ya da kaydet",
    "Gif Maker Max Width": "Önerilen Azami Genişlik",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "GIF yapıcının yeni bir GIF için önerdiği en büyük genişlik (daha büyük kaynaklar küçültülür, yine de 1024'e kadar yazabilirsin)",
    "Gif Maker Max Height": "Önerilen Azami Yükseklik",
    "Largest height the GIF maker proposes for a new GIF": "GIF yapıcının yeni bir GIF için önerdiği en büyük yükseklik",
    "Make GIF": "GIF Yap",
    "Edit GIF": "GIF'i Düzenle",
    "Send": "Gönder",
    "Export": "Dışa aktar",
    "Generating GIF...": "GIF oluşturuluyor...",
    "Captions": "Altyazılar",
    "None": "Yok",
    "Caption": "Altyazı",
    "Bubble": "Balon",
    "Text": "Metin",
    "Enter caption...": "Altyazıyı yaz...",
    "Font": "Yazı tipi",
    "Font size": "Yazı boyutu",
    "Pick a font": "Yazı tipi seç",
    "Click on the preview to position the bubble tip": "Balonun ucunu yerleştirmek için önizlemeye tıkla",
    "Tip base": "Uç tabanı",
    "Dimensions": "Boyutlar",
    "Video load timed out": "Video yükleme zaman aşımına uğradı",
    "Video capture timed out": "Video yakalama zaman aşımına uğradı",
    "Unsupported animated image format": "Desteklenmeyen animasyonlu görsel biçimi",

    // sticker import
    "Sticker Import": "Çıkartma içe aktarma",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "WhatsApp çıkartmaları (veya herhangi bir görsel) GIF olarak bir klasöre: WhatsApp Desktop'tan sürükle",
    "Import stickers": "Çıkartmaları içe aktar",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Çıkartmaları WhatsApp Desktop'tan buraya sürükle ya da görsel dosyaları seç. GIF seçicideki bir klasörde GIF olurlar.",
    "Drop stickers here": "Çıkartmaları buraya bırak",
    "Choose files": "Dosya seç",
    "Clear": "Temizle",
    "Size": "Boyut",
    "Small (160 px)": "Küçük (160 px)",
    "Medium (256 px)": "Orta (256 px)",
    "Large (512 px, as on WhatsApp)": "Büyük (512 px, WhatsApp'taki gibi)",
    "Import stickers here": "Çıkartmaları buraya aktar",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "$1 GIF kaydedildi · geçmiş taranıyor: $2 mesaj okundu$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "$1 GIF kaydedildi · geçmiş tamamen tarandı ($2 mesaj)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "$1 GIF kaydedildi · tarama $2 mesajda duraklatıldı$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "$1 GIF kaydedildi · geçmiş henüz taranmadı$2"],
    [/ · error: /, " · hata: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "Görsel yüklenemedi: $1"],
    [/^fetch failed: (\d+)$/, "İndirme başarısız: $1"],
    [/^Video load failed: (.+)$/, "Video yüklenemedi: $1"],
    [/^Invalid video: (.+)$/, "Geçersiz video: $1"],
    [/^Video failed while playing \((.+)\)$/, "Oynatma sırasında video hata verdi ($1)"],
    [/^(\d+) files ready$/, "$1 dosya hazır"],
    [/^Converting (\d+) of (\d+)$/, "Dönüştürülüyor $1 / $2"],
    [/^Sending (\d+) of (\d+)$/, "Gönderiliyor $1 / $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "$1 içinde bir kez gönderilirler ve oradaki herkes görür. Klasördeki bir GIF'in bağlantıya ihtiyacı var, bunu böyle alır: sadece senin görebildiğin bir kanal kullan, örneğin kendi sunucunda."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "$1 eklendi, $2 zaten aktarılmış, $3 başarısız"],
];

export default { strings, rules } satisfies PluginStrings;
