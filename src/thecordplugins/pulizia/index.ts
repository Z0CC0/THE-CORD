/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Pulizia: a quieter client for someone without Nitro. Only hiding: nothing is completed, claimed,
 * unlocked or imitated, and no request is sent; with Quests on, the client stops asking for quests.
 *  - render patches remove the entry points themselves (tabs, bars, buttons), one switch each group
 *  - two run-time filters keep promotions out of Discord's own queues: the notice bar (NoticeStore) and
 *    the pop-ups, badges and announcement windows (dismissible contents); names in lists.ts
 *  - CSS on stable attributes for the settings rows, in a <style> of our own (runtime.ts)
 * Every find was matched against the web bundle of 2026-11-20 (build 678976), except the two marked lazy.
 */

import definePlugin from "@utils/types";

import { translations } from "./lang";
import { isContentHidden, isNoticeHidden, leaveQuestHome, startRuntime, stopRuntime } from "./runtime";
import { settings } from "./settings";

const on = {
    quests: () => settings.store.quests,
    nitro: () => settings.store.nitro,
    shop: () => settings.store.shop,
    lockedEmojis: () => settings.store.lockedEmojis,
    serverBoosts: () => settings.store.serverBoosts,
    apps: () => settings.store.appsAndActivities
};

export default definePlugin({
    name: "Pulizia",
    description: "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Appearance", "Utility"],
    enabledByDefault: true,
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    isNoticeHidden,
    isContentHidden,

    patches: [
        // ---- shared filters: no predicate of their own, they serve every switch and read it at run time
        {
            // the bar at the top of the window: Discord walks its notice types in order and shows the first
            // that applies; a hidden type is skipped, so the next one (a real warning) can still show.
            // Vencord's NoticesAPI patches the same function on another line (src/plugins/_api/notices.ts)
            find: '"NoticeStore"',
            replacement: {
                match: /if\(null==(\i)\[(\i)\]\)continue;/,
                replace: "if(null==$1[$2]||$self.isNoticeHidden($2))continue;"
            }
        },
        {
            // the hook every pop-up, coachmark, "new" badge and announcement window goes through: a hidden
            // content is never the candidate, nothing is marked as dismissed on Discord's side
            find: "recurringDismissibleContentStates:void 0",
            replacement: {
                match: /(?<=\i=\i\.find\((\i)=>)(?=\(!\i\(\1\)\|\|\i\.includes\(\1\.content\)\))/,
                replace: "!$self.isContentHidden($1.content)&&"
            }
        },

        // ---- tabs above the direct messages list
        {
            // from Equicord, src/equicordplugins/declutter/index.tsx ("Above DMs section")
            find: 'tutorialId:"direct-messages"',
            replacement: [
                {
                    match: /"nitro-tab-group"\)/,
                    replace: "$&&&undefined",
                    predicate: on.nitro
                },
                {
                    match: /NAVIGATION_LINK\}\}\},"discord-shop"\)/,
                    replace: "$&&&undefined",
                    predicate: on.shop
                },
                {
                    match: /\.QUEST_HOME\)\},"quests"\)/,
                    replace: "$&&&undefined",
                    predicate: on.quests
                }
            ]
        },
        {
            // the same tabs for arrow-key navigation, so that it does not land on a hidden one;
            // from Equicord, declutter (the Quests line is ours)
            find: ".hasLibraryApplication()&&!",
            replacement: [
                {
                    match: /\i\.\i\.APPLICATION_STORE,/,
                    replace: "/*$&*/",
                    predicate: on.nitro
                },
                {
                    match: /\i\.\i\.COLLECTIBLES_SHOP,/,
                    replace: "/*$&*/",
                    predicate: on.shop
                },
                {
                    match: /,\i\.\i\.QUEST_HOME(?=\])/,
                    replace: "",
                    predicate: on.quests
                }
            ]
        },

        // ---- quests elsewhere
        {
            // the Quests tab in Discover; from Equicord, src/equicordplugins/questify/index.tsx
            find: "GLOBAL_DISCOVERY_SIDEBAR},",
            predicate: on.quests,
            replacement: {
                match: /\i\.\i(?=\.filter\(\i=>\(\i!==\i\.GlobalDiscoveryTab\.QUESTS)/,
                replace: '$&.filter(tab=>tab!=="quests")'
            }
        },
        {
            // the quest card in Active Now on the friends page; from Equicord, questify
            find: "`application-stream-",
            predicate: on.quests,
            replacement: {
                match: /(?<=let\{party:\i,onChannelContextMenu:\i,)quest:(\i)/,
                replace: "pulizia_quest:$1=null"
            }
        },
        {
            // the quest bar above the user panel: the lazy "QuestBar" component in the panels section
            find: 'name:"QuestBar",renderLoader',
            predicate: on.quests,
            replacement: {
                match: /(?<=let (\i)=\(0,\i\.\i\)\(\{createPromise:\(\)=>Promise\.all\(\[[^\]]*\]\)\.then\(\i\.bind\(\i,\d+\)\),webpackId:\d+,name:"QuestBar",.{0,1500}?)\(0,\i\.jsx\)\(\1,\{\}\)/,
                replace: "null"
            }
        },
        {
            // the game offer card in the same section, a shop campaign shown after you close a game
            find: 'location:"GameExitPromoPanel"',
            predicate: on.shop,
            replacement: {
                match: /return null==(\i)\?null:(?=\(0,\i\.jsx\)\(\i,\{campaign:\1,isOpen:)/,
                replace: "return null;"
            }
        },
        {
            // stop asking for quests: the current quests and the quest to show in the bar (the second request
            // also carries the guild list). Nothing is faked, the request is simply not made.
            // From Equicord, questify ("Prevents fetching Quests")
            find: 'type:"QUESTS_FETCH_CURRENT_QUESTS_BEGIN"',
            predicate: on.quests,
            replacement: [
                {
                    match: /(?<=if\(\i.\i.isFetchingCurrentQuests)/,
                    replace: "||true"
                },
                {
                    match: /(?=let [^;]+\.recordQuestRequestAttempt\()/,
                    replace: "return;"
                }
            ]
        },
        {
            // the quest icon next to a member's activity in the member list; from Equicord, questify
            find: '("ActivityStatus"),',
            predicate: on.quests,
            replacement: {
                match: /,hasQuest:(?=\i=!1)/,
                replace: ",pulizia_hasQuest:"
            }
        },
        {
            // quest embeds in chat. Lazy chunk, not in the bundle copy: find and anchor are Equicord's,
            // questify ("Subscribes each Quest message embed")
            find: ".GameProfileSources.QuestEmbed,",
            predicate: on.quests,
            replacement: {
                match: /(?<=function \i\(\i\)\{)(?=let\{quest:\i,location:\i,questContentPosition:\i,sourceQuestContent:)/,
                replace: "return null;"
            }
        },

        // ---- message box
        {
            find: '"sticker")',
            replacement: [
                {
                    // from Equicord, declutter ("Gift button")
                    match: /&&\i\.push\(\([^&]*?,"gift"\)\)/,
                    replace: "",
                    predicate: on.nitro
                },
                {
                    match: /&&\i\.push\(\(0,\i\.jsx\)\(\i,\{channelId:\i\.id,type:\i\},"appLauncher"\)\)/,
                    replace: "",
                    predicate: on.apps
                }
            ]
        },

        // ---- emoji picker: from Equicord, declutter ("Emoji list", "Emoji category list")
        {
            find: "#{intl::EMOJI_PICKER_EXPAND_EMOJI_SECTION}),size:",
            predicate: on.lockedEmojis,
            replacement: {
                match: /(\i)=\i\|\|!\i&&\i.\i.isEmojiCategoryNitroLocked\(\{[^}]*\}\);/,
                replace: "$&$1||"
            }
        },
        {
            find: "#{intl::EMOJI_CATEGORY_TOP_GUILD_EMOJI},{guildName:",
            predicate: on.lockedEmojis,
            replacement: {
                match: /(?<=(\i)\.unshift\((\i)\):)(?=\1\.push\(\2\))/,
                replace: "$2.isNitroLocked||"
            }
        },

        // ---- server boosts
        {
            // the boost progress bar above the channel list. Lazy chunk, not in the bundle copy: find and
            // match are Equicord's, declutter ("Channel list server boost progress bar")
            find: "useGuildActionRow",
            predicate: on.serverBoosts,
            replacement: {
                match: /(GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR\)):\i(?:\.premiumProgressBarEnabled)?/,
                replace: "$1:null"
            }
        }
    ],

    flux: {
        // the page Discord restores at start is set by then
        CONNECTION_OPEN: leaveQuestHome
    },

    start() {
        startRuntime();
    },

    stop() {
        stopRuntime();
    }
});
