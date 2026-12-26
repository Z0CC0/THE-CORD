# Rivela

Shows what Discord hides or forgets. Four Vencord plugins (GPL-3.0-or-later) and two from Testcord merged into one, each behind its own switch in the plugin settings.

## Deleted and edited messages (`eliminati/`)

Deleted messages stay in chat in red, edited ones show their previous versions, as long as Discord keeps them in memory. Options: look ("Delete Style": red text, red background, or collapsed behind a header like messages from blocked users; the last two need a restart), what to keep (deleted, edits, removed attachments), whom to ignore (bots, yourself, users, channels, servers by ID). From Vencord MessageLogger.

## Message log (`registro/`)

Testcord's MessageLoggerTestcord, ported as it is and running next to `eliminati/` as in Testcord it ran next to MessageLogger. Switch: "Message Log" (needs "Deleted Messages" on and a restart).

- **what it records**: every deleted or edited message of every chat, including those you are not looking at, in a database on your PC (IndexedDB `TestcordMessageLoggerIDB`, the same name as Testcord). Incoming messages stay in memory ("Memory Cache Limit"), so a deletion is recorded even in a channel never opened; when you open a channel, the recorded messages that are no longer there are marked as deleted. Ghost pings (deleted messages that mentioned you) have their own category and notification.
- **in chat**: when you reopen a channel, even after a restart, the recorded deleted messages come back in red (the first 200 per channel, 50 for webhooks; the rest with "Load All Deleted Logs" in the right-click menu of the open channel or of one of its messages) and the edits come back under the message.
- **cleanup (THE CORD)**: in the plugin settings, "Message Log Cleanup" lists the chats with recorded messages (how many deleted and how many edited, the fullest at the top, with search); "Delete" on a row deletes that chat's data, "Clear everything" that of all of them, protected ones included, always after a confirmation. Unlike Testcord's menu items, every cleanup also removes from disk the saved attachments that no remaining message uses.
- **where it opens**: "Open logs" button in the plugin settings (with "Run maintenance"), right click a message, a channel, a user or a server, "Message Logger" item (log of that channel, user, server or author; blacklist and whitelist; emptying the log of a channel or a server), or the `/messagelogs` command with an optional search. In the window: filters (all, deleted, edited, ghost pings), advanced search (`from:`, `channel:`, `guild:`, `has:attachment`, `is:protected`...), messages protected from the cleanup, exporting and importing JSON backups (including those made with Testcord).
- **files**: with "Save Images" the attachments of deleted messages are downloaded to disk (up to 12 MB, extensions in "Attachment File Extensions") in the `rivela/attachments` folder inside THE CORD's data folder, or in the one chosen with "Choose Image Cache Dir"; "Open Attachments Folder" opens it.
- **other**: silent deletion of your own messages ("Silent Delete Mode", off by default), "Delete Message (Hide From Message Loggers)", anti-antilog (blocks the nonce trick, keeps embeds and attachments removed with an edit), automatic cleanup ("Message Limit", "Retention Days", "Maintenance Interval Minutes").

Changed compared with Rivela's old archive (`archive.ts`, `cache.ts`): that one kept only deleted messages, with the edits only in memory, and did not notice deletions that happened while the channel was not loaded; the options "Keep Deleted After Restart", "Save Deleted Images", "Cache Incoming", "Cache Limit" and "Show Archived In Chat" are gone. The old archive is imported once into the new log as deleted messages, with the saved files moved to the attachments folder; then the old keys are deleted. Anyone who had "Save Deleted Images" on finds "Save Images" on.

Left out from Testcord: the button in the top bar and the two buttons in the channel bar (THE CORD does not have that API: the right-click menu takes their place), the OSINT analysis and `/osintlogs` (THE CORD does not have that toolkit), the import from MessageLoggerEnhanced (a plugin that does not exist here), the Toolbox entry, the backups folder (Testcord did not use it). Two patches are no longer needed on this version of Discord: the one that avoided reloading messages when jumping to a deleted message (that point of the code no longer exists) and the one on `blob:` videos (Testcord applied it only with MessageLogger off).

## Hidden channels (`canali/`)

The channels you cannot see appear in the list with a lock (or in gray with a crossed-out eye): name, topic, who is in voice, who can enter. The messages stay hidden, Discord does not send them. Since November 2026 Discord has been closing this: where it already has, channels show as "No Access" and nothing can bring them back. From Vencord ShowHiddenChannels.

## Names and replies (`utenti/`, `risposte/`)

Mentions that Discord shows as an ID or @unknown-user get the user's name; replies with "Message could not be loaded" load the original. By default as soon as they appear on screen, with "Fix Right Away" off only on mouse hover. From Vencord ValidUser and ValidReply.

## Event log (`eventi/`)

A log of what happens around you, kept on your PC (IndexedDB, key `rivela-events`) and readable after a restart:

- **voice**: who joins, leaves or moves, mutes or unmutes the microphone, deafens, is muted by a moderator, starts or ends a stream, in the voice channels you can see;
- **friends**: added, removed, blocked, unblocked, requests sent, received or cancelled;
- **servers**: those you join or leave (a kick looks like leaving); members who join, leave, are banned or timed out, when Discord sends the event (small servers or with the member list loaded; bans only if you have the permission to see them).

Options: "Event Log" (master switch), one switch per category ("Log Voice Events", "Log Friend Events", "Log Server Events"), "Max Events" (how many to keep, 0 = no limit, default 10000).

It opens from the "Open the event log" button in the settings or by right clicking a server, a channel or a DM ("Event log", already filtered on that server). In the window: filters (all, voice, your voice, friends, servers), server menu, search by name, channel or text, pages of 40, "Save as .txt" to export what is shown, "Clear shown" to delete it. Double click a row to open the channel; right click: open profile, copy user ID, username, channel ID.

Ported from Testcord EventLogs (GPL-3.0-or-later). Left out: the part on deleted and edited messages (`eliminati/` and `registro/` already do it), mentions ("ping", Discord already has the inbox), the "account disconnected" entry and the button in the top bar with the unread counter (THE CORD does not have that API; the context menu and the button in the settings take its place).

## Languages

All texts are translated into the eleven languages in `lang/`, used by the Lingua plugin.
