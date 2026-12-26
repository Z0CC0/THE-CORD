/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Turkish strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Ayarların ve verilerin bir klasöre veya git deposuna yedeği; Discord güncellemeleri ise yalnızca sen onayladıktan sonra",

    // option titles and descriptions
    "Automatic backup": "Otomatik yedek",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Kendiliğinden yedekler: bir ayarı değiştirdikten birkaç dakika sonra (en fazla saatte bir) ve Discord açılırken son yedek eskiyse. Bir klasör seçene kadar hiçbir şey olmaz",
    "Days before a backup is old": "Bir yedeğin eski sayılacağı gün sayısı",
    "When Discord starts, back up if the last backup is older than this many days": "Discord açılırken son yedek bu kadar günden eskiyse yedekle",
    "Send to the repository": "Depoya gönder",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "Her yedekten sonra onu git deposuna da gönder (push). Kapalı: yedek yalnızca klasöre kaydedilir",
    "Include keys and passwords": "Anahtarları ve parolaları dahil et",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Eklentilerin seçeneklerinde tutulan başka hizmetlere ait anahtarları ve parolaları da kaydet (örneğin DeepL anahtarı). Uyarı: uzak bir depo artık onları içerir ve depoyu okuyabilen herkes onları kullanabilir. Kapalı: dışarıda kalırlar ve geri yükleme bilgisayarda zaten olanları korur",
    "Include large data": "Büyük verileri dahil et",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Aşağıdaki sınırdan büyük verileri de kaydet (örneğin çok sayıda kayıtlı görsel)",
    "Size limit of a data entry (MB)": "Bir veri kaydının boyut sınırı (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "Bundan büyük veriler, yukarıdaki seçenek açık değilse dışarıda kalır. GitHub 100 MB üzerindeki dosyaları reddeder",
    "Include Rivela's logs": "Rivela'nın kayıtlarını dahil et",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Rivela eklentisinin kaydettiği mesajları ve olayları da kaydet. Bunlar özel konuşmalardır ve büyük olabilir. Kaydettiği ek dosyaları asla dahil edilmez",

    // panel
    "Backup": "Yedek",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Hangi eklentilerin açık olduğunu, tüm seçenekleri, QuickCSS'ini, tema dosyalarını ve eklentilerin verilerini (GIF klasörleri ve benzerleri) seçtiğin bir klasöre ve istersen bir git deposuna kaydeder. Yeniden kurduktan sonra o klasörü tekrar seçer ya da depoyu indirir ve geri yüklersin.",
    "Folder": "Klasör",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Henüz klasör seçilmedi. Bir klasör seçene kadar hiçbir şey yedeklenmez.",
    "Choose folder": "Klasör seç",
    "Open folder": "Klasörü aç",
    "Stop using this folder": "Bu klasörü kullanmayı bırak",
    "Git repository (optional)": "Git deposu (isteğe bağlı)",
    "Save address": "Adresi kaydet",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Özel bir depo kullan: herkese açık bir depo ayarlarını herkese gösterir. Oturum açmayı, bu bilgisayarda zaten ayarlı olanlarla git kendisi yapar: THE CORD asla parola sormaz.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "Bu bilgisayarda git bulunamadı. Depo kullanmak için git-scm.com adresinden kur. Klasör onsuz da çalışır.",
    "This folder is a git repository.": "Bu klasör bir git deposu.",
    "Last backup": "Son yedek",
    "No backup yet.": "Henüz yedek yok.",
    "The last backup failed.": "Son yedek başarısız oldu.",
    "Automatic": "Otomatik",
    "Nothing had changed since the backup before it.": "Önceki yedekten beri hiçbir şey değişmemişti.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "Bu bilgisayarda git bulunamadı, bu yüzden hiçbir şey kaydedilmedi veya gönderilmedi. Klasördeki dosyalar yine de eksiksiz bir yedektir.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "Git zamanında yanıt vermedi: oturum açmanı bekliyor olabilir. Klasörde bir terminal aç ve bir kez \"git push\" çalıştır. Klasördeki dosyalar yine de eksiksiz bir yedektir.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "Depoya gönderme başarısız oldu. Klasördeki dosyalar yine de eksiksiz bir yedektir. Git şunu söyledi:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "Git depodan en son sürümü alamadı. Hiçbir şey değiştirilmedi. Git şunu söyledi:",
    "Git could not download the repository. This is what git said:": "Git depoyu indiremedi. Git şunu söyledi:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "Git yedeği kaydedemedi. Klasördeki dosyalar yine de eksiksiz bir yedektir. Git şunu söyledi:",
    "Sent to the repository.": "Depoya gönderildi.",
    "The repository already had everything.": "Depoda her şey zaten vardı.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Bu bilgisayardaki depoya kaydedildi, gönderilmedi: gönderme kapalı.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Bu bilgisayardaki depoya kaydedildi. Henüz gönderilecek bir adresi yok.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Başka bir yedekleme veya geri yükleme hâlâ sürüyor. Birazdan yeniden dene.",
    "Choose the backup folder first.": "Önce yedek klasörünü seç.",
    "The backup could not be written.": "Yedek yazılamadı.",
    "OK": "Tamam",

    // restore
    "Written on": "Yazılma tarihi",
    "THE CORD version": "THE CORD sürümü",
    "Plugins with settings": "Ayarı olan eklentiler",
    "Plugins switched on": "Açık eklentiler",
    "Data entries": "Veri kayıtları",
    "Theme files": "Tema dosyaları",
    "Messages of Rivela's log": "Rivela kaydındaki mesajlar",
    "What will be replaced": "Neler değiştirilecek",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "THE CORD'un ve eklentilerinin tüm ayarları ile QuickCSS'in.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "Yedekteki veri kayıtları. Bu bilgisayarda olup yedekte olmayan kayıtlar olduğu gibi kalır.",
    "Theme files with the same name.": "Aynı adlı tema dosyaları.",
    "Rivela's messages are added to its log: none is deleted.": "Rivela'nın mesajları kaydına eklenir: hiçbiri silinmez.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Bu yedek başka hizmetlere ait anahtarlar ve parolalar içeriyor: bu bilgisayardakilerin yerini alırlar.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "Başka hizmetlere ait anahtarlar ve parolalar bu yedekte yok: bu bilgisayardakiler korunur.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Önce değiştirilecek olanın bir kopyası kaydedilir; böylece geri yüklemeyi geri alabilirsin.",
    "Restore": "Geri yükle",
    "There is no saved copy to go back to.": "Geri dönülecek kayıtlı bir kopya yok.",
    "There is no backup in this folder.": "Bu klasörde yedek yok.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "Yedeğin dosya listesi (manifest.json) okunamıyor. Hiçbir şey değiştirilmedi.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Bu yedek THE CORD'un daha yeni bir sürümüyle yazılmış. Önce THE CORD'u güncelle, sonra geri yükle. Hiçbir şey değiştirilmedi.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Yedeğin bazı dosyaları eksik veya yazıldıktan sonra değiştirilmiş, bu yüzden geri yüklenmedi. Hiçbir şey değiştirilmedi.",
    "Restored, but some entries could not be put back": "Geri yüklendi, ancak bazı kayıtlar yerine konulamadı",
    "Restore complete": "Geri yükleme tamamlandı",
    "Keys and passwords kept from this PC": "Bu bilgisayardan korunan anahtarlar ve parolalar",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Discord'u şimdi yeniden başlat: o zamana kadar çalışan eklentiler eski verilerini geri yüklenenlerin üzerine yazabilir.",
    "Restart now": "Şimdi yeniden başlat",
    "Later": "Sonra",
    "Go back to the copy saved before the last restore?": "Son geri yüklemeden önce kaydedilen kopyaya dönülsün mü?",
    "Restore this backup?": "Bu yedek geri yüklensin mi?",
    "Cancel": "İptal",
    "Restoring...": "Geri yükleniyor...",
    "Restore failed": "Geri yükleme başarısız",
    "The restore stopped before it was complete.": "Geri yükleme tamamlanmadan durdu.",

    // restore from a git address
    "Git could not download the repository.": "Git depoyu indiremedi.",
    "That folder already has files in it. Choose an empty folder.": "O klasörde zaten dosyalar var. Boş bir klasör seç.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "O klasör THE CORD'un kendi veri klasörünün içinde ve yeniden kurulum onu silebilir. Başka bir klasör seç.",
    "The repository could not be downloaded.": "Depo indirilemedi.",
    "Restore from a git address": "Bir git adresinden geri yükle",
    "Choose folder and download": "Klasör seç ve indir",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Yedeğini tutan deponun adresini yaz. Ardından boş bir klasör seçersin: depo oraya indirilir ve o klasör yedek klasörün olur.",
    "Downloading the repository...": "Depo indiriliyor...",

    // panel: progress and results
    "Loading...": "Yükleniyor...",
    "Something went wrong.": "Bir şeyler ters gitti.",
    "Waiting for you to choose a folder...": "Bir klasör seçmen bekleniyor...",
    "The folder could not be used.": "Klasör kullanılamadı.",
    "Saving the address...": "Adres kaydediliyor...",
    "Address saved.": "Adres kaydedildi.",
    "Address removed.": "Adres kaldırıldı.",
    "Backing up...": "Yedekleniyor...",
    "The backup is in the folder, but git had a problem: see the panel.": "Yedek klasörde, ancak git bir sorun yaşadı: panele bak.",
    "Nothing had changed since the last backup.": "Son yedekten beri hiçbir şey değişmemişti.",
    "Backup done.": "Yedek alındı.",
    "Checking the backup...": "Yedek denetleniyor...",
    "Asking git for the latest version...": "Git'ten en son sürüm isteniyor...",
    "Git could not get the latest version from the repository.": "Git depodan en son sürümü alamadı.",
    "Saving...": "Kaydediliyor...",
    "Back up now": "Şimdi yedekle",
    "Restore from the folder": "Klasörden geri yükle",
    "Pull and restore": "En son sürümü al ve geri yükle",
    "Undo the last restore": "Son geri yüklemeyi geri al",
    "The backup writes files and runs git, so it only works in the desktop app.": "Yedekleme dosya yazar ve git çalıştırır, bu yüzden yalnızca masaüstü uygulamasında çalışır.",

    // repository address problems
    "Type the address of the repository first.": "Önce deponun adresini yaz.",
    "The address is too long.": "Adres çok uzun.",
    "The address cannot start with a dash.": "Adres tire ile başlayamaz.",
    "The address cannot contain spaces.": "Adres boşluk içeremez.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Yalnızca https:// ile başlayan veya git@host:path biçimindeki adresler kabul edilir.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "Adres bir kullanıcı adı, parola veya belirteç içeriyor: onu kaldır. Git, bu bilgisayarda zaten ayarlı olanlarla kendisi oturum açar.",
    "The server name in the address is not valid.": "Adresteki sunucu adı geçerli değil.",
    "The part of the address after the server name is not valid.": "Adresin sunucu adından sonraki kısmı geçerli değil.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "Otomatik yedek başarısız oldu. Nedenini görmek için Sistema eklentisinin ayarlarını aç.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 dosya, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "$1 veri kaydı dışarıda bırakıldı (çok büyük, özel veya kaydedilemez). Liste manifest.json içinde."],
];

export default { strings, rules } satisfies PluginStrings;
