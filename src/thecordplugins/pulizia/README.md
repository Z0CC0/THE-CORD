# Pulizia

Hides Discord's advertising for those who do not have Nitro. Hiding only: no quest completed, no reward claimed, nothing unlocked or faked, no request sent on the user's behalf. With "Quests" on the client stops asking the servers for quests (the request is not made, it is not faked).

One switch per group. Defaults: Quests, Nitro, Shop, Locked Emojis, Other Notices on; Server Boosts and Apps And Activities off.

## How it works

- **Rendering patches**: they remove the entry point (tab, bar, button). They apply from the restart (`restartNeeded`).
- **Two run-time filters**, the same for all groups, with the lists of names in `lists.ts`:
  - notice bar at the top (NoticeStore): a hidden type is skipped, so a real notice that comes after it is still seen;
  - pop-ups, coachmarks, "new" badges, announcement windows (dismissible contents): a hidden content never becomes the candidate. It is not marked as dismissed on Discord's side.
  These two follow a switch change at once (at the next redraw).
- **CSS** on `data-settings-sidebar-item` (a stable attribute Discord uses to scroll to the entries), in a stylesheet of the plugin. At once, and removed by `stop()`.
- Idle cost: zero. No observers, no timers.

## Surfaces

Reliability: **high** = find and match tested on bundle 678976; **medium** = find identical to Equicord's on a lazy chunk that the local copy of the bundle does not have, or a selector on an attribute that was not seen rendered; **low** = depends on a name Discord can change without notice.

Quests
- Quests tab in direct messages (+ arrow-key navigation): patch, high.
- Quest bar above the user panel: patch on the lazy "QuestBar" component, high; in addition the request for the quest to show is not made.
- Quest in "Active Now" (friends page): patch, high (find from Equicord questify).
- Quest icon in the member list: patch, high (questify).
- Quests tab in Discover: patch, high (questify).
- Quest previews in chat: patch, medium (lazy chunk, find from questify).
- Pop-ups, "new quest" badge, introductions, orbs: dismissible contents filter, high for the names present today, low for future ones.
- Notices at the top (Quest app, progress interruption): notice filter, high.
- Requests `/quests/@me` and `/quests/decision` (the latter also sends the server list): not made, high (questify).

Nitro
- Nitro tab in direct messages (+ arrows): patch, high (Equicord declutter).
- Gift button in the message box: patch, high (declutter).
- Notices at the top: offers, expiring trials, discounts, "reactivate", gift reminders, partner promotions: notice filter, high.
- Nitro pop-ups, badges and announcement windows (trial, referral, super reactions, 1 GB files, marketing): dismissible contents filter, high today, low for new names.
- Nitro entry in the settings: CSS on `nitro_panel` (key seen live on 2026-11-22), medium.
- "Nitro emoji packs" banner at the top of the emoji picker: CSS on the class `discoveryHeader_`, fragile (changes with Discord builds).

Shop
- Shop tab in direct messages (+ arrows): patch, high (declutter).
- Game offers card above the user panel (GameExitPromoPanel): patch, high.
- Shop pop-ups and badges, orbs, wishlist: dismissible contents filter, high today.

Locked Emojis
- Categories of emojis from other servers usable only with Nitro: two patches, high (declutter).

Server Boosts (off)
- Boost progress bar above the channels: patch, medium (lazy chunk, find from declutter).
- Boost pop-ups for members: dismissible contents filter, high. Those for administrators stay.
- Server Boost entry in the settings: CSS, medium.

Apps And Activities (off)
- App button in the message box: patch, high.
- Pop-ups advertising apps and activities: dismissible contents filter, high.

Other Notices
- "Download the app", "connect Spotify", YouTube, survey notices: notice filter, high.
- Prompts to connect game accounts, Meta Quest and Xbox coachmarks: dismissible contents filter, high.

## What cannot be removed cleanly, and why

- "File too large" window with the Nitro offer: it is also the only notice that the file does not go out; the Nitro part is in a lazy chunk the local copy does not have. Left alone.
- Nitro and Shop pages reached from a direct link: they stay reachable, only the entry is hidden. The Quests page has a redirect to the direct messages when the plugin starts and when Discord connects.
- Upsells inside the profile editor (effects, decorations, themes) and the sticker and soundboard pickers: lazy chunks, no verifiable find. They stay, except those that go through the pop-up filter.
- Super reaction button and its switch in the picker: lazy chunk, no verifiable find. The filter only removes the educational pop-ups.
- The whole Billing section (declutter removes it): it holds Gift Inventory and Subscriptions, useful even without Nitro. Only the Nitro entry is hidden.
- "Quest completed" badge and orbs on other people's profiles: they are theirs, not advertising aimed at the user. Left alone.
- Side effect of the blocked requests: Discord waits for "quest bar loaded and empty" for some suggestions (activity sharing at first use, invitation to adopt the server tag, connecting a game account). With Quests on those suggestions do not appear; the share button opened by hand works.
- New promotions with new names: they appear until the name is added in `lists.ts`.

## Where it comes from

- Equicord `src/equicordplugins/declutter/index.tsx`: tabs above the direct messages, arrow-key navigation, gift button, locked emojis, boost bar.
- Equicord `src/equicordplugins/questify/index.tsx`: quest requests, Active Now, member list, Discover, previews in chat. Only the parts that hide; automatic completion and the rest were not taken.
- NoticeStore, dismissible contents, QuestBar, GameExitPromoPanel, app button, names in `lists.ts`, settings attributes: read from the web bundle of 2026-11-20 (build 678976).

Nothing was tested live.
