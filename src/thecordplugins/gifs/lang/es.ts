/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Spanish strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "Selector de GIF que sigue abierto tras enviar y se abre en Favoritos, carpetas además de Favoritos, recolección de GIF de los canales elegidos, GIF que se ven al instante y un creador de GIF que pone subtítulos a cualquier medio en el chat o en el selector y los stickers de WhatsApp importados como GIF",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "Mantener el selector abierto",
    "Keep the GIF picker open after sending a GIF": "Mantén abierto el selector de GIF después de enviar un GIF",
    "Close With Ctrl": "Cerrar con Ctrl",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+clic en un GIF lo envía y cierra el selector, como hace Discord normalmente",
    "Focus Chat After Send": "Foco en el chat tras enviar",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "Devuelve el foco al cuadro de chat después de enviar un GIF (desactivado = la búsqueda de GIF conserva el foco)",
    "Fast Gifs": "GIFs rápidos",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "Mostrar los GIFs al instante en baja calidad y mejorarlos a medida que llegan las versiones grandes (selector y chat)",
    "Fast Gifs Direct Tenor": "GIFs rápidos también en el chat",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "En el chat Discord carga los GIFs de Tenor por su proxy, que solo tiene la versión grande: cargarlos directamente desde Tenor (Tenor ve tu IP, como ya pasa en el selector)",
    "Collections": "Carpetas",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "Carpetas en el selector de GIF además de Favoritos. Clic derecho en un GIF en el chat o en el selector para añadirlo a una carpeta",
    "Only Show Collections": "Solo mis carpetas",
    "Show only your folders in the picker, hide Tenor's trending categories": "Muestra solo tus carpetas en el selector y oculta las categorías de tendencias de Tenor",
    "Prevent Duplicates": "Evitar duplicados",
    "Refuse to add the same GIF twice to a folder": "No permite añadir el mismo GIF dos veces a una carpeta",
    "Confirm Deletions": "Confirmar eliminaciones",
    "Ask before deleting a folder or removing a GIF from it": "Pide confirmación antes de eliminar una carpeta o quitarle un GIF",
    "Collections Sort": "Orden de las carpetas",
    "How folders are sorted in the picker": "Cómo se ordenan las carpetas en el selector",
    "Collections Tools": "Herramientas de carpetas",
    "Import, export or wipe your folders": "Importa, exporta o borra tus carpetas",
    "Farm Channels": "Canales a recolectar",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "Recolección de GIF: ID de los canales a recolectar, separados por comas. Cada GIF publicado ahí se guarda en una carpeta con el nombre del canal",
    "Farm History": "Recolectar también el pasado",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "Recolecta también los mensajes pasados de los canales (recorre todo el historial y, tras un reinicio, continúa donde se quedó)",
    "Farm Panel": "Estado de la recolección",
    "Farming status": "Estado de la recolección",

    // sort component
    "Sort by": "Ordenar por",
    "Name": "Nombre",
    "Creation date": "Fecha de creación",
    "Last update": "Última modificación",
    "Order": "Sentido",
    "Ascending": "Ascendente",
    "Descending": "Descendente",

    // tools
    "Import folders": "Importar carpetas",
    "Export folders": "Exportar carpetas",
    "Delete all folders": "Eliminar todas las carpetas",
    "Importing replaces all your current folders.": "La importación sustituye todas tus carpetas actuales.",
    "Import": "Importar",
    "Cancel": "Cancelar",
    "This deletes every folder and every GIF in them.": "Esto elimina todas las carpetas y todos los GIF que contienen.",
    "Delete everything": "Eliminar todo",
    "Folders imported.": "Carpetas importadas.",

    // context menus
    "Add to folder": "Añadir a carpeta",
    "New folder": "Nueva carpeta",
    "Folder info": "Información de la carpeta",
    "Rename": "Renombrar",
    "Delete folder": "Eliminar carpeta",
    "Remove": "Quitar",
    "Info": "Información",
    "Copy URL": "Copiar URL",
    "URL copied": "URL copiada",
    "Move to folder": "Mover a carpeta",
    "Delete this folder and everything in it?": "¿Eliminar esta carpeta y todo su contenido?",
    "Remove this GIF from the folder?": "¿Quitar este GIF de la carpeta?",
    "Delete": "Eliminar",
    "That folder already exists": "Ya existe una carpeta con ese nombre",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "No se pudieron leer tus carpetas de GIF, así que no se guardó nada. Reinicia Discord.",
    "This GIF is already in the folder": "Este GIF ya está en la carpeta",

    // modals
    "Folder": "Carpeta",
    "GIFs": "GIF",
    "Created": "Creada",
    "Last updated": "Última modificación",
    "GIF": "GIF",
    "Added": "Añadido",
    "Width": "Ancho",
    "Height": "Alto",
    "Close": "Cerrar",
    "Pick the destination folder": "Elige la carpeta de destino",
    "Folder name": "Nombre de la carpeta",
    "Create": "Crear",
    "Rename folder": "Renombrar carpeta",
    "New name": "Nuevo nombre",
    "Name can't be longer than 24 characters": "El nombre no puede tener más de 24 caracteres",
    "Unknown": "Desconocido",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "Ningún canal a recolectar. Pega uno o más ID de canal en el campo de arriba.",
    "Scan past": "Recorrer el pasado",
    "Resume": "Reanudar",
    "Rescan past": "Volver a recorrer el pasado",
    "Stop": "Detener",
    "Forget progress": "Olvidar el progreso",

    // picker on Favorites and GIF maker
    "Open On Favorites": "Abrir en Favoritos",
    "Open the GIF picker on your Favorites instead of the trending categories": "Abre el selector de GIF en tus Favoritos en vez de en las categorías en tendencia",
    "Gif Maker": "Creador de GIF",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: clic derecho en una imagen, vídeo o GIF del chat, o en un resultado del selector, para convertirlo en un GIF con subtítulo o bocadillo, y luego enviarlo o guardarlo",
    "Gif Maker Max Width": "Ancho máximo propuesto",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "Ancho más grande que el creador de GIF propone para un GIF nuevo (las fuentes más grandes se reducen, aún puedes escribir hasta 1024)",
    "Gif Maker Max Height": "Alto máximo propuesto",
    "Largest height the GIF maker proposes for a new GIF": "Alto más grande que el creador de GIF propone para un GIF nuevo",
    "Make GIF": "Crear GIF",
    "Edit GIF": "Editar GIF",
    "Send": "Enviar",
    "Export": "Exportar",
    "Generating GIF...": "Generando GIF...",
    "Captions": "Subtítulos",
    "None": "Ninguno",
    "Caption": "Subtítulo",
    "Bubble": "Bocadillo",
    "Text": "Texto",
    "Enter caption...": "Escribe el subtítulo...",
    "Font": "Fuente",
    "Font size": "Tamaño de fuente",
    "Pick a font": "Elige una fuente",
    "Click on the preview to position the bubble tip": "Haz clic en la vista previa para colocar la punta del bocadillo",
    "Tip base": "Base de la punta",
    "Dimensions": "Dimensiones",
    "Video load timed out": "Tiempo de carga del vídeo agotado",
    "Video capture timed out": "Tiempo de captura del vídeo agotado",
    "Unsupported animated image format": "Formato de imagen animada no compatible",

    // sticker import
    "Sticker Import": "Importar stickers",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "Stickers de WhatsApp (o cualquier imagen) en una carpeta, como GIF: arrástralos desde WhatsApp Desktop",
    "Import stickers": "Importar stickers",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "Arrastra aquí los stickers desde WhatsApp Desktop, o elige archivos de imagen. Se convierten en GIF en una carpeta del selector de GIF.",
    "Drop stickers here": "Suelta aquí los stickers",
    "Choose files": "Elegir archivos",
    "Clear": "Vaciar",
    "Size": "Tamaño",
    "Small (160 px)": "Pequeño (160 px)",
    "Medium (256 px)": "Mediano (256 px)",
    "Large (512 px, as on WhatsApp)": "Grande (512 px, como en WhatsApp)",
    "Import stickers here": "Importar stickers aquí",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "$1 GIF guardados · recorriendo el pasado: $2 mensajes leídos$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "$1 GIF guardados · pasado recorrido por completo ($2 mensajes)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "$1 GIF guardados · recorrido detenido en $2 mensajes$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "$1 GIF guardados · pasado aún sin recorrer$2"],
    [/ · error: /, " · error: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "No se pudo cargar la imagen: $1"],
    [/^fetch failed: (\d+)$/, "Descarga fallida: $1"],
    [/^Video load failed: (.+)$/, "Fallo al cargar el vídeo: $1"],
    [/^Invalid video: (.+)$/, "Vídeo no válido: $1"],
    [/^Video failed while playing \((.+)\)$/, "El vídeo falló durante la reproducción ($1)"],
    [/^(\d+) files ready$/, "$1 archivos listos"],
    [/^Converting (\d+) of (\d+)$/, "Convirtiendo $1 de $2"],
    [/^Sending (\d+) of (\d+)$/, "Enviando $1 de $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "Se envían una vez en $1, y todos los que estén allí los ven. Un GIF en una carpeta necesita un enlace, y así lo consigue: usa un canal que solo veas tú, como uno de un servidor tuyo."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "Añadidos $1, ya importados $2, fallidos $3"],
];

export default { strings, rules } satisfies PluginStrings;
