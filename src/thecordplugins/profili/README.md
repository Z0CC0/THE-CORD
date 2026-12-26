# Profili

Everything about profiles and members, in a single plugin. Each feature has its own switch in the plugin settings; those that touch the patches need a restart.

## Profile popout

What opens with a click on a name or an avatar. A drop-down, `profilePopout` ("Profile Popout", needs a restart), with three choices:

- **Discord's popout**: Discord's normal popout;
- **Popout with every role shown** (default): the popout with the role list already expanded, without the "show more" button (from Vencord's AlwaysExpandRoles plugin, GPL-3.0-or-later; `roles.ts`);
- **The full profile instead of the popout**: the full profile right away instead of the popout (from Equicord's AlwaysExpandProfiles plugin, GPL-3.0-or-later; `expandProfiles.ts`). The popout module was not in the local snapshot of the bundle, so the patch was not tested locally: if it does not apply, a message is written to the console and the rest of the plugin works all the same.

Up to the previous version there were two switches (`expandRoles`, `expandProfiles`): at the first start the plugin converts them into the matching choice and deletes them.

## Platform indicators

Desktop / mobile / web / console / VR icons next to people, colored like their status. Option `platformIndicators` plus three separate positions: `indicatorsInMemberList` (member list), `indicatorsInProfiles` (badge in the profile), `indicatorsInMessages` (next to the name in messages). `colorMobileIndicator` makes Discord's "on mobile" dot follow the color of the status even if it is not online (from Vencord's PlatformIndicators plugin, GPL-3.0-or-later). Code in `platform/`.

## Timeout duration

How long a member's timeout still lasts, with a countdown. Option `timeoutDuration`; `timeoutDisplay` chooses whether to see it in the tooltip of the timeout icon or next to the icon, in red (from Vencord's ShowTimeoutDuration plugin, GPL-3.0-or-later). Code in `timeout.tsx`.

## Implicit relationships

An "Implicit" section appears in the Friends tab: the people you talk to often but who are not your friends (those Discord uses for its suggestions). Option `implicitRelationships`; `sortByAffinity` sorts them by how much you interact with them. Anyone who shares no server with you and is not already cached is not shown, and is asked for from Discord only once per session (from Vencord's ImplicitRelationships plugin, GPL-3.0-or-later). Code in `relationships/`.

## Find free usernames

It opens by right clicking yourself ("Find free usernames") or from the button in the settings. Code in `usernames/`, written for THE CORD: Testcord has no plugin to copy.

- "Try a name": checks one specific name.
- Filters on the list, which do not use up checks: Italian words, English words or pronounceable invented names, of 3, 4 or 5 letters, required letters, start and end.
- Click a name to check it, click a free one to copy it. "Check them all slowly" checks them by itself while Discord is open, even with the window closed.

It uses the public check of Discord's registration page, without your token: it does not weigh on the account and does not use up the limit of the username change window. The limit is tight: on 2026-11-01 the 21st request in about a minute got a block of 2097 seconds (35 minutes). For this reason requests are counted here: after 18 in a 38-minute window the plugin pauses by itself, before reaching Discord's block (count and pause are kept on disk). If a block comes anyway, it waits for the requested time; at the second block in a row the search stops. "Check them all slowly" checks at most 200 names per session, then stops until Discord is restarted. The numbers are constants at the top of `usernames/checker.ts`. The request goes out without a referrer, so the address of the open channel does not travel with it. Answers are kept on disk for 14 days and the pause survives restarts. If Discord asks for a captcha the search stops. Words from FrequencyWords by Hermit Dave (CC-BY-SA-4.0), the rarest first, because the common ones are almost all taken. Free means free now: Discord can still refuse a reserved name when you take it. The name is changed in Discord's settings.

## Languages

The plugin's strings are in `lang/`, one file per language, read by the Lingua plugin.
