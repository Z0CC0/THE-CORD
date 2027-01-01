<p align="center">
  <img src="docs/cover.png" alt="THE CORD" width="100%">
</p>

<h1 align="center">THE CORD</h1>

<p align="center">
  A client mod for the Discord desktop app: 13 plugins, one per topic.<br>
  <b>Few large plugins, with a switch for every feature, in 12 languages.</b>
</p>

<p align="center">
  <img alt="version" src="https://img.shields.io/badge/version-0.1.1-d31313?style=flat-square">
  <img alt="Windows" src="https://img.shields.io/badge/Windows-11-000?style=flat-square">
  <img alt="macOS" src="https://img.shields.io/badge/macOS-15%2B-000?style=flat-square">
  <img alt="Linux" src="https://img.shields.io/badge/Linux-not%20supported-555?style=flat-square">
  <img alt="license" src="https://img.shields.io/badge/license-GPL--3.0--or--later-000?style=flat-square">
</p>

<p align="center">
  <a href="#install"><b>Download</b></a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="#how-much-it-weighs">How much it weighs</a> ·
  <a href="#build-it">Build it</a> ·
  <a href="https://github.com/Z0CC0/THE-CORD/releases">Changelog</a>
</p>

---

> [!WARNING]
> **This project is closed and no longer supported**: it may not work with current or future versions of Discord.
> Client mods are also against Discord's Terms of Service: using one can put your account at risk.

## What it is

A modification of the regular Discord desktop app, the one built on Electron. It adds its own plugins and a **THE CORD** page in Discord's settings. It does not work with Discord's native Rust client ("Phoenix").

The engine (injector, webpack patcher, settings pages, updater, plugin API) derives from [Vencord](https://github.com/Vendicated/Vencord). THE CORD is not affiliated with Vencord or Discord.

The interface is in English and 11 other languages. The names of the plugins are Italian.

Requests for fixes can be opened in the [issues](https://github.com/Z0CC0/THE-CORD/issues), with no promise of an answer. You are free to [fork it](docs/modify.md) and carry it on.

## What it does

**What you can do**

- **Messages:** see deleted and edited messages, the last message under every DM, and pop-ups with the text of new ones.
- **Chat:** get a warning on suspicious links and files, translate messages, export a chat in 9 formats, compress files over the upload limit.
- **GIFs:** keep the picker open, sort them in folders, write captions, import WhatsApp stickers.
- **Library:** search every image, video, file and link of your chats in one place.
- **Layout:** move, resize, hide or float the pieces of Discord's interface.
- **Focus:** notification profiles with people, words and schedules that always get through, and a recap of what you missed.
- **Voice and music:** preview a stream without joining, and keep Spotify playing while you talk.
- **Backup:** save and restore settings and data, in a folder or a git repository.

**What you can't do**

- **Unlock Nitro** or any paid feature: the Pulizia plugin only hides the advertising.
- **Use it in a browser or on a phone:** it is for the desktop app only.
- **Use it with Phoenix,** Discord's native client.
- **Install it with an installer:** it is built from the source.
- **Have everything on the Mac:** the Spotify media keys and the confirmation before Discord updates are Windows only.

All 13 plugins, one by one: [docs/plugins.md](docs/plugins.md).

## Good and not so good

**Good**

- **Few plugins, easy to find:** 13, one per topic. [Vencord](https://github.com/Vendicated/Vencord) lists more than 100 and [Equicord](https://github.com/Equicord/Equicord) more than 300.
- **A switch for every feature:** you turn on only the parts of a plugin you want.
- **No server of its own:** settings, message log and library stay on your computer.
- **Translated:** the plugins and the engine's pages are in 12 languages.

**Not so good**

- **It is closed:** Vencord and Equicord are maintained. When a Discord update breaks THE CORD, nobody is committed to fixing it.
- **Harder to install:** Vencord and Equicord have an installer, THE CORD needs Git, Node.js and pnpm.
- **Fewer features** than both, and no browser version.
- **Little everyday use** for the scam shield, compression, Focus, Interfaccia, Libreria, Pulizia and Sistema. Their READMEs list what has not been verified inside Discord.

## How much it weighs

| THE CORD 0.1.1 | Weight |
|---|---|
| The client, as added to Discord (4 files) | 3.7 MB |
| Source code, zip | 2.0 MB |
| Source code, extracted | 5.3 MB |
| Memory, CPU and video memory with the plugins on | Not measured |

Sizes of the files published on GitHub, read on 1 January 2027. The packages `pnpm install` downloads to build it are not counted.

## Install

| System | Download | Version |
|---|---|---|
| **Windows** 11 | the source code, with the commands below | 0.1.1 |
| **macOS** 15 or later | the source code, with the commands below | 0.1.1 |
| **Linux** | — | Not supported |

1. Install [Git](https://git-scm.com), [Node.js](https://nodejs.org) 22 or newer and [pnpm](https://pnpm.io) (`npm i -g pnpm`).
2. Download and build it:

   ```bash
   git clone https://github.com/Z0CC0/THE-CORD.git
   cd THE-CORD
   pnpm install --frozen-lockfile
   pnpm build
   ```

3. Close Discord completely, tray icon included, then run `pnpm inject`. It downloads Vencord's command-line installer and points Discord at the `dist/` folder of your clone.
4. Open Discord: **THE CORD** is in its settings.

**Keep the folder where it is:** if you move it, run `pnpm inject` again. The files attached to the releases are for the updater, they are not an installer.

On macOS, open Discord once after installing or updating it, before `pnpm inject`: macOS checks a new version the first time it starts and blocks it if it is already modified.

To remove it, close Discord and run `pnpm uninject`.

<details>
<summary>Windows: scripts to double-click instead of the commands</summary>

They are in [`windows/`](windows):

| Script | What it does |
|---|---|
| `install.cmd` | Builds and installs into Discord |
| `uninstall.cmd` | Removes THE CORD from Discord |
| `build.cmd` | Builds only |
| `update.cmd` | Pulls the latest commits and builds |
| `update-engine.cmd` | Merges the latest Vencord engine and builds |
| `restart-discord.cmd` | Restarts Discord |

</details>

<details>
<summary>The Discord versions it was used with</summary>

- **Windows:** developed and used there; the Discord version on 26 December 2026 was 1.0.9275.
- **macOS:** on 26 December 2026, with Discord 0.0.429 (build 700817) on macOS 27.2, Apple Silicon, it installs and all 13 plugins start.

</details>

## Your data

Settings, QuickCSS and themes are in the `THE CORD` folder of your application data (`%APPDATA%\THE CORD` on Windows), and so are saved files. Plugin data (GIF folders, message log, library, layouts, profiles) is in Discord's IndexedDB. The Sistema plugin backs all of it up.

Nothing is sent to a server of this project: there is none. If you translate a message, its text goes to the service you choose: Google, DeepL or Kagi.

## From the terminal

```bash
pnpm build      # compile into dist/
pnpm inject     # install into Discord, which must be closed
pnpm uninject   # remove it
```

For an AI or a contributor: [AGENTS.md](AGENTS.md).

## Build it

You need what [Install](#install) asks for. After a change, from the folder of the clone:

**Windows**

```powershell
pnpm build
pnpm testTsc
pnpm lint
windows\restart-discord.cmd
```

**macOS**

```bash
pnpm build
pnpm testTsc
pnpm lint
```

Then restart Discord. How to add a plugin, the folders and how to update the engine: [docs/modify.md](docs/modify.md).

## License

[GPL-3.0-or-later](LICENSE). You can use, change and redistribute THE CORD, as long as modified versions you distribute stay under the same license, with their source code. It cannot be released under a more permissive license such as MIT, because it derives from GPL code.

- [Vencord](https://github.com/Vendicated/Vencord) by Vendicated and contributors: the engine and several plugins (GPL-3.0-or-later).
- [Equicord](https://github.com/Equicord/Equicord): parts of Anteprima, Chat, Gifs, Profili, Pulizia and Vocale (GPL-3.0-or-later).
- Testcord: message log and event log in Rivela, chat export by sirphantom89, fake voice states and stream info presets in Vocale (GPL-3.0-or-later).
- [customStream-Vencord](https://github.com/MrTopQ/customStream-Vencord) by TopQ: custom stream preview (GPL-3.0-or-later).
- [FrequencyWords](https://github.com/hermitdave/FrequencyWords) by Hermit Dave: word lists for the username search (CC-BY-SA-4.0).
- [mediabunny](https://github.com/Vanilagy/mediabunny): video compression (MPL-2.0).

The source files say which piece comes from where.
