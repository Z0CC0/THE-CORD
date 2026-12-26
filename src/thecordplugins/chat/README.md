# Chat

Things about messages and links, in a single plugin. Options in Settings > THE CORD > Plugins > Chat.

## Trusted links and files

- `trustDomains`: opening a link no longer shows the "untrusted domain" popup.
- `trustFiles`: downloading a file no longer shows the "potentially dangerous download" popup.

Both are on by default and need a restart. They come from Vencord's AlwaysTrust plugin (GPL-3.0-or-later), see `trust.ts`.

## Scam shield

Chat removes Discord's two generic popups; the shield (Scudo) brings them back only where they are needed: when a link, a file or a message really looks like a scam, a line under the message says why, and opening it asks for confirmation again. Everything is local, no address leaves the PC. Details and limits in `scudo/README.md`.

## Compression of files that are too big

A file over the upload limit is not refused: a window offers to shrink it (videos and images), shows how much quality it will lose and puts it back in the message box as a normal attachment. Nothing is sent by itself. Details and numbers in `comprimi/README.md`.

## Animations always on

`alwaysAnimate`: avatars, emojis, banners, nameplates and gradient roles move without hovering over them. On by default, needs a restart. It comes from Vencord's AlwaysAnimate plugin (GPL-3.0-or-later), see `animate.ts`.

## Translation

This is Vencord's Translate plugin (GPL-3.0-or-later) brought into Chat (`translate/`, `native.ts`), with the automatic translation of incoming messages added.

### What it does

- **On demand**: right click a message > "Translate" (below "Copy Text"), or the translate icon in the bar that appears when hovering over the message. The translation appears under the original with "(translated from <language> - Dismiss)"; "Dismiss" removes it.
- **Incoming, automatic** (`autoTranslate`, off by default): every incoming message is translated and shown under the original, with the same line. A message is not translated if it is already in the target language, if the translation is identical to the original, or if it contains no letters (only links, emojis, mentions, numbers). One request per message, the last 500 are cached; errors show no alerts, they are written to the console only once.
- **Your messages, before sending** (`autoTranslateSent`, off by default): what you write is translated into the chosen language before it goes out. It can also be turned on with Shift+click or right click on the button in the chat bar; the first time a confirmation appears. While it is on the button is green and, if `showAutoTranslateTooltip` is on, "Auto Translate Enabled" appears at every send.

### Where the options are

- `service`: Google Translate (default, no key), DeepL Free, DeepL Pro, Kagi Translate. DeepL wants the API key in `deeplApiKey` (shown only with DeepL chosen); Kagi wants the session token in `kagiSession` (shown only with Kagi chosen). DeepL and Kagi go through the main process (`native.ts`), Google through the renderer (`translate-pa.googleapis.com`, allowed by the engine's CSP). If the DeepL key is missing it goes back to Google; if the DeepL quota is used up, the same with a notice.
- The "Customize translation languages & Auto-Translate" button (at the bottom of the options) or a click on the button in the chat bar: opens the "Translate" window with the four languages (from/to for incoming messages, from/to for yours) and the switch for the translation of your messages. The target languages start from Discord's language (with DeepL, from `en-us` as in Vencord); changing service resets them. The language names in the window stay in English: there are too many for the Lingua dictionaries.
- `chatBarButton`: shows or hides the button in the chat bar.
- `showSourceLanguage`: with the option off the line under the translation becomes "(Dismiss)".
- Filters of the automatic translation: `skipOwnMessages`, `skipBotMessages`, `ignoredServers`, `ignoredChannels`, `ignoredUsers`. The "Auto translate here" item in the right-click menu of a channel, thread, group or DM turns automatic translation on or off in that channel only, without touching `autoTranslate`: with `autoTranslate` off the channel goes into `translatedChannels` (the channels translated anyway), with `autoTranslate` on turning it off puts it in `ignoredChannels`. The choice made on the channel wins over the list of ignored servers.
- Automatic translation sends two messages at a time to the translator. After a refusal (429, 403, no network) it sends nothing for 5 seconds, then twice as long at each further refusal, up to 5 minutes. An edited message waits 2 seconds for the edits to finish.

### Notes

- The old options `targetLanguage`, `excludedLanguages` and `minimumConfidence` no longer exist: at the first start `targetLanguage` (if it was a Google code) becomes the target language of incoming messages and the three keys are deleted.
- Difference from Vencord's Translate: Vencord's `autoTranslate` option is called `autoTranslateSent` here; `autoTranslate` is the translation of incoming messages.

## Download chats

From Testcord: the messages half of the Exporter plugin by sirphantom89 (GPL-3.0-or-later), code in `esporta/`. It opens from the button in the chat bar (`exportChatBarButton`) or by right clicking the channel or the DM, "Download chat".

- One file per chat, in 9 formats: HTML, TXT, MD, JSON, JSONL, CSV, XML, YAML, BBCode.
- You can choose several chats. The list has DMs and groups, plus the channel you open the window from.
- It reads the whole history, one page of 100 messages per second, with the same pause between one chat and the next. It works by itself: you can close the window and go on using Discord. Turning the plugin off stops it and saves what was read.
- If Discord asks to slow down (429) the wait appears in the progress line and "Stop and save" interrupts it; from then on the pages go out further apart (up to one every 5 seconds). If the requested wait is over 60 seconds, or at the fourth 429 on the same page, it saves the partial file and stops.
- "Stop and save", or an error halfway, saves what was read so far in a file ending in `_partial`. It does not resume from where it stopped.
- "Save the last file again" saves the last file again from memory, with no requests to Discord: useful if the save window was closed or saving failed. It only covers the last file, until the next download.
- The HTML page loads by itself only images and videos from Discord's hosts (embed images go through Discord's proxy); an unreadable record of Rivela's log is skipped, the others stay.
- The "Download chat" item does not appear on categories, forums, media channels and directories: they have no messages of their own.
- "Deleted messages" adds the deleted ones kept by Rivela's log.

Photos, videos and files are not downloaded: the file holds the links, and Discord's links expire. Differences from Testcord: no member list, because it saved the bio, roles and dates of every user of a server; no reading of the token by hand, it goes through Discord's RestAPI; one page per second instead of 4; the partial file, which the original threw away; the HTML page cannot run scripts and checks links and names written by others.
