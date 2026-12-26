/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Italian strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Backup di impostazioni e dati in una cartella o in un repository git, e aggiornamenti di Discord solo dopo la tua conferma",

    // option titles and descriptions
    "Automatic backup": "Backup automatico",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Fa il backup da solo: qualche minuto dopo che cambi un'impostazione (al massimo una volta all'ora) e all'avvio di Discord se l'ultimo backup e' vecchio. Non succede nulla finche' non scegli una cartella",
    "Days before a backup is old": "Giorni dopo cui un backup e' vecchio",
    "When Discord starts, back up if the last backup is older than this many days": "All'avvio di Discord, fai il backup se l'ultimo ha piu' di questi giorni",
    "Send to the repository": "Invia al repository",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "Dopo ogni backup, invialo anche al repository git (push). Spento: il backup viene solo registrato nella cartella",
    "Include keys and passwords": "Includi chiavi e password",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Salva anche le chiavi e le password di altri servizi che stanno nelle opzioni dei plugin (per esempio la chiave DeepL). Attenzione: un repository remoto le conterra', e chi puo' leggerlo puo' usarle. Spento: restano fuori, e il ripristino tiene quelle gia' sul PC",
    "Include large data": "Includi i dati grandi",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Salva anche i dati piu' grandi del limite qui sotto (per esempio tante immagini salvate)",
    "Size limit of a data entry (MB)": "Limite di grandezza di un dato (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "I dati piu' grandi di cosi' restano fuori, a meno che l'opzione sopra sia accesa. GitHub rifiuta i file oltre 100 MB",
    "Include Rivela's logs": "Includi i registri di Rivela",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Salva anche i messaggi e gli eventi registrati dal plugin Rivela. Sono conversazioni private e possono pesare molto. I file degli allegati che ha salvato non vengono mai inclusi",

    // panel
    "Backup": "Backup",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Salva quali plugin sono accesi, tutte le opzioni, il tuo QuickCSS, i file dei temi e i dati dei plugin (cartelle GIF e simili) in una cartella scelta da te e, se vuoi, in un repository git. Dopo una reinstallazione scegli di nuovo quella cartella, o scarichi il repository, e ripristini.",
    "Folder": "Cartella",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Nessuna cartella scelta. Non viene salvato nulla finche' non ne scegli una.",
    "Choose folder": "Scegli cartella",
    "Open folder": "Apri cartella",
    "Stop using this folder": "Non usare piu' questa cartella",
    "Git repository (optional)": "Repository git (facoltativo)",
    "Save address": "Salva indirizzo",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Usa un repository privato: uno pubblico mostrerebbe le tue impostazioni a chiunque. All'accesso pensa git, con quello che e' gia' configurato su questo PC: THE CORD non chiede mai una password.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "Git non e' stato trovato su questo PC. Installalo da git-scm.com per usare un repository. La cartella funziona anche senza.",
    "This folder is a git repository.": "Questa cartella e' un repository git.",
    "Last backup": "Ultimo backup",
    "No backup yet.": "Nessun backup finora.",
    "The last backup failed.": "L'ultimo backup non e' riuscito.",
    "Automatic": "Automatico",
    "Nothing had changed since the backup before it.": "Non era cambiato nulla dal backup precedente.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "Git non e' stato trovato su questo PC, quindi nulla e' stato registrato o inviato. I file nella cartella sono comunque un backup completo.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "Git non ha risposto in tempo: forse aspetta che tu faccia l'accesso. Apri un terminale nella cartella ed esegui una volta \"git push\". I file nella cartella sono comunque un backup completo.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "L'invio al repository non e' riuscito. I file nella cartella sono comunque un backup completo. Ecco cosa ha detto git:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "Git non e' riuscito a prendere l'ultima versione dal repository. Non e' stato cambiato nulla. Ecco cosa ha detto git:",
    "Git could not download the repository. This is what git said:": "Git non e' riuscito a scaricare il repository. Ecco cosa ha detto git:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "Git non e' riuscito a registrare il backup. I file nella cartella sono comunque un backup completo. Ecco cosa ha detto git:",
    "Sent to the repository.": "Inviato al repository.",
    "The repository already had everything.": "Il repository aveva gia' tutto.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Registrato nel repository su questo PC, non inviato: l'invio e' spento.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Registrato nel repository su questo PC. Non ha ancora un indirizzo a cui inviare.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Un altro backup o ripristino e' ancora in corso. Riprova tra un momento.",
    "Choose the backup folder first.": "Scegli prima la cartella del backup.",
    "The backup could not be written.": "Non e' stato possibile scrivere il backup.",
    "OK": "OK",

    // restore
    "Written on": "Scritto il",
    "THE CORD version": "Versione di THE CORD",
    "Plugins with settings": "Plugin con impostazioni",
    "Plugins switched on": "Plugin accesi",
    "Data entries": "Dati dei plugin",
    "Theme files": "File dei temi",
    "Messages of Rivela's log": "Messaggi del registro di Rivela",
    "What will be replaced": "Cosa verra' sostituito",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "Tutte le impostazioni di THE CORD e dei suoi plugin, e il tuo QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "I dati contenuti nel backup. Quelli che sono su questo PC ma non nel backup restano come sono.",
    "Theme files with the same name.": "I file dei temi con lo stesso nome.",
    "Rivela's messages are added to its log: none is deleted.": "I messaggi di Rivela vengono aggiunti al suo registro: nessuno viene cancellato.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Questo backup contiene chiavi e password di altri servizi: sostituiscono quelle su questo PC.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "Le chiavi e le password di altri servizi non sono in questo backup: restano quelle su questo PC.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Prima viene salvata una copia di cio' che viene sostituito, cosi' puoi annullare il ripristino.",
    "Restore": "Ripristina",
    "There is no saved copy to go back to.": "Non c'e' nessuna copia salvata a cui tornare.",
    "There is no backup in this folder.": "In questa cartella non c'e' nessun backup.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "L'elenco dei file del backup (manifest.json) non si riesce a leggere. Non e' stato cambiato nulla.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Questo backup e' stato scritto da una versione piu' recente di THE CORD. Aggiorna prima THE CORD, poi ripristina. Non e' stato cambiato nulla.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Alcuni file del backup mancano o sono stati modificati dopo la scrittura, quindi non e' stato ripristinato. Non e' stato cambiato nulla.",
    "Restored, but some entries could not be put back": "Ripristinato, ma alcuni dati non sono stati rimessi a posto",
    "Restore complete": "Ripristino completato",
    "Keys and passwords kept from this PC": "Chiavi e password tenute da questo PC",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Riavvia Discord adesso: fino ad allora i plugin in funzione possono riscrivere i loro vecchi dati sopra quelli ripristinati.",
    "Restart now": "Riavvia ora",
    "Later": "Piu' tardi",
    "Go back to the copy saved before the last restore?": "Tornare alla copia salvata prima dell'ultimo ripristino?",
    "Restore this backup?": "Ripristinare questo backup?",
    "Cancel": "Annulla",
    "Restoring...": "Ripristino in corso...",
    "Restore failed": "Ripristino non riuscito",
    "The restore stopped before it was complete.": "Il ripristino si e' fermato prima di finire.",

    // restore from a git address
    "Git could not download the repository.": "Git non e' riuscito a scaricare il repository.",
    "That folder already has files in it. Choose an empty folder.": "Quella cartella contiene gia' dei file. Scegli una cartella vuota.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "Quella cartella sta dentro la cartella dati di THE CORD, che una reinstallazione puo' cancellare. Scegline un'altra.",
    "The repository could not be downloaded.": "Non e' stato possibile scaricare il repository.",
    "Restore from a git address": "Ripristina da un indirizzo git",
    "Choose folder and download": "Scegli cartella e scarica",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Scrivi l'indirizzo del repository che contiene il tuo backup. Poi scegli una cartella vuota: il repository viene scaricato li' e quella diventa la tua cartella di backup.",
    "Downloading the repository...": "Scaricamento del repository...",

    // panel: progress and results
    "Loading...": "Caricamento...",
    "Something went wrong.": "Qualcosa e' andato storto.",
    "Waiting for you to choose a folder...": "In attesa che tu scelga una cartella...",
    "The folder could not be used.": "Non e' stato possibile usare la cartella.",
    "Saving the address...": "Salvataggio dell'indirizzo...",
    "Address saved.": "Indirizzo salvato.",
    "Address removed.": "Indirizzo rimosso.",
    "Backing up...": "Backup in corso...",
    "The backup is in the folder, but git had a problem: see the panel.": "Il backup e' nella cartella, ma git ha avuto un problema: guarda il pannello.",
    "Nothing had changed since the last backup.": "Non era cambiato nulla dall'ultimo backup.",
    "Backup done.": "Backup fatto.",
    "Checking the backup...": "Controllo del backup...",
    "Asking git for the latest version...": "Chiedo a git l'ultima versione...",
    "Git could not get the latest version from the repository.": "Git non e' riuscito a prendere l'ultima versione dal repository.",
    "Saving...": "Salvataggio...",
    "Back up now": "Fai il backup ora",
    "Restore from the folder": "Ripristina dalla cartella",
    "Pull and restore": "Scarica l'ultima versione e ripristina",
    "Undo the last restore": "Annulla l'ultimo ripristino",
    "The backup writes files and runs git, so it only works in the desktop app.": "Il backup scrive file ed esegue git, quindi funziona solo nell'app desktop.",

    // repository address problems
    "Type the address of the repository first.": "Scrivi prima l'indirizzo del repository.",
    "The address is too long.": "L'indirizzo e' troppo lungo.",
    "The address cannot start with a dash.": "L'indirizzo non puo' iniziare con un trattino.",
    "The address cannot contain spaces.": "L'indirizzo non puo' contenere spazi.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Sono accettati solo indirizzi che iniziano con https:// o della forma git@host:percorso.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "L'indirizzo contiene un nome utente, una password o un token: toglilo. All'accesso pensa git, con quello che e' gia' configurato su questo PC.",
    "The server name in the address is not valid.": "Il nome del server nell'indirizzo non e' valido.",
    "The part of the address after the server name is not valid.": "La parte dell'indirizzo dopo il nome del server non e' valida.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "Il backup automatico non e' riuscito. Apri le impostazioni del plugin Sistema per vedere perche'.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 file, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "$1 dati sono rimasti fuori (troppo grandi, privati o impossibili da salvare). L'elenco e' in manifest.json."],
];

export default { strings, rules } satisfies PluginStrings;
