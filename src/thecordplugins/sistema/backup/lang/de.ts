/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** German strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Sicherung von Einstellungen und Daten in einen Ordner oder ein Git-Repository, und Discord-Updates erst nach deiner Bestätigung",

    // option titles and descriptions
    "Automatic backup": "Automatische Sicherung",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Sichert von selbst: ein paar Minuten nachdem du eine Einstellung änderst (höchstens einmal pro Stunde) und beim Start von Discord, wenn die letzte Sicherung alt ist. Es passiert nichts, bis du einen Ordner wählst",
    "Days before a backup is old": "Tage, nach denen eine Sicherung alt ist",
    "When Discord starts, back up if the last backup is older than this many days": "Beim Start von Discord sichern, wenn die letzte Sicherung älter als so viele Tage ist",
    "Send to the repository": "An das Repository senden",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "Nach jeder Sicherung diese auch an das Git-Repository senden (push). Aus: die Sicherung wird nur im Ordner festgehalten",
    "Include keys and passwords": "Schlüssel und Passwörter einschließen",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Auch die Schlüssel und Passwörter anderer Dienste sichern, die in den Plugin-Optionen stehen (zum Beispiel der DeepL-Schlüssel). Achtung: Ein entferntes Repository enthält sie dann, und wer es lesen kann, kann sie benutzen. Aus: Sie bleiben draußen, und eine Wiederherstellung behält die, die schon auf dem PC sind",
    "Include large data": "Große Daten einschließen",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Auch Daten sichern, die größer als die Grenze unten sind (zum Beispiel viele gespeicherte Bilder)",
    "Size limit of a data entry (MB)": "Größengrenze eines Dateneintrags (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "Größere Daten bleiben draußen, außer die Option oben ist an. GitHub lehnt Dateien über 100 MB ab",
    "Include Rivela's logs": "Rivelas Protokolle einschließen",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Auch die vom Plugin Rivela protokollierten Nachrichten und Ereignisse sichern. Das sind private Unterhaltungen und sie können groß sein. Die gespeicherten Anhänge werden nie eingeschlossen",

    // panel
    "Backup": "Sicherung",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Sichert, welche Plugins an sind, alle Optionen, dein QuickCSS, deine Theme-Dateien und die Daten der Plugins (GIF-Ordner und Ähnliches) in einen Ordner deiner Wahl und, wenn du willst, in ein Git-Repository. Nach einer Neuinstallation wählst du diesen Ordner wieder oder lädst das Repository herunter und stellst wieder her.",
    "Folder": "Ordner",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Noch kein Ordner gewählt. Es wird nichts gesichert, bis du einen wählst.",
    "Choose folder": "Ordner wählen",
    "Open folder": "Ordner öffnen",
    "Stop using this folder": "Diesen Ordner nicht mehr verwenden",
    "Git repository (optional)": "Git-Repository (optional)",
    "Save address": "Adresse speichern",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Verwende ein privates Repository: Ein öffentliches würde deine Einstellungen jedem zeigen. Die Anmeldung übernimmt Git selbst, mit dem, was auf diesem PC schon eingerichtet ist: THE CORD fragt nie nach einem Passwort.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "Git wurde auf diesem PC nicht gefunden. Installiere es von git-scm.com, um ein Repository zu verwenden. Der Ordner funktioniert auch ohne.",
    "This folder is a git repository.": "Dieser Ordner ist ein Git-Repository.",
    "Last backup": "Letzte Sicherung",
    "No backup yet.": "Noch keine Sicherung.",
    "The last backup failed.": "Die letzte Sicherung ist fehlgeschlagen.",
    "Automatic": "Automatisch",
    "Nothing had changed since the backup before it.": "Seit der Sicherung davor hatte sich nichts geändert.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "Git wurde auf diesem PC nicht gefunden, also wurde nichts festgehalten oder gesendet. Die Dateien im Ordner sind trotzdem eine vollständige Sicherung.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "Git hat nicht rechtzeitig geantwortet: Vielleicht wartet es darauf, dass du dich anmeldest. Öffne ein Terminal im Ordner und führe einmal \"git push\" aus. Die Dateien im Ordner sind trotzdem eine vollständige Sicherung.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "Das Senden an das Repository ist fehlgeschlagen. Die Dateien im Ordner sind trotzdem eine vollständige Sicherung. Das hat Git gemeldet:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "Git konnte die neueste Version nicht aus dem Repository holen. Es wurde nichts geändert. Das hat Git gemeldet:",
    "Git could not download the repository. This is what git said:": "Git konnte das Repository nicht herunterladen. Das hat Git gemeldet:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "Git konnte die Sicherung nicht festhalten. Die Dateien im Ordner sind trotzdem eine vollständige Sicherung. Das hat Git gemeldet:",
    "Sent to the repository.": "An das Repository gesendet.",
    "The repository already had everything.": "Das Repository hatte schon alles.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Im Repository auf diesem PC festgehalten, nicht gesendet: Das Senden ist ausgeschaltet.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Im Repository auf diesem PC festgehalten. Es hat noch keine Adresse, an die gesendet werden kann.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Eine andere Sicherung oder Wiederherstellung läuft noch. Versuche es gleich noch einmal.",
    "Choose the backup folder first.": "Wähle zuerst den Sicherungsordner.",
    "The backup could not be written.": "Die Sicherung konnte nicht geschrieben werden.",
    "OK": "OK",

    // restore
    "Written on": "Geschrieben am",
    "THE CORD version": "THE CORD-Version",
    "Plugins with settings": "Plugins mit Einstellungen",
    "Plugins switched on": "Eingeschaltete Plugins",
    "Data entries": "Dateneinträge",
    "Theme files": "Theme-Dateien",
    "Messages of Rivela's log": "Nachrichten aus Rivelas Protokoll",
    "What will be replaced": "Was ersetzt wird",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "Alle Einstellungen von THE CORD und seinen Plugins sowie dein QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "Die Dateneinträge der Sicherung. Einträge, die auf diesem PC, aber nicht in der Sicherung sind, bleiben wie sie sind.",
    "Theme files with the same name.": "Theme-Dateien mit demselben Namen.",
    "Rivela's messages are added to its log: none is deleted.": "Rivelas Nachrichten werden seinem Protokoll hinzugefügt: Keine wird gelöscht.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Diese Sicherung enthält Schlüssel und Passwörter anderer Dienste: Sie ersetzen die auf diesem PC.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "Schlüssel und Passwörter anderer Dienste sind nicht in dieser Sicherung: Die auf diesem PC bleiben erhalten.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Vorher wird eine Kopie dessen gespeichert, was ersetzt wird, damit du die Wiederherstellung rückgängig machen kannst.",
    "Restore": "Wiederherstellen",
    "There is no saved copy to go back to.": "Es gibt keine gespeicherte Kopie, zu der man zurückkehren kann.",
    "There is no backup in this folder.": "In diesem Ordner ist keine Sicherung.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "Die Dateiliste der Sicherung (manifest.json) kann nicht gelesen werden. Es wurde nichts geändert.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Diese Sicherung wurde von einer neueren Version von THE CORD geschrieben. Aktualisiere zuerst THE CORD und stelle dann wieder her. Es wurde nichts geändert.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Einige Dateien der Sicherung fehlen oder wurden nach dem Schreiben geändert, deshalb wurde sie nicht wiederhergestellt. Es wurde nichts geändert.",
    "Restored, but some entries could not be put back": "Wiederhergestellt, aber einige Einträge konnten nicht zurückgeschrieben werden",
    "Restore complete": "Wiederherstellung abgeschlossen",
    "Keys and passwords kept from this PC": "Von diesem PC behaltene Schlüssel und Passwörter",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Starte Discord jetzt neu: Bis dahin können die laufenden Plugins ihre alten Daten über das Wiederhergestellte schreiben.",
    "Restart now": "Jetzt neu starten",
    "Later": "Später",
    "Go back to the copy saved before the last restore?": "Zur Kopie zurückkehren, die vor der letzten Wiederherstellung gespeichert wurde?",
    "Restore this backup?": "Diese Sicherung wiederherstellen?",
    "Cancel": "Abbrechen",
    "Restoring...": "Wird wiederhergestellt...",
    "Restore failed": "Wiederherstellung fehlgeschlagen",
    "The restore stopped before it was complete.": "Die Wiederherstellung wurde abgebrochen, bevor sie fertig war.",

    // restore from a git address
    "Git could not download the repository.": "Git konnte das Repository nicht herunterladen.",
    "That folder already has files in it. Choose an empty folder.": "Dieser Ordner enthält schon Dateien. Wähle einen leeren Ordner.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "Dieser Ordner liegt im Datenordner von THE CORD, den eine Neuinstallation löschen kann. Wähle einen anderen.",
    "The repository could not be downloaded.": "Das Repository konnte nicht heruntergeladen werden.",
    "Restore from a git address": "Von einer Git-Adresse wiederherstellen",
    "Choose folder and download": "Ordner wählen und herunterladen",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Gib die Adresse des Repositorys ein, das deine Sicherung enthält. Danach wählst du einen leeren Ordner: Das Repository wird dorthin heruntergeladen und dieser Ordner wird dein Sicherungsordner.",
    "Downloading the repository...": "Repository wird heruntergeladen...",

    // panel: progress and results
    "Loading...": "Wird geladen...",
    "Something went wrong.": "Etwas ist schiefgelaufen.",
    "Waiting for you to choose a folder...": "Warte darauf, dass du einen Ordner wählst...",
    "The folder could not be used.": "Der Ordner konnte nicht verwendet werden.",
    "Saving the address...": "Adresse wird gespeichert...",
    "Address saved.": "Adresse gespeichert.",
    "Address removed.": "Adresse entfernt.",
    "Backing up...": "Sicherung läuft...",
    "The backup is in the folder, but git had a problem: see the panel.": "Die Sicherung ist im Ordner, aber Git hatte ein Problem: Sieh im Panel nach.",
    "Nothing had changed since the last backup.": "Seit der letzten Sicherung hatte sich nichts geändert.",
    "Backup done.": "Sicherung fertig.",
    "Checking the backup...": "Sicherung wird geprüft...",
    "Asking git for the latest version...": "Git wird nach der neuesten Version gefragt...",
    "Git could not get the latest version from the repository.": "Git konnte die neueste Version nicht aus dem Repository holen.",
    "Saving...": "Wird gespeichert...",
    "Back up now": "Jetzt sichern",
    "Restore from the folder": "Aus dem Ordner wiederherstellen",
    "Pull and restore": "Neueste Version holen und wiederherstellen",
    "Undo the last restore": "Letzte Wiederherstellung rückgängig machen",
    "The backup writes files and runs git, so it only works in the desktop app.": "Die Sicherung schreibt Dateien und führt Git aus, deshalb funktioniert sie nur in der Desktop-App.",

    // repository address problems
    "Type the address of the repository first.": "Gib zuerst die Adresse des Repositorys ein.",
    "The address is too long.": "Die Adresse ist zu lang.",
    "The address cannot start with a dash.": "Die Adresse darf nicht mit einem Bindestrich beginnen.",
    "The address cannot contain spaces.": "Die Adresse darf keine Leerzeichen enthalten.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Es werden nur Adressen akzeptiert, die mit https:// beginnen oder wie git@host:pfad aussehen.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "Die Adresse enthält einen Benutzernamen, ein Passwort oder ein Token: Entferne es. Git meldet sich selbst an, mit dem, was auf diesem PC schon eingerichtet ist.",
    "The server name in the address is not valid.": "Der Servername in der Adresse ist ungültig.",
    "The part of the address after the server name is not valid.": "Der Teil der Adresse nach dem Servernamen ist ungültig.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "Die automatische Sicherung ist fehlgeschlagen. Öffne die Einstellungen des Plugins Sistema, um den Grund zu sehen.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 Dateien, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "$1 Dateneinträge wurden ausgelassen (zu groß, privat oder nicht speicherbar). Die Liste steht in manifest.json."],
];

export default { strings, rules } satisfies PluginStrings;
