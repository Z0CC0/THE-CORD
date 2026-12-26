# THE CORD

<p>
  <img alt="Windows 11" src="https://img.shields.io/badge/Windows-11-000?style=flat-square">
  <img alt="macOS 15+" src="https://img.shields.io/badge/macOS-15+-000?style=flat-square">
  <img alt="Discord 1.0.9275 on Windows, 0.0.429 on macOS, build 700817" src="https://img.shields.io/badge/Discord-1.0.9275%20Windows%20%C2%B7%200.0.429%20macOS%20%C2%B7%20build%20700817-5865F2?style=flat-square&logo=discord&logoColor=white">
</p>

> [!IMPORTANT]
> **This project is closed and no longer supported.** I have stopped updating it, so it is not guaranteed to work with current or future versions of Discord.
>
> This does not rule out future updates: requests for fixes can be opened in the [issues](https://github.com/Z0CC0/THE-CORD/issues) and may be considered, with no promise of an answer or a fix. You are free to [fork it](#modify-it) and carry it on.

A client mod for the Discord desktop app: 13 plugins, one per topic, each made of features with their own switch. The interface is in English and 11 other languages.

The engine (injector, webpack patcher, settings pages, updater, plugin API) derives from [Vencord](https://github.com/Vendicated/Vencord). THE CORD is not affiliated with Vencord or Discord.

- Client mods are against Discord's Terms of Service: using one can put your account at risk.
- It works only with the regular Discord app, built on Electron, not with the native Rust client ("Phoenix").

## Install

You need [Git](https://git-scm.com), [Node.js](https://nodejs.org) 22 or newer, and [pnpm](https://pnpm.io) (`npm i -g pnpm`).

```bash
git clone https://github.com/Z0CC0/THE-CORD.git
cd THE-CORD
pnpm install --frozen-lockfile
pnpm build
```

On macOS, open Discord once after installing or updating it, before `pnpm inject`: macOS checks a new version the first time it starts and blocks it if it is already modified.

Close Discord completely, tray icon included, then:

```bash
pnpm inject
```

This downloads Vencord's command-line installer and points Discord at the `dist/` folder of your clone, so **keep the folder where it is**: if you move it, run `pnpm inject` again. When Discord starts, **THE CORD** appears in its settings.

To remove it, close Discord and run `pnpm uninject`.

On Windows you can double-click the scripts in [`windows/`](windows) instead:

| Script | What it does |
|---|---|
| `install.cmd` | Builds and installs into Discord |
| `uninstall.cmd` | Removes THE CORD from Discord |
| `build.cmd` | Builds only |
| `update.cmd` | Pulls the latest commits and builds |
| `update-engine.cmd` | Merges the latest Vencord engine and builds |
| `restart-discord.cmd` | Restarts Discord |

It was developed and used on Windows, where the current Discord version is 1.0.9275 (26 December 2026). On macOS it was tested on 26 December 2026 with Discord 0.0.429 (build 700817) on macOS 27.2, Apple Silicon: it installs and all 13 plugins start. The engine and the installer also support Linux, but THE CORD has not been tested there. Some features (such as the Spotify media keys and the confirmation before Discord updates) are Windows only.

## Plugins

All of them are in Settings > THE CORD > Plugins. The names are Italian; each folder has a README with options, stored data and limits.

| Plugin | What it does |
|---|---|
| [Anteprima](src/thecordplugins/anteprima/README.md) (preview) | Last message under every DM, and pop-ups inside Discord with the text of new messages |
| [Chat](src/thecordplugins/chat/README.md) | Scam shield for links and files instead of Discord's generic warnings, message translation (Google, DeepL, Kagi), chat export in 9 formats, compression of files over the upload limit, animations always on |
| [Focus](src/thecordplugins/focus/README.md) | Notification profiles with people, words and schedules that always get through, and a recap of what you missed |
| [Gifs](src/thecordplugins/gifs/README.md) | Picker that stays open, folders, automatic collection from chosen channels, caption editor, WhatsApp stickers imported as GIFs |
| [Interfaccia](src/thecordplugins/interfaccia/README.md) (interface) | Discord's layout as pieces to move, resize, hide or float, with ready-made layouts, a visual builder and a code view |
| [Libreria](src/thecordplugins/libreria/README.md) (library) | Every image, video, GIF, file and link of your chats in one searchable place, stored on your PC |
| [Lingua](src/thecordplugins/lingua/README.md) (language) | THE CORD's own interface in 11 languages |
| [Musica](src/thecordplugins/musica/README.md) (music) | Spotify that keeps playing while you talk, and a player at the bottom left |
| [Profili](src/thecordplugins/profili/README.md) (profiles) | Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships, free username search |
| [Pulizia](src/thecordplugins/pulizia/README.md) (cleanup) | Hides Nitro, Shop and Quests advertising. It only hides: nothing is unlocked or faked |
| [Rivela](src/thecordplugins/rivela/README.md) (reveal) | Deleted and edited messages, in chat and in a log on your PC; hidden channels; names instead of IDs; voice, friend and server event log |
| [Sistema](src/thecordplugins/sistema/README.md) (system) | Backup and restore of settings and data, to a folder or a git repository; Discord updates only after you confirm |
| [Vocale](src/thecordplugins/vocale/README.md) (voice) | Stream preview without joining, your own picture as your stream's preview, custom stream info, fake mute and deafen |

The scam shield and compression in Chat, and the Focus, Interfaccia, Libreria, Pulizia and Sistema plugins, are newer and have had little everyday use. Their READMEs list what has not been verified inside Discord.

## Where your data is

Settings, QuickCSS and themes are in the `THE CORD` folder of your application data (`%APPDATA%\THE CORD` on Windows). Plugin data (GIF folders, message log, library, layouts, profiles) is in Discord's IndexedDB, and saved files are in subfolders of the same `THE CORD` folder. The Sistema plugin backs all of it up. Nothing is sent to a server of this project: there is none.

## Modify it

```text
src/
  thecordplugins/   THE CORD's plugins: start here
  shared/brand.ts   the visible name, to change in your own fork
  userplugins/      your private experiments, ignored by git (create it)
  everything else   the engine, from Vencord
windows/            scripts to double-click
docs/               how plugins and patches work, how to inspect Discord
scripts/            build tools
packages/           type definitions
browser/            web build, from Vencord
patches/            fix for a lint dependency
AGENTS.md           project rules, components and translations
```

To add a plugin, create `src/thecordplugins/<name>/index.ts` (or `index.tsx`):

```ts
import definePlugin from "@utils/types";

export default definePlugin({
    name: "MyPlugin",
    description: "What it does",
    authors: [{ name: "You", id: 0n }],
    start() {
        console.log("Hello from MyPlugin");
    }
});
```

Run `pnpm build`, restart Discord and turn it on in Settings > THE CORD > Plugins.

Check your changes with:

```bash
pnpm build
pnpm testTsc
pnpm lint
```

The updater inside Discord follows the `origin` remote of the clone it was built from, so a fork updates from the fork.

### Updating the engine

When a Discord update breaks the client, the fix usually comes from Vencord. On Windows run `windows/update-engine.cmd`. By hand:

```bash
git remote add upstream https://github.com/Vendicated/Vencord.git
git fetch upstream main
git replace --graft $(git rev-list --max-parents=0 main) a846785482f96c50f1160a04217e1e90283d2ec1
git merge upstream/main
```

The first and third lines are needed only once per clone. This repository starts from a single commit, so the third line tells git which Vencord commit the engine comes from. Expect conflicts, mostly on Vencord plugins that THE CORD does not include. The merge brings Vencord's whole history with it: squash it into one commit if you do not want that in your repository.

## License

[GPL-3.0-or-later](LICENSE). You can use, change and redistribute THE CORD, as long as modified versions you distribute stay under the same license, with their source code. It cannot be released under a more permissive license such as MIT, because it derives from GPL code.

## Credits

- [Vencord](https://github.com/Vendicated/Vencord) by Vendicated and contributors: the engine and several plugins (GPL-3.0-or-later).
- [Equicord](https://github.com/Equicord/Equicord): parts of Anteprima, Chat, Gifs, Profili, Pulizia and Vocale (GPL-3.0-or-later).
- Testcord: message log and event log in Rivela, chat export by sirphantom89, fake voice states and stream info presets in Vocale (GPL-3.0-or-later).
- [customStream-Vencord](https://github.com/MrTopQ/customStream-Vencord) by TopQ: custom stream preview (GPL-3.0-or-later).
- [FrequencyWords](https://github.com/hermitdave/FrequencyWords) by Hermit Dave: word lists for the username search (CC-BY-SA-4.0).
- [mediabunny](https://github.com/Vanilagy/mediabunny): video compression (MPL-2.0).

The source files say which piece comes from where.
