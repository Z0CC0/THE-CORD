# Sistema: backup

Saves the state of THE CORD to a folder of your choice and, if you want, to a git repository. After a Discord update that wipes the mod, or a reinstallation, you choose the folder again (or download the repository) and restore.

## What goes into the backup

- **Engine settings**: which plugins are on and every option. Read with the engine's `exportSettings` (`src/api/SettingsSync/offline.ts`), put back with `importSettings`. The `settings.json` file has the same format as the engine's export, so it can also be imported from the "Backup & Restore" section on the main THE CORD settings page.
- **QuickCSS** (`quickCss.css`) and the list of themes (it is in the settings).
- **Theme files** of the themes folder (`themes/`): the engine's backup does not have them, but without them the list of enabled themes points to files that no longer exist.
- **Plugin data** in the engine's DataStore (GIF folders, harvest progress, Vocale's images...): one file per key in `datastore/`.
- **Rivela's message log** (`rivela-log/`): only if you turn the option on.

## What stays out

- **The Discord token**: never read or written. The code does not touch localStorage, cookies or Discord's stores.
- **Keys and passwords of other services** in the plugins' options (today: Chat's DeepL key and Kagi session). They are recognized from a list and from the option's name (API, access or private key, token, session, password, secret, cookie, webhook...), so a new plugin is covered without touching the code. They stay out until you turn on "Include keys and passwords"; a restore keeps the ones already on the PC.
- **Private logs**, until you turn on "Include Rivela's logs": Rivela's message log (a separate IndexedDB), its event log (`rivela-events`), the old archive (`rivela-deleted`, `rivela-raw:`) and the engine's notification log (`notification-log`).
- **Rivela's attachment files** (`DATA_DIR/rivela/attachments` and the `rivela-file:` keys): never.
- **Large data**: a key over the limit (10 MB by default) stays out until you turn on "Include large data". The keys left out are listed in `manifest.json` (`skipped`).
- The engine's `native-settings.json` (CSP rules and the like): it is not part of the engine's export.

## What the folder looks like

```
<chosen folder>/
  the-cord-backup/
    manifest.json      format version, date, THE CORD version, counts, sha256 of every file
    settings.json      settings + QuickCSS (engine format)
    quickCss.css
    datastore/         <name>-<hash>.json per key, binary parts in <name>-<hash>.<n>.bin
    themes/            the themes' .css files
    rivela-log/        only with the option on
    LEGGIMI.md         steps to restore, in Italian and English
    .gitattributes     "* -text": git must not touch line endings, or the hashes no longer match
```

DataStore values can contain things JSON cannot write. `serialize.ts` marks them with `$tc`: Blob, File, ArrayBuffer, typed arrays, DataView, Map, Set, Date, RegExp, BigInt, undefined, NaN, Infinity, -0, Error. Binary parts over 2 kB become separate `.bin` files, smaller ones stay in the JSON as base64. A value that refers to itself or contains an unexpected type is not saved and ends up in `skipped`.

If nothing has changed since the previous backup, the files are not rewritten and no commit is made.

## Where the data is on the PC

- `DATA_DIR/sistema/backup-state.json`: the chosen folder, the address of the repository, the outcome of the last backup. The folder is chosen only from the dialog opened by the main process: the renderer never passes a path.
- `DATA_DIR/sistema/safety/<date-time>/`: the copy made before each restore (the last 3). It contains the settings with the keys, the themes and only the DataStore keys that the restore overwrites.
- A folder inside `DATA_DIR` is refused: it would disappear together with what it has to protect.

## Git

- Optional. It starts if you enter an address or if the folder is already a repository (it has its own `.git`).
- Commands: `init`, `remote add/set-url`, `add --all -- the-cord-backup`, `commit` with a dated message, `push --set-upstream origin HEAD` if sending is on; `pull --ff-only` for "Pull and restore"; `clone` for "Restore from a git address".
- `execFile` with arguments as a list, never a shell. Accepted addresses: `https://host/path` and `git@host:path`. Refused: everything that starts with `-`, spaces, other protocols (`http`, `ssh://`, `file`, `ext::`, local paths), addresses with a user name, password or token inside.
- Access: what git already has (credential manager, SSH keys). A password is never asked for, saved or passed. In automatic backups the credential manager cannot open windows (`GCM_INTERACTIVE=never`).
- Only `the-cord-backup/` is committed: other files in the folder are not touched.
- If git is missing, there are no credentials or the push is refused, the panel says so with git's message. The files in the folder are still a valid backup.
- If git has no name and email configured, the commit carries "THE CORD" as author.
- Private repository: that is your responsibility. The panel says so where you enter the address.

## When it runs

- "Back up now" button.
- By itself (option on by default, but idle until you choose a folder): 5 minutes after the last change to the settings, never more than once an hour; 90 seconds after start if there were changes left without a backup or if the last backup is older than the chosen days (3 by default).
- Changes to plugin data only (for example a GIF added to a folder) do not start the backup: they go into the next one.

## Restore

1. The main process checks the format version (a newer one is refused entirely) and the sha256 hash of every file. A missing or changed file blocks everything.
2. A window shows the date, number of plugins, data, themes, and what will be replaced. It needs your confirmation.
3. The safety copy is saved.
4. Settings and QuickCSS, DataStore keys, theme files and, if present, Rivela's log (added, nothing is deleted) are applied.
5. A restart is offered. Until the restart the automatic backup stays idle.

DataStore keys that are on the PC but not in the backup stay where they are. "Undo the last restore" puts the safety copy back: the keys the restore had added from nothing stay.

## Copied from others

Nothing. It reuses the engine's `exportSettings`/`importSettings` and, for the log, `getAllLogs`/`importLogRecords` of `rivela/registro/db.ts`, without modifying them.

## Tested and not tested

Tested outside Discord, with throwaway scripts: serializer (round trip of all types), address check, keys and passwords, file names, all the main-process functions (writing, manifest, hashes, damaged or newer backup, safety copies) and the git sequence against a local repository (commit, push, refused push, pull, clone with `core.autocrlf=true`).

Not tested live: the panel in the settings, the folder choice window, the real reading of settings and DataStore, the restore inside Discord, the restart, the automatic backup, git towards a real server (credential manager, SSH).
