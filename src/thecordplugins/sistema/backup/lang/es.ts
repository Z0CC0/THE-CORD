/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Spanish strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "Copia de seguridad de ajustes y datos en una carpeta o un repositorio git, y actualizaciones de Discord solo tras tu confirmación",

    // option titles and descriptions
    "Automatic backup": "Copia automática",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "Hace la copia por sí solo: unos minutos después de que cambies un ajuste (como mucho una vez por hora) y al iniciar Discord si la última copia es antigua. No pasa nada hasta que elijas una carpeta",
    "Days before a backup is old": "Días tras los que una copia es antigua",
    "When Discord starts, back up if the last backup is older than this many days": "Al iniciar Discord, hacer una copia si la última tiene más de estos días",
    "Send to the repository": "Enviar al repositorio",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "Después de cada copia, enviarla también al repositorio git (push). Apagado: la copia solo se registra en la carpeta",
    "Include keys and passwords": "Incluir claves y contraseñas",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "Guardar también las claves y contraseñas de otros servicios que están en las opciones de los plugins (por ejemplo la clave de DeepL). Atención: un repositorio remoto las contendrá, y quien pueda leerlo podrá usarlas. Apagado: se quedan fuera, y al restaurar se conservan las que ya están en el PC",
    "Include large data": "Incluir datos grandes",
    "Also save the data entries bigger than the limit below (for example many saved images)": "Guardar también los datos más grandes que el límite de abajo (por ejemplo muchas imágenes guardadas)",
    "Size limit of a data entry (MB)": "Límite de tamaño de un dato (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "Los datos más grandes que esto se quedan fuera, salvo que la opción de arriba esté encendida. GitHub rechaza archivos de más de 100 MB",
    "Include Rivela's logs": "Incluir los registros de Rivela",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Guardar también los mensajes y eventos registrados por el plugin Rivela. Son conversaciones privadas y pueden ocupar mucho. Los archivos adjuntos que guardó nunca se incluyen",

    // panel
    "Backup": "Copia de seguridad",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "Guarda qué plugins están encendidos, todas las opciones, tu QuickCSS, los archivos de temas y los datos de los plugins (carpetas de GIF y similares) en una carpeta que tú eliges y, si quieres, en un repositorio git. Después de reinstalar eliges de nuevo esa carpeta, o descargas el repositorio, y restauras.",
    "Folder": "Carpeta",
    "No folder chosen yet. Nothing is backed up until you choose one.": "Aún no hay carpeta elegida. No se guarda nada hasta que elijas una.",
    "Choose folder": "Elegir carpeta",
    "Open folder": "Abrir carpeta",
    "Stop using this folder": "Dejar de usar esta carpeta",
    "Git repository (optional)": "Repositorio git (opcional)",
    "Save address": "Guardar dirección",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "Usa un repositorio privado: uno público mostraría tus ajustes a cualquiera. Del inicio de sesión se encarga git, con lo que ya está configurado en este PC: THE CORD nunca pide una contraseña.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "No se encontró git en este PC. Instálalo desde git-scm.com para usar un repositorio. La carpeta funciona sin él.",
    "This folder is a git repository.": "Esta carpeta es un repositorio git.",
    "Last backup": "Última copia",
    "No backup yet.": "Aún no hay ninguna copia.",
    "The last backup failed.": "La última copia falló.",
    "Automatic": "Automática",
    "Nothing had changed since the backup before it.": "No había cambiado nada desde la copia anterior.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "No se encontró git en este PC, así que no se registró ni se envió nada. Los archivos de la carpeta son igualmente una copia completa.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "Git no respondió a tiempo: puede que espere a que inicies sesión. Abre una terminal en la carpeta y ejecuta \"git push\" una vez. Los archivos de la carpeta son igualmente una copia completa.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "El envío al repositorio falló. Los archivos de la carpeta son igualmente una copia completa. Esto es lo que dijo git:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "Git no pudo obtener la última versión del repositorio. No se cambió nada. Esto es lo que dijo git:",
    "Git could not download the repository. This is what git said:": "Git no pudo descargar el repositorio. Esto es lo que dijo git:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "Git no pudo registrar la copia. Los archivos de la carpeta son igualmente una copia completa. Esto es lo que dijo git:",
    "Sent to the repository.": "Enviado al repositorio.",
    "The repository already had everything.": "El repositorio ya lo tenía todo.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "Registrado en el repositorio de este PC, no enviado: el envío está apagado.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "Registrado en el repositorio de este PC. Aún no tiene una dirección a la que enviar.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "Otra copia o restauración sigue en curso. Inténtalo de nuevo en un momento.",
    "Choose the backup folder first.": "Elige primero la carpeta de la copia.",
    "The backup could not be written.": "No se pudo escribir la copia.",
    "OK": "Aceptar",

    // restore
    "Written on": "Escrita el",
    "THE CORD version": "Versión de THE CORD",
    "Plugins with settings": "Plugins con ajustes",
    "Plugins switched on": "Plugins encendidos",
    "Data entries": "Datos de los plugins",
    "Theme files": "Archivos de temas",
    "Messages of Rivela's log": "Mensajes del registro de Rivela",
    "What will be replaced": "Qué se reemplazará",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "Todos los ajustes de THE CORD y de sus plugins, y tu QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "Los datos que contiene la copia. Los que están en este PC pero no en la copia se quedan como están.",
    "Theme files with the same name.": "Los archivos de temas con el mismo nombre.",
    "Rivela's messages are added to its log: none is deleted.": "Los mensajes de Rivela se añaden a su registro: no se borra ninguno.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "Esta copia contiene claves y contraseñas de otros servicios: reemplazan a las de este PC.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "Las claves y contraseñas de otros servicios no están en esta copia: se conservan las de este PC.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "Antes se guarda una copia de lo que se reemplaza, así puedes deshacer la restauración.",
    "Restore": "Restaurar",
    "There is no saved copy to go back to.": "No hay ninguna copia guardada a la que volver.",
    "There is no backup in this folder.": "No hay ninguna copia en esta carpeta.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "No se puede leer la lista de archivos de la copia (manifest.json). No se cambió nada.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "Esta copia fue escrita por una versión más reciente de THE CORD. Actualiza primero THE CORD y luego restaura. No se cambió nada.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "Faltan archivos de la copia o fueron modificados después de escribirla, así que no se restauró. No se cambió nada.",
    "Restored, but some entries could not be put back": "Restaurado, pero algunos datos no se pudieron reponer",
    "Restore complete": "Restauración completada",
    "Keys and passwords kept from this PC": "Claves y contraseñas conservadas de este PC",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "Reinicia Discord ahora: hasta entonces los plugins en marcha pueden escribir sus datos antiguos encima de lo restaurado.",
    "Restart now": "Reiniciar ahora",
    "Later": "Más tarde",
    "Go back to the copy saved before the last restore?": "¿Volver a la copia guardada antes de la última restauración?",
    "Restore this backup?": "¿Restaurar esta copia?",
    "Cancel": "Cancelar",
    "Restoring...": "Restaurando...",
    "Restore failed": "La restauración falló",
    "The restore stopped before it was complete.": "La restauración se detuvo antes de terminar.",

    // restore from a git address
    "Git could not download the repository.": "Git no pudo descargar el repositorio.",
    "That folder already has files in it. Choose an empty folder.": "Esa carpeta ya contiene archivos. Elige una carpeta vacía.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "Esa carpeta está dentro de la carpeta de datos de THE CORD, que una reinstalación puede borrar. Elige otra.",
    "The repository could not be downloaded.": "No se pudo descargar el repositorio.",
    "Restore from a git address": "Restaurar desde una dirección git",
    "Choose folder and download": "Elegir carpeta y descargar",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "Escribe la dirección del repositorio que contiene tu copia. Después eliges una carpeta vacía: el repositorio se descarga allí y esa carpeta pasa a ser tu carpeta de copias.",
    "Downloading the repository...": "Descargando el repositorio...",

    // panel: progress and results
    "Loading...": "Cargando...",
    "Something went wrong.": "Algo salió mal.",
    "Waiting for you to choose a folder...": "Esperando a que elijas una carpeta...",
    "The folder could not be used.": "No se pudo usar la carpeta.",
    "Saving the address...": "Guardando la dirección...",
    "Address saved.": "Dirección guardada.",
    "Address removed.": "Dirección eliminada.",
    "Backing up...": "Haciendo la copia...",
    "The backup is in the folder, but git had a problem: see the panel.": "La copia está en la carpeta, pero git tuvo un problema: mira el panel.",
    "Nothing had changed since the last backup.": "No había cambiado nada desde la última copia.",
    "Backup done.": "Copia hecha.",
    "Checking the backup...": "Comprobando la copia...",
    "Asking git for the latest version...": "Pidiendo a git la última versión...",
    "Git could not get the latest version from the repository.": "Git no pudo obtener la última versión del repositorio.",
    "Saving...": "Guardando...",
    "Back up now": "Hacer copia ahora",
    "Restore from the folder": "Restaurar desde la carpeta",
    "Pull and restore": "Descargar la última versión y restaurar",
    "Undo the last restore": "Deshacer la última restauración",
    "The backup writes files and runs git, so it only works in the desktop app.": "La copia escribe archivos y ejecuta git, así que solo funciona en la aplicación de escritorio.",

    // repository address problems
    "Type the address of the repository first.": "Escribe primero la dirección del repositorio.",
    "The address is too long.": "La dirección es demasiado larga.",
    "The address cannot start with a dash.": "La dirección no puede empezar con un guion.",
    "The address cannot contain spaces.": "La dirección no puede contener espacios.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "Solo se aceptan direcciones que empiezan por https:// o con la forma git@host:ruta.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "La dirección contiene un nombre de usuario, una contraseña o un token: quítalo. Del inicio de sesión se encarga git, con lo que ya está configurado en este PC.",
    "The server name in the address is not valid.": "El nombre del servidor en la dirección no es válido.",
    "The part of the address after the server name is not valid.": "La parte de la dirección que sigue al nombre del servidor no es válida.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "La copia automática falló. Abre los ajustes del plugin Sistema para ver por qué.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 archivos, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "$1 datos se quedaron fuera (demasiado grandes, privados o imposibles de guardar). La lista está en manifest.json."],
];

export default { strings, rules } satisfies PluginStrings;
