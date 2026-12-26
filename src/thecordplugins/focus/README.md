# Focus

Two features that use the same data, each with its own switch in the plugin settings: the notification profiles ("Focus") and the "what did I miss" panel ("Recap").

## Focus: the profiles

A profile has a name and says:

- what stays silent while it is on: all servers or chosen servers and channels, all direct messages and groups or only the chosen ones (a thread follows its channel);
- which people always get through and which words always get through;
- if you want, the schedule: days of the week and time ranges. A range that goes past midnight belongs to the day it starts on.

You start with three editable examples (Work, Game, Night), all off and with their schedule off. One profile is on at a time, or none.

"Silent" means: no Windows notification, no sound, no pop-up from the Anteprima plugin for that message. Unread markers and mention counters stay as Discord draws them: nothing is lost. Calls are not touched and always ring. A message from a person who always gets through is never silenced, in any chat.

How to change profile:

- the round button at the top of the server list (a click opens the menu with the profiles); while a profile is on the button is colored and carries its name, and the tooltip says how many messages it has silenced;
- the "Focus Keybind" (default Alt+F): turns Focus off, or turns the last profile used back on;
- the schedule. It acts only when a range starts or ends: a profile turned off by hand inside its range stays off until the next range, and one turned on by hand is not turned off by a schedule that did not turn it on.

Silenced messages are counted per chat while the profile is on. The count restarts each time it is turned on.

Other plugins that show their own pop-ups ask `isMessageQuiet(message)` in `quiet.ts`. Anteprima does (`anteprima/popup.ts`, one line after its own check).

## Recap: what did I miss

When you come back after being away (Discord not in the foreground or the PC idle for longer than the threshold, 30 minutes by default), when Discord starts, or when a Focus profile ends, a notice bar appears at the top with two numbers and the "Open recap" button. You can ignore it or close it. The panel opens only if you ask: from the bar, with the "Recap Keybind" (default Alt+R), with the `/recap` command, from the menu of the Focus button.

In the panel, in this order, and every row leads to the message:

1. mentions and replies to your messages;
2. direct messages and groups with unread messages;
3. messages from the people who always get through (the union of the lists of all profiles);
4. the liveliest conversations in the channels you really use (most messages and reactions), with the first three lines. "You really use" = not muted and read in the last 30 days, or you wrote there in this session;
5. what Focus silenced, per chat.

No requests to Discord. While Discord is open the plugin keeps a light count in memory from the message events the client receives anyway: 400 important lines (direct messages, mentions, replies, people who always get through), 1500 normal lines, 20000 channel-time pairs for the counts, 4000 reactions; the text is cut to 140 characters. For the time Discord was closed there is only what Discord's stores know at start (unread and mention counts): the panel shows those numbers and says so in one line.

## Where the data is

- `DataStore`, key `focus-profiles`: the profiles.
- `DataStore`, key `focus-state`: the active profile, what turned it on, since when, count of silenced messages per chat.
- `DataStore`, key `focus-last-seen`: the last time Discord was open (written every 2 minutes), to say how long it was closed.
- The Recap's message count is only in memory and disappears on closing.

## Files

- `logic.ts`: all the decisions (schedule, "is this message silent?", ranking of the recap, present/away), with no import from Discord.
- `profiles.ts`, `quiet.ts`: profiles, active profile, counts; the question for other plugins.
- `recap/tally.ts`, `recap/RecapModal.tsx`: count in memory, notice, panel.
- `ui/FocusButton.tsx`, `ui/ProfilesPanel.tsx`: button in the server list, profiles in the settings and edit window (servers, channels, chats and people are chosen from lists, no IDs to type).
- `lang/`: eleven languages for the Lingua plugin. Names and texts written by people sit in elements with the class `tc-focus-markup` and are not translated.

## Where the code comes from

- Notification hook: patch on `NotificationStore`. The first replacement is ours, checked on Discord's web bundle of 2026-11-20; the second uses the anchor of Vencord OnePingPerDM (`src/plugins/onePingPerDM/index.ts`, GPL-3.0-or-later) and is a fallback if the first stops matching.
- Button: the engine's `ServerListAPI`, like Vencord ReadAllNotificationsButton.
- Text of the keybinds ("alt+f"): the small parser already used by Vocale (`vocale/customstream/hotkey.ts`).
- The rest is written here.

## Not verified live

Nothing was tested inside Discord. In particular: that the patch applies and that badges and unread markers stay after it; that the button appears in the server list; that the notice bar is visible and gets translated; Discord's `IDLE` event for the idle PC; the flashing of the icon in the Windows taskbar, which Focus does not touch. The placeholders of the search fields stay in English (Lingua only translates text, not attributes).

The tests of the pure logic are outside the repository (throwaway scripts): schedule, "silent or not" table, ranking of the recap, present/away.
