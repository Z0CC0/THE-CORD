# Vocale

Things about voice channels, in a single plugin. Each feature has its own switch in the plugin settings.

## Stream preview

Right click someone who is Live ("View stream preview") to see a snapshot of their screen share without joining the channel. It is the periodic thumbnail Discord already serves; it exists only while the person is Live, and only after the first upload (a few seconds after the start): if it is not there yet, the notice "No stream preview available yet" appears. Option "Stream Preview". From Vencord BiggerStreamPreview (GPL-3.0-or-later); in this build of Discord reading from the store is not enough, so Discord's own fetch action is called first, as its component does on mouse hover.

## Custom preview of your stream

In place of a frame of your screen, Discord sends an image of your choice as the preview of your stream: the screen never leaves the PC. Discord uploads the preview when you go live and then every 5 minutes; whoever hovers over your stream or opens the voice channel receives the last upload (their copy can be up to 2 minutes old).

The gallery ("Change stream preview" by right clicking your stream, button next to your avatar in the account panel, or shortcut) shows what viewers see, when it was sent and when the next one goes out. Up to 5 profiles with 50 images each; click an image to send it next, drag to reorder, drag files in or paste with Ctrl+V to add them, Ctrl or Shift + click to select more than one. The images stay local (IndexedDB). PNG, JPEG, WebP and GIF formats up to 8 MB; Discord's preview is a JPEG, so only the first frame of a GIF is sent.

Options:

- "Custom Preview": master switch (needs a restart, because it activates the patches on Discord's uploader);
- "Preview Slideshow": always the same image, the next one every 5 minutes in order, or random without repeats until all have been shown (it can also be changed from the gallery);
- "Preview Gallery Hotkey" (default Alt+1);
- "Preview Panel Button": button next to the avatar (needs a restart).

From customStream-Vencord by TopQ (https://github.com/MrTopQ/customStream-Vencord, GPL-3.0-or-later), code in `customstream/`. If the images had been added with that plugin on the same Discord, they are copied at the first start.

## Stream info

What others see of your stream (what you are streaming, for how long) comes from your activity: while you are Live Discord adds the shared game. This group puts an activity of yours in its place, even when you are not streaming: even a game that does not exist, with any lines you like, and whoever looks at the preview of your stream sees that. Copy of Vencord's CustomRPC in Testcord's version with presets (GPL-3.0-or-later), code in `streaminfo/`.

- It is in the preview gallery (button next to the avatar or Alt+1), under the slideshow, not in the settings: row "Stream info" with Off / Always / Only while Live, and "Edit info" opens the fields. With "Custom Preview" off the gallery does not open: only then does the same row appear in the plugin settings, so an activity left on always has its switch.
- Type (Playing, Streaming with a Twitch or YouTube link, Listening, Watching, Competing), name, two description lines, large and small image (Imgur links too), two buttons, party size.
- Start time: none, since you opened Discord, time of day, custom in milliseconds, plus two modes added in THE CORD: "Since you went Live" and "Started some minutes ago".
- Presets: save and reload a whole combination; above the fields there is a preview of how others see it.

It needs activity sharing on in Discord's settings: if it is off a notice appears with the button to turn it on. Differences from CustomRPC: a preset saves only the activity fields, not all of Vocale's options; the Live state is followed from the change listener of `ApplicationStreamingStore` instead of the stream events; only the last requested send goes out and the activity is built only when it leaves; the cycle of the custom time follows the options (it starts and stops with them). Not verified live: the listener on the store and the row in the settings.

## Fake voice states (Fake Voice)

Copy of Testcord's FakeVoicePremium (GPL-3.0-or-later), code in `fakevoice/`. Others see you muted, deafened, with a webcam, stream or activity, but your audio does not change: you go on talking and hearing. It works by forcing `self_mute` / `self_deaf` / `self_video` in the voice state the client sends to the gateway, at two points: the patch on `voiceStateUpdate` and the wrapper on `socket.send`.

- "Fake Mute", "Fake Deafen", "Fake Stream", "Fake Game", "Fake Cam", "Cut Mic Transmission": what the button fakes when it is on.
- Button in the user panel ("User Area Button", needs a restart): click turns it on or off, right click opens the menu with all the items.
- "Presets": each entry becomes one more button in the panel with its own combination.
- Voice channel menu ("Context Menu") and audio device and webcam menu ("Device Context Menu").
- Shortcuts "Mute Keybind" and "Deafen Keybind", commands `/fakemute`, `/fakedeafen`, `/fakedeafen_mute`.

Differences from Testcord: there is no UserAreaAPI in the engine, so the buttons go through the user panel patch taken from Equicord UserAreaAPI; no icon color from TestcordHelper; the defects of the original fixed in place are marked in the code with `// THE CORD:` (leaving a preset button, plugin stop, start of the fake stream, active preset button, searches that fail). At the first start the old Vocale options ("Context Menu Items", "Slash Commands"), if present, become FakeVoicePremium's: fake mute and deafen on, stream, activity and webcam off, shortcuts ctrl+y and ctrl+u if the old defaults (ctrl+j and ctrl+l) had not been changed. Without those old options the defaults in `settings.ts` apply.

## Languages

All texts are translated into the eleven languages in `lang/`, used by the Lingua plugin. Sentences with numbers or profile names go through the `rules`.
