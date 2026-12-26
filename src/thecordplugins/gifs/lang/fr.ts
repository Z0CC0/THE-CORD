/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** French strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "Sélecteur de GIF qui reste ouvert après l'envoi et s'ouvre sur les Favoris, dossiers en plus des Favoris, collecte de GIF depuis les salons choisis, GIF affichés tout de suite et un créateur de GIF qui légende n'importe quel média du chat ou du sélecteur et les stickers WhatsApp importés en GIF",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Garder le sélecteur ouvert",
    "Keep the GIF picker open after sending a GIF": "Garde le sélecteur de GIF ouvert après l'envoi d'un GIF",
    "Close With Ctrl": "Fermer avec Ctrl",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+clic sur un GIF l'envoie et ferme le sélecteur, comme Discord le fait normalement",
    "Focus Chat After Send": "Focus sur le chat après l'envoi",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "Ramène le focus dans la zone de chat après l'envoi d'un GIF (désactivé = la recherche de GIF garde le focus)",
    "Fast Gifs": "GIF rapides",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "Afficher les GIF tout de suite en basse qualité, puis les rendre plus nets à mesure que les grandes versions arrivent (sélecteur et chat)",
    "Fast Gifs Direct Tenor": "GIF rapides aussi dans le chat",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "Dans le chat, Discord charge les GIF Tenor via son proxy, qui n'a que la grande version : les charger directement depuis Tenor (Tenor voit ton IP, comme déjà dans le sélecteur)",
    "Collections": "Dossiers",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "Dossiers dans le sélecteur de GIF en plus des Favoris. Clic droit sur un GIF dans le chat ou dans le sélecteur pour l'ajouter à un dossier",
    "Only Show Collections": "Afficher seulement mes dossiers",
    "Show only your folders in the picker, hide Tenor's trending categories": "N'affiche que tes dossiers dans le sélecteur et masque les catégories tendance de Tenor",
    "Prevent Duplicates": "Empêcher les doublons",
    "Refuse to add the same GIF twice to a folder": "Refuse d'ajouter deux fois le même GIF à un dossier",
    "Confirm Deletions": "Confirmer les suppressions",
    "Ask before deleting a folder or removing a GIF from it": "Demande confirmation avant de supprimer un dossier ou d'en retirer un GIF",
    "Collections Sort": "Tri des dossiers",
    "How folders are sorted in the picker": "Comment les dossiers sont triés dans le sélecteur",
    "Collections Tools": "Outils des dossiers",
    "Import, export or wipe your folders": "Importe, exporte ou efface tes dossiers",
    "Farm Channels": "Salons à collecter",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "Collecte de GIF : ID des salons à collecter, séparés par des virgules. Chaque GIF posté là est enregistré dans un dossier au nom du salon",
    "Farm History": "Collecter aussi le passé",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Collecte aussi les anciens messages des salons (parcourt tout l'historique et reprend là où il s'était arrêté après un redémarrage)",
    "Farm Panel": "État de la collecte",
    "Farming status": "État de la collecte",

    // sort component
    "Sort by": "Trier par",
    "Name": "Nom",
    "Creation date": "Date de création",
    "Last update": "Dernière modification",
    "Order": "Sens",
    "Ascending": "Croissant",
    "Descending": "Décroissant",

    // tools
    "Import folders": "Importer des dossiers",
    "Export folders": "Exporter les dossiers",
    "Delete all folders": "Supprimer tous les dossiers",
    "Importing replaces all your current folders.": "L'import remplace tous tes dossiers actuels.",
    "Import": "Importer",
    "Cancel": "Annuler",
    "This deletes every folder and every GIF in them.": "Cela supprime tous les dossiers et tous les GIF qu'ils contiennent.",
    "Delete everything": "Tout supprimer",
    "Folders imported.": "Dossiers importés.",

    // context menus
    "Add to folder": "Ajouter à un dossier",
    "New folder": "Nouveau dossier",
    "Folder info": "Infos du dossier",
    "Rename": "Renommer",
    "Delete folder": "Supprimer le dossier",
    "Remove": "Retirer",
    "Info": "Infos",
    "Copy URL": "Copier l'URL",
    "URL copied": "URL copiée",
    "Move to folder": "Déplacer vers un dossier",
    "Delete this folder and everything in it?": "Supprimer ce dossier et tout ce qu'il contient ?",
    "Remove this GIF from the folder?": "Retirer ce GIF du dossier ?",
    "Delete": "Supprimer",
    "That folder already exists": "Un dossier avec ce nom existe déjà",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "Impossible de lire vos dossiers de GIF, rien n'a donc été enregistré. Redémarrez Discord.",
    "This GIF is already in the folder": "Ce GIF est déjà dans le dossier",

    // modals
    "Folder": "Dossier",
    "GIFs": "GIF",
    "Created": "Créé le",
    "Last updated": "Dernière modification",
    "GIF": "GIF",
    "Added": "Ajouté le",
    "Width": "Largeur",
    "Height": "Hauteur",
    "Close": "Fermer",
    "Pick the destination folder": "Choisis le dossier de destination",
    "Folder name": "Nom du dossier",
    "Create": "Créer",
    "Rename folder": "Renommer le dossier",
    "New name": "Nouveau nom",
    "Name can't be longer than 24 characters": "Le nom ne peut pas dépasser 24 caractères",
    "Unknown": "Inconnu",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Aucun salon à collecter. Colle un ou plusieurs ID de salon dans le champ ci-dessus.",
    "Scan past": "Parcourir le passé",
    "Resume": "Reprendre",
    "Rescan past": "Reparcourir le passé",
    "Stop": "Arrêter",
    "Forget progress": "Oublier la progression",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Ouvrir sur les Favoris",
    "Open the GIF picker on your Favorites instead of the trending categories": "Ouvre le sélecteur de GIF sur vos Favoris plutôt que sur les catégories tendance",
    "Gif Maker": "Créateur de GIF",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF : clic droit sur une image, une vidéo ou un GIF du chat, ou sur un résultat du sélecteur, pour en faire un GIF avec une légende ou une bulle, puis l'envoyer ou l'enregistrer",
    "Gif Maker Max Width": "Largeur maximale proposée",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "Plus grande largeur que le créateur de GIF propose pour un nouveau GIF (les sources plus grandes sont réduites, vous pouvez quand même saisir jusqu'à 1024)",
    "Gif Maker Max Height": "Hauteur maximale proposée",
    "Largest height the GIF maker proposes for a new GIF": "Plus grande hauteur que le créateur de GIF propose pour un nouveau GIF",
    "Make GIF": "Créer un GIF",
    "Edit GIF": "Modifier le GIF",
    "Send": "Envoyer",
    "Export": "Exporter",
    "Generating GIF...": "Génération du GIF...",
    "Captions": "Légendes",
    "None": "Aucune",
    "Caption": "Légende",
    "Bubble": "Bulle",
    "Text": "Texte",
    "Enter caption...": "Saisissez la légende...",
    "Font": "Police",
    "Font size": "Taille de police",
    "Pick a font": "Choisir une police",
    "Click on the preview to position the bubble tip": "Cliquez sur l'aperçu pour placer la pointe de la bulle",
    "Tip base": "Base de la pointe",
    "Dimensions": "Dimensions",
    "Video load timed out": "Délai de chargement de la vidéo dépassé",
    "Video capture timed out": "Délai de capture de la vidéo dépassé",
    "Unsupported animated image format": "Format d'image animée non pris en charge",

    // sticker import
    "Sticker Import": "Importer des stickers",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "Stickers WhatsApp (ou n'importe quelle image) dans un dossier, en GIF : glisse-les depuis WhatsApp Desktop",
    "Import stickers": "Importer des stickers",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Glisse ici les stickers depuis WhatsApp Desktop, ou choisis des fichiers image. Ils deviennent des GIF dans un dossier du sélecteur de GIF.",
    "Drop stickers here": "Dépose les stickers ici",
    "Choose files": "Choisir des fichiers",
    "Clear": "Vider",
    "Size": "Taille",
    "Small (160 px)": "Petite (160 px)",
    "Medium (256 px)": "Moyenne (256 px)",
    "Large (512 px, as on WhatsApp)": "Grande (512 px, comme sur WhatsApp)",
    "Import stickers here": "Importer des stickers ici",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "$1 GIF enregistrés · parcours du passé : $2 messages lus$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "$1 GIF enregistrés · passé entièrement parcouru ($2 messages)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "$1 GIF enregistrés · parcours en pause à $2 messages$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "$1 GIF enregistrés · passé pas encore parcouru$2"],
    [/ · error: /, " · erreur : "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "Impossible de charger l'image : $1"],
    [/^fetch failed: (\d+)$/, "Téléchargement échoué : $1"],
    [/^Video load failed: (.+)$/, "Échec du chargement de la vidéo : $1"],
    [/^Invalid video: (.+)$/, "Vidéo non valide : $1"],
    [/^Video failed while playing \((.+)\)$/, "La vidéo a échoué pendant la lecture ($1)"],
    [/^(\d+) files ready$/, "$1 fichiers prêts"],
    [/^Converting (\d+) of (\d+)$/, "Conversion $1 sur $2"],
    [/^Sending (\d+) of (\d+)$/, "Envoi $1 sur $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "Ils sont envoyés une fois dans $1, et tout le monde là-bas les voit. Un GIF dans un dossier a besoin d'un lien, c'est ainsi qu'il l'obtient : utilise un salon que toi seul vois, par exemple sur un serveur à toi."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "$1 ajoutés, $2 déjà importés, $3 en échec"],
];

export default { strings, rules } satisfies PluginStrings;
