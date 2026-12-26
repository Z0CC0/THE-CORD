# Libreria

One place for every image, video, GIF, file and link that has gone through your chats. Discord's search looks at one server at a time; this is a gallery over all chats together.

**Everything stays on your PC.** The plugin sends nothing to anyone and has no server of its own. It saves only addresses and surrounding data (who, where, when, name, size), not the files: the previews are served by Discord when you open the window.

## What it collects

Only from what the client already receives, without one extra request: new messages (`MESSAGE_CREATE`), edited ones (`MESSAGE_UPDATE`, because embeds arrive after the message) and those loaded when you open or scroll a chat (`LOAD_MESSAGES_SUCCESS`).

- One item per attachment, embed or link, not per message. Types: image, video, GIF, audio, file, link.
- Stickers and emojis do not count. The same file twice in the same message is a single item. A link and its embed are a single item, even when the embed has an address different from the one written (youtu.be that becomes youtube.com).
- Forwarded messages give their attachments and links, marked as forwarded.
- A deleted message does not make its items disappear: they stay, marked "Deleted".
- Ephemeral messages (those only you can see) are skipped.

Where it collects (plugin settings):

- direct messages and groups: yes;
- servers: by default only the channels you open in this session, because the live traffic of servers is huge. There is an option for all channels, and one for none;
- age-restricted channels (NSFW): no, unless you turn the option on;
- right click a channel, a group or a person, under "Library of this chat": "Do not collect here" excludes that chat.

With the plugin off it collects nothing.

## The window

It opens from the button in the title bar (next to the inbox), by right clicking a channel or a person ("Library of this chat", "Library of this person") and from the settings.

- Three views: Media (grid of previews), Links (title and site), Files (name, size, type; audio is here too).
- Filters that add up: person, chat or server, date range, text in the file name, link or title. Sorted by date or size.
- On an item: click to open, right click to go to the message, copy the link, download, see only that person or that chat, forget it. An item forgotten by hand does not come back when the message is loaded again.
- At the bottom: "Forget this chat" (with a chat chosen in the filter) and "Forget everything", both with a confirmation.

Only the visible rows are in the page, and the previews go through Discord's proxy at the size of the tile.

## Expired links

Links to files on Discord's CDN expire. The window renews only those on screen, with the same call the Gifs plugin uses (`gifs/collections/refreshUrl.ts`, the same one Discord uses): at most 50 addresses per request, one request every 2.5 seconds, never the same address twice. In addition, a single request when you open, copy or download an expired item. If Discord refuses, it stops for five minutes instead of trying again. With the window closed no request is made. It is turned off with the "renewLinks" option.

## Data

- IndexedDB `TheCordLibreria`, in the Discord profile on your PC. Two stores: `items` (one record per item) and `names` (the last seen name of people, chats and servers, to label what Discord no longer knows).
- Excluded chats: DataStore, key `libreria-excluded`.
- Limits: 50000 items and 730 days of message age (options "maxItems" and "maxAgeDays", 0 = no limit). Beyond that, the oldest go away.
- The line in the settings says how many items there are and roughly how much space they take. It is an estimate from a sample.

## Measurements

Taken on 2026-11-21 outside Discord, on a real IndexedDB (headless Chrome, temporary profile) with 50000 test records:

- space: between 30 and 52 MB according to Chrome, depending on when it compacts; the plugin's estimate said 34 MB;
- writing: about 0.1 ms per record, in groups of 400; a group already seen (a chat opened again) costs 10 ms and rewrites nothing;
- first page of a view (300 items): 5-7 ms;
- list of people, chats and servers for the filters: 57, 8 and 2 ms;
- a text search that finds nothing reads the whole view: 0.45 s, in slices, without blocking the window;
- count of a whole view: 0.2 s, in parallel with the first page.

The extraction (message -> items) was tested with a separate script on hand-written messages: 34 checks, all passed.

## Where it comes from

Written for THE CORD. From others:

- the patch that adds the button to the title bar finds the module like Vencord's VencordToolbox plugin (`src/plugins/vencordToolbox/index.tsx`, GPL-3.0-or-later), and uses the same component for the icon;
- for expiring links it uses `gifs/collections/refreshUrl.ts` and `gifs/collections/url.ts` of this repository (adapted from Equicord's GifCollections).

## Not verified live

None of this was tested inside Discord. In particular:

- the title bar patch and the icon component: checked on Discord's code of 2026-11-20 read from the cache, not running;
- the look of the window ("xl" size, height, drop-down menus of the filters);
- the previews of videos (`format=webp` on the proxy: it is how Discord asks for them) and the download of files;
- the renewal of expired links;
- the items of messages made of components (bots): the shape is taken from the documentation, not from real messages.
