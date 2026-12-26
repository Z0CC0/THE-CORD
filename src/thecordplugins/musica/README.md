# Musica

Spotify while you are in Discord: it does not pause while you talk, and a player above the account panel at the bottom left shows what is playing. On by default.

## What it does

- **No automatic pause**: Discord does not pause Spotify when you talk in a voice channel for more than 30 seconds.
- **Listen along without Premium**: Discord's client treats the connected Spotify account as Premium. This patch has no switch of its own.
- **Player**: cover, title, artists, album, seek bar, and buttons for shuffle, previous, play/pause, next and repeat. It needs Spotify connected in Discord's Connections. It shows only while there is a track and an active device, and hides after 5 minutes of pause.
  - Click the cover to enlarge it; right click it for "Open Album", "View Album Cover" and the volume.
  - Click the title, an artist or the album to open it in Spotify; right click to copy its name or link.
- **Media keys without Premium**: Spotify's Web API accepts playback commands only from Premium accounts. When Spotify answers that Premium is required, play, pause, next and previous are sent as Windows media keys. For the next 10 minutes they go straight to the keys, then the Web API is tried again.

## Options (Settings > THE CORD > Plugins > Musica)

- `noSpotifyAutoPause` (on, needs a restart): no pause while you talk.
- `keepSpotifyActivityOnIdle` (off, needs a restart): keeps showing what you listen to in your status while you are idle.
- `player` (on): shows the player.
- `hoverControls` (off): shows the player buttons only when the mouse is over it.
- `matchBackground` (on): the player takes the color of the background behind it, and text and icons turn black or white for the best contrast. It follows theme changes.
- `mediaKeysFallback` (on): the media keys described above.
- `previousButtonRestartsTrack` (on): "previous" restarts the track if it has been playing for more than 3 seconds.
- `useSpotifyUris` (off): opens links in the Spotify app instead of the browser.

## Files

- `index.tsx`: the plugin and its patches.
- `PlayerComponent.tsx`, `SeekBar.ts`, `spotifyStyles.css`, `hoverOnly.css`: the player.
- `SpotifyStore.ts`: playback state from Discord's events, and the commands to `https://api.spotify.com/v1/me/player` with the token Discord already has for the connection.
- `background.ts`: the match with the background.
- `native.ts`: the media keys, in the main process. One PowerShell process is started at the first key press and kept alive; it only accepts the next, previous and play/pause keys.
- `settings.ts`: the options.
- `lang/`: eleven languages for the Lingua plugin.

## Where it comes from

- Vencord SpotifyCrack (GPL-3.0-or-later): no automatic pause, listen along, activity kept while idle.
- Vencord SpotifyControls (GPL-3.0-or-later): the player. `PlayerComponent.tsx`, `SeekBar.ts` and `SpotifyStore.ts` are from commit 443688b.
- The media keys and the match with the background are in files with no other origin noted.

## Limits

- Volume, seek, shuffle and repeat need Spotify Premium: the media keys do not cover them.
- The media keys work only on Windows. They go to whichever app holds the media session, which may not be Spotify.
- Only the "Premium required" answer triggers the media keys. Any other failure of play, pause, next or previous (network, expired token, too many requests) is only written to the console.
