# Comprimi (compression)

Part of the Chat plugin. When you attach an image or a video that is over the upload limit, instead of Discord's refusal ("Your files are too powerful") a window appears that offers to shrink it so that it fits. The smaller copy lands in the message box as a normal attachment. Nothing is sent automatically.

## Options (Settings > THE CORD > Plugins > Chat)

- `compressFiles` (on, needs a restart): turns everything on or off.
- `compressWithoutAsking` (off): shrinks right away, without the question. The window still appears, with the progress and Cancel.
- `compressLimit` (0): limit in MB to shrink to. 0 = the one Discord gives in that chat. Useful if the limit cannot be read, or if you want a lower one.

## How it works

**The limit.** It is the larger of the user's (10 MB without Nitro, 50 MB with Nitro Basic, 500 MB with Nitro) and the server's (50 or 100 MB with boosts). It is read from Discord (`getUserMaxFileSize` and the server's features). If it cannot be read it is taken as 10 MB and the window says so.

Note: Discord's refusal window today only triggers above 20 MB, even if the real limit is 10: between 10 and 20 MB Discord lets the file through and refuses it later, at upload. Comprimi uses the real limit, so it catches those files too.

**Videos.** They are re-encoded inside the program itself with WebCodecs (the browser's encoders, usually those of the graphics card), through the Mediabunny library. The result is an MP4 with H.264 and AAC; where those are missing, a WebM with VP9 or VP8 and Opus.

- The bitrate is computed from the available space (10% under the limit) and the duration, audio included.
- If there are too few bits per pixel the resolution goes down: the original one, then 1080, 720, 480, 360. Before going down, a 50 or 60 fps video drops to half its frames. It is never enlarged.
- If the copy still comes out over the limit it tries once more, only once, with lower numbers.
- If it does not fit at any watchable quality it says so with the numbers (duration, kbps available, kbps needed, how many minutes would fit) and produces nothing.
- Audio (two channels at most) and rotation are kept. Only the first video track and the first audio track are taken.

**Images.** They are redrawn on a canvas and re-encoded: a JPEG stays a JPEG, everything else becomes WebP (which keeps transparency). The quality is found by binary search between 92% and 40%; the image is made smaller only if it does not fit even at 40%. The exception is an image with a side over 8192 pixels, which is first scaled down to that size.

**What stays as it is.** GIFs, animated images (APNG, animated WebP, animated AVIF) and everything that is not an image or a video. If they come alone Discord does what it always does, and a notice at the bottom says that this type cannot be shrunk. If they come together with files that can be shrunk they appear in the window with the same sentence and are not attached.

**The window.** One row per file: name, current size, expected size, resolution and quality of the copy, progress bar. Files are processed one after the other. Cancel really stops the work and frees the memory. During encoding Esc and clicking outside do not close the window, so that minutes of work are not thrown away by mistake. If everything goes well the window closes by itself; if a file did not work out it stays open with the reason.

## Data

None. Nothing is saved to disk and no network request is made: files are read and written in memory. A video is read in pieces (never all at once); the copy is in memory once, twice while the final file is written.

## Where it comes from

- The two hooks are taken from Equicord's FileUpload plugin (`src/equicordplugins/fileUpload/index.tsx`, GPL-3.0-or-later): the patch on Discord's size check and the interceptor of the `UPLOAD_ATTACHMENT_ADD_FILES` action. The way of reading the limit also comes from there.
- The copy goes back to the message box with `UploadHandler.promptToUpload`, the Discord function that drag and drop uses too (already in the engine, Gifs uses it as well).
- Mediabunny (`mediabunny` on npm, MPL-2.0) is a new dependency of the project. None of its files is copied here. It does not use WebAssembly; its workers only serve functions that are not used here. It adds about 520 KB to the program, run only at the first video.
- Everything else (calculations, window, queue, images) is written for THE CORD.

## What was tested and what was not

Tested outside Discord:

- The calculations (`maths.ts`) on a table of cases, with a script.
- The patch and the names used, on the bundle of an installed Discord (build of 2026-11-20): the patch finds a single module and applies.
- Videos and images in Chrome 156 on one PC (Nvidia card): five test videos, all under the limit at the first attempt, 5 to 14 times faster than their duration; rotation kept; Cancel stops within a few milliseconds.

Not tested live inside Discord: the window, the interceptor, the copy going back to the message box, the limit read with Nitro or on a boosted server, the encoders available inside Discord (they may differ from Chrome's).

## Known limits

- The measurements come from a single PC. An encoder that overshoots by more than 10% triggers the second attempt, which doubles the time.
- The Windows AAC encoder starts at 96 kbps: in very long videos the audio weighs. With 10 MB, a video of up to about 4 minutes fits.
- HDR videos come out in SDR, with colors that may change.
- Files for slash commands and bot windows do not go through here: for those Discord's refusal applies.
- With Nitro the copy can reach hundreds of MB, all in memory.
