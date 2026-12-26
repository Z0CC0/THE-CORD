# Anteprima

Read a message before opening the chat, in a single plugin. Each feature has its own switch in the plugin settings.

## Last message in DMs (`peek.tsx`)

Under each DM and group in the Direct Messages list you see the last message and how long ago it arrived. Option "Dm Preview" (needs a restart); "Preview Hide Muted" removes the preview from muted DMs and groups. From Equicord MessagePeek (GPL-3.0-or-later).

## Pop-ups inside Discord (`popup.ts`)

When a message arrives in a chat you are not looking at, a pop-up inside Discord says who wrote and what; a click opens the chat. It uses the engine's notification API (position and duration are in the THE CORD settings, Notifications). Options:

- "Popups": master switch;
- "Popup Direct Messages" and "Popup Groups": DMs and private groups (never the muted ones);
- "Popup Server Messages", a drop-down: none; following the notifications set in Discord for each server and channel (default); Discord's notifications plus every message from a friend. A muted server, category or channel never gives a pop-up, not even for friends: a friend only wins over "only mentions" and "nothing". Do Not Disturb does not stop them, on purpose;
- "Popup Length": how many characters to show;
- "Popup Only Focused": only while Discord is the active window. Otherwise Windows shows Discord's own notification, so the same chat gives a pop-up one time and not the next: this is the intended behavior, not a bug;
- "Popup Hide In Streamer Mode": no pop-ups in Streamer Mode;
- "Popup Ignore Users": user IDs that never give a pop-up.

Which messages get through follows Equicord ToastNotifications (GPL-3.0-or-later), cut down. Up to the previous version servers had two switches (`popupServers`, `popupFriendsInServers`): at the first start the plugin converts them into the matching choice and deletes them, together with three keys from even older versions (`popupRespectDnd`, `popupDMs`, `popupMentions`).

## Languages

All texts are translated into the eleven languages in `lang/`, used by the Lingua plugin.
