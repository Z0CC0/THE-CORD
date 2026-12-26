# Sistema

What keeps THE CORD itself safe. Options in Settings > THE CORD > Plugins > Sistema.

- **Backup** (`backup/`): settings, CSS, themes and plugin data in a folder of your choice, with optional git, and restore. See `backup/README.md`.
- **Discord updates only after confirmation** (`aggiornamenti/`): holds the Discord program and its modules until you confirm. Discord's web interface cannot be held: see `aggiornamenti/README.md`. Off by default, never tested live.

The two parts each have their own `native.ts` (main process), re-exported by `native.ts`, and their own `lang/` folder.
