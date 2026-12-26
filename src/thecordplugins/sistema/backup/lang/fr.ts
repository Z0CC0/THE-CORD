/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** French strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Sauvegarde des réglages et des données dans un dossier ou un dépôt git, et mises à jour de Discord seulement après ta confirmation",

    // option titles and descriptions
    "Automatic backup": "Sauvegarde automatique",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Sauvegarde tout seul : quelques minutes après un changement de réglage (au plus une fois par heure) et au démarrage de Discord si la dernière sauvegarde est ancienne. Rien ne se passe tant que tu n'as pas choisi un dossier",
    "Days before a backup is old": "Jours avant qu'une sauvegarde soit ancienne",
    "When Discord starts, back up if the last backup is older than this many days": "Au démarrage de Discord, sauvegarder si la dernière sauvegarde a plus de ce nombre de jours",
    "Send to the repository": "Envoyer au dépôt",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "Après chaque sauvegarde, l'envoyer aussi au dépôt git (push). Désactivé : la sauvegarde est seulement enregistrée dans le dossier",
    "Include keys and passwords": "Inclure les clés et mots de passe",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Enregistrer aussi les clés et mots de passe d'autres services conservés dans les options des plugins (par exemple la clé DeepL). Attention : un dépôt distant les contiendra alors, et quiconque peut le lire peut s'en servir. Désactivé : ils restent en dehors, et une restauration garde ceux déjà présents sur le PC",
    "Include large data": "Inclure les données volumineuses",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Enregistrer aussi les données plus grosses que la limite ci-dessous (par exemple beaucoup d'images enregistrées)",
    "Size limit of a data entry (MB)": "Taille limite d'une donnée (Mo)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "Les données plus grosses que cela sont laissées de côté, sauf si l'option ci-dessus est activée. GitHub refuse les fichiers de plus de 100 Mo",
    "Include Rivela's logs": "Inclure les journaux de Rivela",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Enregistrer aussi les messages et événements consignés par le plugin Rivela. Ce sont des conversations privées et elles peuvent être volumineuses. Les pièces jointes qu'il a enregistrées ne sont jamais incluses",

    // panel
    "Backup": "Sauvegarde",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Enregistre quels plugins sont activés, toutes les options, ton QuickCSS, tes fichiers de thèmes et les données des plugins (dossiers de GIF et autres) dans un dossier de ton choix et, si tu veux, dans un dépôt git. Après une réinstallation, tu choisis de nouveau ce dossier, ou tu télécharges le dépôt, et tu restaures.",
    "Folder": "Dossier",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Aucun dossier choisi pour l'instant. Rien n'est sauvegardé tant que tu n'en as pas choisi un.",
    "Choose folder": "Choisir un dossier",
    "Open folder": "Ouvrir le dossier",
    "Stop using this folder": "Ne plus utiliser ce dossier",
    "Git repository (optional)": "Dépôt git (facultatif)",
    "Save address": "Enregistrer l'adresse",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Utilise un dépôt privé : un dépôt public montrerait tes réglages à n'importe qui. La connexion est gérée par git lui-même, avec ce qui est déjà configuré sur ce PC : THE CORD ne demande jamais de mot de passe.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "Git est introuvable sur ce PC. Installe-le depuis git-scm.com pour utiliser un dépôt. Le dossier fonctionne sans lui.",
    "This folder is a git repository.": "Ce dossier est un dépôt git.",
    "Last backup": "Dernière sauvegarde",
    "No backup yet.": "Aucune sauvegarde pour l'instant.",
    "The last backup failed.": "La dernière sauvegarde a échoué.",
    "Automatic": "Automatique",
    "Nothing had changed since the backup before it.": "Rien n'avait changé depuis la sauvegarde précédente.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "Git est introuvable sur ce PC, donc rien n'a été enregistré ni envoyé. Les fichiers du dossier constituent quand même une sauvegarde complète.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "Git n'a pas répondu à temps : il attend peut-être que tu te connectes. Ouvre un terminal dans le dossier et lance \"git push\" une fois. Les fichiers du dossier constituent quand même une sauvegarde complète.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "L'envoi au dépôt a échoué. Les fichiers du dossier constituent quand même une sauvegarde complète. Voici ce que git a répondu :",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "Git n'a pas pu récupérer la dernière version du dépôt. Rien n'a été modifié. Voici ce que git a répondu :",
    "Git could not download the repository. This is what git said:": "Git n'a pas pu télécharger le dépôt. Voici ce que git a répondu :",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "Git n'a pas pu enregistrer la sauvegarde. Les fichiers du dossier constituent quand même une sauvegarde complète. Voici ce que git a répondu :",
    "Sent to the repository.": "Envoyé au dépôt.",
    "The repository already had everything.": "Le dépôt avait déjà tout.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Enregistré dans le dépôt sur ce PC, non envoyé : l'envoi est désactivé.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Enregistré dans le dépôt sur ce PC. Il n'a pas encore d'adresse où envoyer.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Une autre sauvegarde ou restauration est encore en cours. Réessaie dans un instant.",
    "Choose the backup folder first.": "Choisis d'abord le dossier de sauvegarde.",
    "The backup could not be written.": "La sauvegarde n'a pas pu être écrite.",
    "OK": "OK",

    // restore
    "Written on": "Écrite le",
    "THE CORD version": "Version de THE CORD",
    "Plugins with settings": "Plugins avec réglages",
    "Plugins switched on": "Plugins activés",
    "Data entries": "Données des plugins",
    "Theme files": "Fichiers de thèmes",
    "Messages of Rivela's log": "Messages du journal de Rivela",
    "What will be replaced": "Ce qui sera remplacé",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "Tous les réglages de THE CORD et de ses plugins, et ton QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "Les données contenues dans la sauvegarde. Celles qui sont sur ce PC mais pas dans la sauvegarde restent telles quelles.",
    "Theme files with the same name.": "Les fichiers de thèmes portant le même nom.",
    "Rivela's messages are added to its log: none is deleted.": "Les messages de Rivela sont ajoutés à son journal : aucun n'est supprimé.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Cette sauvegarde contient des clés et mots de passe d'autres services : ils remplacent ceux de ce PC.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "Les clés et mots de passe d'autres services ne sont pas dans cette sauvegarde : ceux de ce PC sont conservés.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Une copie de ce qui est remplacé est d'abord enregistrée, pour que tu puisses annuler la restauration.",
    "Restore": "Restaurer",
    "There is no saved copy to go back to.": "Il n'y a aucune copie enregistrée à laquelle revenir.",
    "There is no backup in this folder.": "Il n'y a aucune sauvegarde dans ce dossier.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "La liste des fichiers de la sauvegarde (manifest.json) est illisible. Rien n'a été modifié.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Cette sauvegarde a été écrite par une version plus récente de THE CORD. Mets d'abord THE CORD à jour, puis restaure. Rien n'a été modifié.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Des fichiers de la sauvegarde manquent ou ont été modifiés après son écriture, elle n'a donc pas été restaurée. Rien n'a été modifié.",
    "Restored, but some entries could not be put back": "Restauré, mais certaines données n'ont pas pu être remises",
    "Restore complete": "Restauration terminée",
    "Keys and passwords kept from this PC": "Clés et mots de passe conservés de ce PC",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Redémarre Discord maintenant : d'ici là, les plugins en cours d'exécution peuvent réécrire leurs anciennes données par-dessus ce qui a été restauré.",
    "Restart now": "Redémarrer maintenant",
    "Later": "Plus tard",
    "Go back to the copy saved before the last restore?": "Revenir à la copie enregistrée avant la dernière restauration ?",
    "Restore this backup?": "Restaurer cette sauvegarde ?",
    "Cancel": "Annuler",
    "Restoring...": "Restauration en cours...",
    "Restore failed": "Échec de la restauration",
    "The restore stopped before it was complete.": "La restauration s'est arrêtée avant la fin.",

    // restore from a git address
    "Git could not download the repository.": "Git n'a pas pu télécharger le dépôt.",
    "That folder already has files in it. Choose an empty folder.": "Ce dossier contient déjà des fichiers. Choisis un dossier vide.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "Ce dossier se trouve dans le dossier de données de THE CORD, qu'une réinstallation peut effacer. Choisis-en un autre.",
    "The repository could not be downloaded.": "Le dépôt n'a pas pu être téléchargé.",
    "Restore from a git address": "Restaurer depuis une adresse git",
    "Choose folder and download": "Choisir un dossier et télécharger",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Saisis l'adresse du dépôt qui contient ta sauvegarde. Tu choisis ensuite un dossier vide : le dépôt y est téléchargé et ce dossier devient ton dossier de sauvegarde.",
    "Downloading the repository...": "Téléchargement du dépôt...",

    // panel: progress and results
    "Loading...": "Chargement...",
    "Something went wrong.": "Quelque chose s'est mal passé.",
    "Waiting for you to choose a folder...": "En attente du choix d'un dossier...",
    "The folder could not be used.": "Le dossier n'a pas pu être utilisé.",
    "Saving the address...": "Enregistrement de l'adresse...",
    "Address saved.": "Adresse enregistrée.",
    "Address removed.": "Adresse supprimée.",
    "Backing up...": "Sauvegarde en cours...",
    "The backup is in the folder, but git had a problem: see the panel.": "La sauvegarde est dans le dossier, mais git a rencontré un problème : regarde le panneau.",
    "Nothing had changed since the last backup.": "Rien n'avait changé depuis la dernière sauvegarde.",
    "Backup done.": "Sauvegarde terminée.",
    "Checking the backup...": "Vérification de la sauvegarde...",
    "Asking git for the latest version...": "Demande de la dernière version à git...",
    "Git could not get the latest version from the repository.": "Git n'a pas pu récupérer la dernière version du dépôt.",
    "Saving...": "Enregistrement...",
    "Back up now": "Sauvegarder maintenant",
    "Restore from the folder": "Restaurer depuis le dossier",
    "Pull and restore": "Récupérer la dernière version et restaurer",
    "Undo the last restore": "Annuler la dernière restauration",
    "The backup writes files and runs git, so it only works in the desktop app.": "La sauvegarde écrit des fichiers et lance git, elle ne fonctionne donc que dans l'application de bureau.",

    // repository address problems
    "Type the address of the repository first.": "Saisis d'abord l'adresse du dépôt.",
    "The address is too long.": "L'adresse est trop longue.",
    "The address cannot start with a dash.": "L'adresse ne peut pas commencer par un tiret.",
    "The address cannot contain spaces.": "L'adresse ne peut pas contenir d'espaces.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Seules les adresses qui commencent par https:// ou de la forme git@hôte:chemin sont acceptées.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "L'adresse contient un nom d'utilisateur, un mot de passe ou un jeton : retire-le. Git se connecte tout seul, avec ce qui est déjà configuré sur ce PC.",
    "The server name in the address is not valid.": "Le nom du serveur dans l'adresse n'est pas valide.",
    "The part of the address after the server name is not valid.": "La partie de l'adresse après le nom du serveur n'est pas valide.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "La sauvegarde automatique a échoué. Ouvre les réglages du plugin Sistema pour voir pourquoi.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 fichiers, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "$1 données ont été laissées de côté (trop grosses, privées ou impossibles à enregistrer). La liste est dans manifest.json."],
];

export default { strings, rules } satisfies PluginStrings;
