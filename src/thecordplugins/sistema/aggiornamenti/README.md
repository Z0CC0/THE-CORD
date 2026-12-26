# Discord updates only after confirmation

Part of the Sistema plugin. Holds the updates of the Discord desktop app until you confirm them. **It holds two layers out of three**: the app and the native modules yes, the web interface no. And the web interface is the one that carries the class names and webpack modules that patches and CSS hook into: an update that breaks the hooks can therefore still arrive at every start. Below is why, with the points of Discord's code it was read from.

Off by default. Windows x64 only, stable channel: it is the only combination read and checked.

## The three layers

Read on 2026-11-21 on Discord stable 1.0.9269. Discord's files are minified: the line numbers refer to the copy made readable with `js-beautify`; next to them is the webpack module number, which can also be found in the original file.

- `B` = `app-1.0.9269\resources\_app.asar` → `bundle.js` (the bootstrap)
- `C` = `app-1.0.9269\modules\discord_desktop_core-1\discord_desktop_core\core.asar` → `bundle.js`

### 1. The app (host) and 2. the native modules

They update together, with a single mechanism. The modules are tied to the host version (they are in `app-1.0.x\modules\<name>-<version>`).

- Who updates: `updater.node`, a native module in Rust next to `Discord.exe`. The bootstrap loads it with `require` (`B` module 98713, lines 3704-3714) and talks to it with JSON messages `[id, request]` (`_sendRequest`, 3727-3739); the answers come back to `_handleResponse` (3745-3780).
- When: the `UpdateToLatest` request goes out once in the splash window (`B` module 55754, `updateUntilCurrent`, 2093-2130) and then about once an hour, asked by the page (`C`, `checkForUpdatesWithUpdater`, 5321-5335, and `installBackgroundUpdates`, 414-424). The log `%APPDATA%\discord\logs\Discord_updater_rCURRENT.log` confirms it: one `UpdateToLatest` line every hour on the hour.
- What it asks the server: `https://updates.discord.com/distributions/app/manifests/latest?channel=stable&platform=win&arch=x64`, without an account. The answer holds the host version (`full.host_version`), the modules and `required_update`.
- If it finds a new host it installs it in an `app-1.0.y` folder and at the next start Discord moves to that one (`_startCurrentVersionInner` and `_hostUpdateNeeded`, 3820-3849).

**The switches one would expect to use no longer exist.** `SKIP_HOST_UPDATE` and `SKIP_MODULE_UPDATE` belonged to the old updater: they do not appear in `B` and `C` (zero occurrences). Those that exist, and why they are not good:

- `ALLOW_OPTIONAL_UPDATES` in `settings.json` (`B` module 84740, line 101): stops nothing. It only says at start that an optional update can be done later, in the background; the hourly check always passes it as `false` (`C`, 4997-5002). Besides, the server today declares every update required: in the log `manifest required_update state: Some(true)`.
- `USE_PINNED_UPDATE_MANIFEST` plus a file `pinned_update.json` (`B` module 65197, lines 219 and 233-244): this is the "official" hold, but if the file is missing, damaged or refused by the updater Discord shows a fatal error and closes (line 242, `fatal`, module 24771 lines 1089-1105). One wrong file and Discord no longer starts: rejected.
- `NEW_UPDATE_ENDPOINT` towards an address that does not answer: the splash window keeps retrying. Rejected.
- `disableUpdater` in `build_info.json` (`B` module 90289, 680-690): it is in Discord's folder, which is not to be touched, and changes the way modules are found.

**What this plugin does.** No Discord files, no `settings.json`. `native.ts` runs in the main process before Discord's code (`src/main/index.ts` imports `./ipcMain`, which loads the plugins' `native.ts` files, and only at the end requires `./patcher`, which starts Discord). If the option is on at start:

1. it intercepts the `require` of `updater.node` and hands Discord the same module, with the updater object in which only the `command` method has been replaced;
2. when `UpdateToLatest` arrives and the hold applies, it answers itself with `"Ok"`, the same answer the updater gives when there is nothing to install (`_handleResponse`, line 3759). Discord goes on as if it were up to date;
3. every other request (installed versions, installing a module that is needed, cleanup) goes to the real updater unchanged.

Before answering in place of the updater it makes the check that Discord itself makes before starting without updating (`B` module 55754, `tryFailOpen`, 2143-2157): the last successful update lists the required modules and they are all there; in addition the host on disk must be the one running. If something does not add up, or if there is any error, the request goes to the real updater. If the plugin or THE CORD is removed, nothing is left behind: Discord updates as before.

**Knowing there is an update without taking it.** In place of the updater's request, `native.ts` asks the server the same question (same address, no account, no cookies, at most once every 10 minutes) and compares the version with the installed one. It downloads nothing. When one is waiting a notification appears inside Discord; clicking it you choose:

- **Update now**: lifts the hold for 30 minutes and restarts Discord, which updates itself in the splash window. The confirmation warns that layouts made with the interface builder may break and that the restart loads the most recent web interface anyway. After the update the hold starts again by itself on the new version.
- **Later**: no reminders for 24 hours.

The same "Update now" is in the settings panel, with "Check now".

**Expiry.** The hold ends by itself after "Hold Max Days" days (14 by default, from 1 to 30) from the day the update was first seen waiting. From then on Discord updates as always. If the update server stops answering for the same number of days, the hold ends all the same: something that can no longer be seen is not held back. Turning the option off takes effect at once; turning it on needs a restart.

### 3. The web interface: not held

- Where it comes from: the main window loads `https://discord.com/app?_=<current time>` (`C`, `WEBAPP_ENDPOINT` 4961-4977, `WEBAPP_PATH` 4978-4984, `loadMainPage` 5069-5070). That `?_=` changes at every start on purpose, so the page is never taken from the cache.
- How to recognize a build: the page carries `window.GLOBAL_ENV.BUILD_NUMBER` and `VERSION_HASH`; the server sends the same hash in the `X-Build-Id` header. The page lists about a thousand files `/assets/<name>.<hash>.js` and `.css`: the hash is part of the name, so a file never changes. It is the page that decides which build is loaded.
- What is on disk: `%APPDATA%\discord\Cache` (363 MB when measured) is Chromium's HTTP cache and contains the `/assets/` files already downloaded, including the 12 MB main bundle of two builds. It is not an installed copy: precisely the page that says which files to use is missing, and the cache throws files away whenever it wants. `Code Cache` is emptied at every start (`C`, 5135-5138).
- How often it changes: in the two builds that could be observed, one a day (18 and 19 November).

**Why it was not built.** To hold it one would have to hand the window a saved copy of the page in place of the server's, staying on the `discord.com` address (otherwise login and data are not visible). From the main process there are three ways, and none was tested live:

- `protocol.handle("https")`: makes **all** of Discord's https traffic go through us. An error there stops every request.
- `webRequest.onBeforeRequest`: can only cancel or redirect, and a redirect changes the address. Besides, these hooks have a single slot per session, already taken by Discord (`C`, line 6408) and by the engine (`src/main/csp/index.ts`, lines 143-167).
- the Chromium debugger on the window (`Fetch.fulfillRequest` on the document only): it is the most precise, but it detaches when you open the developer tools and how it gets along with a remote debugging port, when one is in use, is not known.

On top of that there are two things that cannot be known from the code: how long Discord keeps the files of an old build on its servers (all that was seen is that the previous day's is still there), and how the servers treat an account that shows up for days with an old build number. That is not an experiment to make blindly with a real account. The rule was to build it only if the code that was read showed it to be safe: it does not.

**What there is instead.**

- The panel shows the web build in use and since when; "Check now" asks the server for the latest (a `HEAD` request to `discord.com/app`, without an account) and says whether a restart would change it.
- "Warn Web Build Change" (off by default): notification at start when Discord has loaded a new build, with the previous number and the current one. It does not stop it: it tells you the likely cause if something is out of place.
- While Discord stays open the build does not change: it changes only at a start or a reload (Ctrl+R).

## Where the data is

- `sistema\aggiornamenti.json` in THE CORD's data folder: host version, waiting update and since when, last check, "later" and "update now". It is valid for one host version; with a new one it starts from zero.
- `DataStore`, key `sistema-hold-web-build`: web build in use and since when.
- Options in the settings of the Sistema plugin: "Hold Discord Updates", "Hold Max Days", "Warn Web Build Change".

## Risks

- **Security**: a held host does not receive the fixes of Chromium and Discord. For this reason the expiry cannot be removed.
- **Drift**: the web interface is always the latest and runs on an old host. If a web build requires a newer host, Discord may show a notice of its own or work badly in some part; the remedy is "Update now".
- **Update already downloaded**: if Discord has already installed a new host before the hold was active, at the next start it moves to that one. The hold does not prevent it, on purpose.
- **"Check for Updates"** in Discord's menu, with the hold active, answers that there is nothing.
- **Discord changes the updater**: if `updater.node` changes name, place or protocol, the hold no longer hooks in and Discord updates by itself. The panel says so ("Not holding").

## Not verified live

None of this has run inside Discord: it could not be started when this was written.

- Verified: the points of Discord's code quoted above; the address and shape of the update server's answer and the `X-Build-Id` header (anonymous requests); the loading order in the already compiled `patcher.js`; the logic of `native.ts` against a fake updater that imitates Discord's code (update held, option off, "update now", expiry, half-done installation, errors: in all the error cases the request reaches the real updater).
- To be tested: that the `require` of `updater.node` really goes through the hook; that the updater object accepts the replacement of `command` (if not the panel says "Not holding" and Discord updates); the answer of `command_blocking`; the notification, the confirmation and the restart with "Update now"; the panel in the settings.
- Windows ARM, macOS and Linux: not read, the hold does not activate there. PTB and Canary: the code accepts them (same question to the server with their channel name) but they were not checked.

## Nothing copied

Written from scratch. No code taken from other client mods.
