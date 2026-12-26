/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Italian strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "Selettore GIF che resta aperto dopo l'invio e si apre sui Preferiti, cartelle oltre ai Preferiti, raccolta automatica di GIF dai canali scelti, GIF che si vedono subito e un creatore di GIF che mette didascalie a qualsiasi media in chat o nel selettore e gli sticker di WhatsApp importati come GIF",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Selettore sempre aperto",
    "Keep the GIF picker open after sending a GIF": "Tieni aperto il selettore GIF dopo l'invio di una GIF",
    "Close With Ctrl": "Ctrl+click chiude",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+click su una GIF la invia e chiude il selettore, come fa Discord di suo",
    "Focus Chat After Send": "Cursore in chat dopo l'invio",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "Dopo l'invio riporta il cursore nella casella di chat (spento = resta nella ricerca GIF)",
    "Fast Gifs": "GIF veloci",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "Mostra subito le GIF in bassa qualità, poi le rende più nitide man mano che arrivano le versioni grandi (selettore e chat)",
    "Fast Gifs Direct Tenor": "GIF veloci anche in chat",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "In chat Discord carica le GIF di Tenor dal suo proxy, che ha solo la versione grande: caricale invece direttamente da Tenor (Tenor vede il tuo IP, come già succede nel selettore)",
    "Collections": "Cartelle",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "Cartelle nel selettore GIF oltre ai Preferiti. Tasto destro su una GIF in chat o nel selettore per aggiungerla a una cartella",
    "Only Show Collections": "Solo le mie cartelle",
    "Show only your folders in the picker, hide Tenor's trending categories": "Nel selettore mostra solo le tue cartelle, nascondi le categorie di tendenza di Tenor",
    "Prevent Duplicates": "Niente doppioni",
    "Refuse to add the same GIF twice to a folder": "Rifiuta di aggiungere due volte la stessa GIF a una cartella",
    "Confirm Deletions": "Conferma cancellazioni",
    "Ask before deleting a folder or removing a GIF from it": "Chiedi conferma prima di eliminare una cartella o toglierne una GIF",
    "Collections Sort": "Ordine delle cartelle",
    "How folders are sorted in the picker": "Come ordinare le cartelle nel selettore",
    "Collections Tools": "Strumenti cartelle",
    "Import, export or wipe your folders": "Importa, esporta o cancella le cartelle",
    "Farm Channels": "Canali da raccogliere",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "Raccolta GIF: ID dei canali da raccogliere, separati da virgola. Ogni GIF inviata li' viene salvata in una cartella con il nome del canale",
    "Farm History": "Raccogli anche il passato",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Raccogli anche i messaggi passati dei canali (scansiona tutta la cronologia, dopo un riavvio riparte da dove era)",
    "Farm Panel": "Stato della raccolta",
    "Farming status": "Stato della raccolta",

    // sort component
    "Sort by": "Ordina per",
    "Name": "Nome",
    "Creation date": "Data di creazione",
    "Last update": "Ultima modifica",
    "Order": "Verso",
    "Ascending": "Crescente",
    "Descending": "Decrescente",

    // tools
    "Import folders": "Importa cartelle",
    "Export folders": "Esporta cartelle",
    "Delete all folders": "Elimina tutte le cartelle",
    "Importing replaces all your current folders.": "L'importazione sostituisce tutte le cartelle attuali.",
    "Import": "Importa",
    "Cancel": "Annulla",
    "This deletes every folder and every GIF in them.": "Elimina ogni cartella e tutte le GIF dentro.",
    "Delete everything": "Elimina tutto",
    "Folders imported.": "Cartelle importate.",

    // context menus
    "Add to folder": "Aggiungi a cartella",
    "New folder": "Nuova cartella",
    "Folder info": "Info cartella",
    "Rename": "Rinomina",
    "Delete folder": "Elimina cartella",
    "Remove": "Rimuovi",
    "Info": "Info",
    "Copy URL": "Copia URL",
    "URL copied": "URL copiato",
    "Move to folder": "Sposta in cartella",
    "Delete this folder and everything in it?": "Eliminare questa cartella e tutto quello che contiene?",
    "Remove this GIF from the folder?": "Togliere questa GIF dalla cartella?",
    "Delete": "Elimina",
    "That folder already exists": "Esiste gia' una cartella con questo nome",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "Impossibile leggere le tue cartelle GIF, quindi non e' stato salvato nulla. Riavvia Discord.",
    "This GIF is already in the folder": "Questa GIF e' gia' nella cartella",

    // modals
    "Folder": "Cartella",
    "GIFs": "GIF",
    "Created": "Creata",
    "Last updated": "Ultima modifica",
    "GIF": "GIF",
    "Added": "Aggiunta",
    "Width": "Larghezza",
    "Height": "Altezza",
    "Close": "Chiudi",
    "Pick the destination folder": "Scegli la cartella di destinazione",
    "Folder name": "Nome della cartella",
    "Create": "Crea",
    "Rename folder": "Rinomina cartella",
    "New name": "Nuovo nome",
    "Name can't be longer than 24 characters": "Il nome non puo' superare 24 caratteri",
    "Unknown": "Sconosciuto",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Nessun canale da raccogliere. Incolla uno o piu' ID canale nel campo qui sopra.",
    "Scan past": "Scansiona il passato",
    "Resume": "Riprendi",
    "Rescan past": "Riscansiona il passato",
    "Stop": "Ferma",
    "Forget progress": "Dimentica avanzamento",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Apri sui Preferiti",
    "Open the GIF picker on your Favorites instead of the trending categories": "Apri il selettore GIF sui tuoi Preferiti invece che sulle categorie di tendenza",
    "Gif Maker": "Creatore di GIF",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: tasto destro su un'immagine, un video o una GIF in chat, o su un risultato del selettore, per trasformarli in una GIF con didascalia o nuvoletta, poi inviala o salvala",
    "Gif Maker Max Width": "Larghezza massima proposta",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "Larghezza più grande che il creatore di GIF propone per una nuova GIF (le sorgenti più grandi vengono ridotte, puoi comunque scrivere fino a 1024)",
    "Gif Maker Max Height": "Altezza massima proposta",
    "Largest height the GIF maker proposes for a new GIF": "Altezza più grande che il creatore di GIF propone per una nuova GIF",
    "Make GIF": "Crea GIF",
    "Edit GIF": "Modifica GIF",
    "Send": "Invia",
    "Export": "Esporta",
    "Generating GIF...": "Creazione della GIF...",
    "Captions": "Didascalie",
    "None": "Nessuna",
    "Caption": "Didascalia",
    "Bubble": "Nuvoletta",
    "Text": "Testo",
    "Enter caption...": "Scrivi la didascalia...",
    "Font": "Carattere",
    "Font size": "Dimensione",
    "Pick a font": "Scegli un carattere",
    "Click on the preview to position the bubble tip": "Clicca sull'anteprima per posizionare la punta della nuvoletta",
    "Tip base": "Base della punta",
    "Dimensions": "Dimensioni",
    "Video load timed out": "Caricamento del video scaduto",
    "Video capture timed out": "Cattura del video scaduta",
    "Unsupported animated image format": "Formato di immagine animata non supportato",

    // sticker import
    "Sticker Import": "Importa sticker",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "Sticker di WhatsApp (o qualsiasi immagine) in una cartella, come GIF: trascinali da WhatsApp Desktop",
    "Import stickers": "Importa sticker",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Trascina qui gli sticker da WhatsApp Desktop, o scegli dei file immagine. Diventano GIF in una cartella del selettore GIF.",
    "Drop stickers here": "Trascina qui gli sticker",
    "Choose files": "Scegli file",
    "Clear": "Svuota",
    "Size": "Dimensione",
    "Small (160 px)": "Piccola (160 px)",
    "Medium (256 px)": "Media (256 px)",
    "Large (512 px, as on WhatsApp)": "Grande (512 px, come su WhatsApp)",
    "Import stickers here": "Importa sticker qui",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "$1 GIF salvate · scansione del passato: $2 messaggi letti$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "$1 GIF salvate · passato scansionato tutto ($2 messaggi)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "$1 GIF salvate · scansione ferma a $2 messaggi$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "$1 GIF salvate · passato non ancora scansionato$2"],
    [/ · error: /, " · errore: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "Impossibile caricare l'immagine: $1"],
    [/^fetch failed: (\d+)$/, "Download fallito: $1"],
    [/^Video load failed: (.+)$/, "Caricamento del video fallito: $1"],
    [/^Invalid video: (.+)$/, "Video non valido: $1"],
    [/^Video failed while playing \((.+)\)$/, "Errore del video durante la riproduzione ($1)"],
    [/^(\d+) files ready$/, "$1 file pronti"],
    [/^Converting (\d+) of (\d+)$/, "Conversione $1 di $2"],
    [/^Sending (\d+) of (\d+)$/, "Invio $1 di $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "Vengono inviati una volta in $1, e chi è lì li vede. Una GIF in una cartella ha bisogno di un link, e lo ottiene così: usa un canale che vedi solo tu, per esempio in un tuo server."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "Aggiunti $1, già importati $2, falliti $3"],
];

export default { strings, rules } satisfies PluginStrings;
