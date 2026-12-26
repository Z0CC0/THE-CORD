# Gifs

Everything about GIFs, in a single plugin.

## Picker that stays open

After sending a GIF the picker does not close. Ctrl+click sends and closes like normal Discord; Shift+click pastes the link in the chat instead of sending it (Discord's own behavior).

## Picker that opens on Favorites

The GIF picker opens on the Favorites category instead of the trending ones. Option "openOnFavorites" (needs a restart). Patch taken from Vencord's BetterGifPicker plugin (GPL-3.0-or-later).

## GIF maker

Right click an image, a video or a GIF in chat (also in the viewer): "Make GIF". Right click a result in the picker or a GIF in a folder: "Edit GIF". A window opens with the preview and three modes:

- None: resizing only;
- Caption: white band on top with the text (font from the installed ones, size);
- Bubble: speech bubble, click on the preview to place the tip, slider for the base.

Width and height from 32 to 1024; "gifMakerMaxWidth" and "gifMakerMaxHeight" (1024x576) are the limits of the size proposed automatically. "Send" uploads the GIF to the current channel as an attachment, "Export" saves it to disk. Option "gifMaker" to turn it all off. The last choices (size, mode, text, font) are remembered from one time to the next.

How it works: animated images (GIF, WebP) are decoded by the browser's decoder (ImageDecoder), videos (Discord's GIFs too, which are mp4) are played once and sampled at 30 fps, at most 200 frames; encoding uses `gifenc` (255-color palette). The download goes through the main process (`native.ts`, only Discord/Tenor/Giphy/Klipy hosts, 50 MB at most) to avoid CORS and CSP, falling back to fetch from the renderer.

Adapted from Equicord's GifMaker plugin (GPL-3.0-or-later): see the provenance lines at the top of the files in `maker/`. Compared with the original: no Google Fonts catalog (a call to a private Google API at every start, blocked by the CSP anyway), nine system fonts instead; no `gifuct-js` (not in the repository), ImageDecoder instead.

## Folders

Besides Favorites, folders of your own inside the GIF picker. Right click a GIF in chat or a result in the picker: "Add to folder", then a folder or "New folder". Right click a folder: info, rename, delete. Right click a GIF inside a folder: info, copy URL, move, remove. Import, export and complete deletion from the plugin settings.

The folders come from Equicord's GifCollections plugin (GPL-3.0-or-later), adapted: see the provenance lines at the top of the files in `collections/`.

## Farming

In the settings, field "farmChannels": one or more channel IDs. Every GIF sent in those channels ends up in a folder `farm-<channel name>`:

- live, via Flux (`MESSAGE_CREATE` and `MESSAGE_UPDATE`, because Tenor embeds arrive after the message);
- in the past, with a page-by-page scan of the history (100 messages per call, one second of pause, one channel at a time). The position is saved: if Discord closes, it starts again from where it was. A scan stopped with Stop or by an error stays stopped, even after a restart, until you press Resume.

The "Farming status" panel shows for each channel the saved GIFs, the state of the scan and errors, with the buttons Scan / Resume / Stop / Forget progress.

The expired links of a folder are renewed when you open it: the most recent GIFs first, at most 500 links per round, one second between requests, five minutes of silence if Discord refuses.

What counts as a GIF: `gifv` embeds (Tenor, Giphy, Klipy), image embeds with a `.gif` URL, `image/gif` attachments. Duplicates are discarded by URL.

## Data

Folders: Discord's IndexedDB, key `gif-collections-collections`. Farming progress: key `gifs-farm-progress`.

## WhatsApp stickers as GIFs

Written for THE CORD, code in `stickers/`. It opens from the "Import stickers" button in the settings or by right clicking a channel ("Import stickers here").

- On iPhone stickers are not reachable files: you drag them from WhatsApp Desktop into the window (WhatsApp passes them as files with no extension, recognized by their bytes). WebP, PNG, GIF or JPEG files chosen from disk work too.
- Each sticker becomes a GIF, animated if the sticker is, with a transparent background: palette with one-bit alpha and each frame clearing the previous one. Size 160, 256 or 512 px.
- A GIF in a folder needs a link: the stickers are sent once, 10 per message, in the channel given in the window, then they end up in the chosen folder ("WhatsApp" by default) with the ids of the message, so expired links are renewed as for the other GIFs saved from chat. A channel only you can see is the best choice.
- A sticker already imported (same bytes) is skipped in later imports too: fingerprints in DataStore `gifs-imported-stickers`.

Tested on 2026-11-02 in a Chromium browser: a real WhatsApp sticker and a test animated WebP (12 frames, 80 ms) become GIFs with transparent corners, correct colors, correct timing and no trails between frames. The upload to Discord has not been tested live yet.
