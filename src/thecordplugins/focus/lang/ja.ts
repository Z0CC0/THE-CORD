/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Japanese strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "オンのあいだ選んだチャットを静かにする通知プロファイルと、戻ったときに見逃した内容のまとめ",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Focus プロファイル：プロファイルがオンのあいだ、登録したチャットは通知・音・ポップアップを出しません。未読マークとメンションのバッジは残り、通話は鳴ります",
    "Focus Keybind": "Focus のキー",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Focus をオフにする、または最後に使ったプロファイルでオンに戻すキー。例：Alt+F、Ctrl+Shift+M。空欄でなし",
    "Recap": "まとめ",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "まとめ：戻ったとき、小さな通知が見逃した内容のパネルを案内します（メンションと返信、未読のダイレクトメッセージ、常に通す人、いちばん盛り上がった会話、Focus が静かにしたもの）",
    "Recap Threshold": "まとめのしきい値",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "まとめを案内するまでの離席時間（分）。Discord が前面にない、または PC が放置されている時間",
    "At least 1 minute": "1 分以上",
    "Recap On Start": "起動時のまとめ",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Discord の起動時にもまとめを案内します。Discord を閉じていた時間については件数だけで、メッセージはありません",
    "Recap Keybind": "まとめのキー",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "まとめを開くキー。例：Alt+R。空欄でなし",
    "Open the recap of what you missed": "見逃した内容のまとめを開く",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus はオフです",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus オン：仕事",
    "Focus on: Game": "Focus オン：ゲーム",
    "Focus on: Night": "Focus オン：夜",
    "Off": "オフ",
    "Open recap": "まとめを開く",
    "Edit profiles": "プロファイルを編集",
    "silenced": "件を静かにしました",
    "Work": "仕事",
    "Game": "ゲーム",
    "Night": "夜",

    // recap panel
    "Since": "開始：",
    "Close": "閉じる",
    "Nothing new.": "新しいものはありません。",
    "Mentions and replies": "メンションと返信",
    "Other mentions Discord counts, without the message": "Discord が数えたそのほかのメンション（メッセージなし）",
    "mentions": "件のメンション",
    "Direct messages and groups": "ダイレクトメッセージとグループ",
    "People who always get through": "常に通す人",
    "Liveliest conversations": "いちばん盛り上がった会話",
    "messages": "件のメッセージ",
    "message": "件のメッセージ",
    "reactions": "件のリアクション",
    "Unread": "未読",
    "Unread channels, counted by Discord": "未読のチャンネル（Discord の集計）",
    "unread": "件の未読",
    "Silenced by Focus": "Focus が静かにしたもの",
    "still on": "まだオン",
    "For the time Discord was closed there are only counts, not messages.": "Discord を閉じていた時間については件数だけで、メッセージはありません。",
    "No text (attachment or embed)": "テキストなし（添付または埋め込み）",

    // profiles in the settings
    "Focus profiles": "Focus プロファイル",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "オンにできるプロファイルは一度にひとつ、またはなしです。サーバー一覧の上の丸いボタン、キー、またはスケジュールで切り替えます。",
    "On": "オン",
    "Scheduled": "スケジュールあり",
    "Turn on": "オンにする",
    "Turn off": "オフにする",
    "Edit": "編集",
    "Delete": "削除",
    "New profile": "新しいプロファイル",
    "Delete profile": "プロファイルを削除",
    "Delete this profile? Its lists and its schedule are lost.": "このプロファイルを削除しますか？リストとスケジュールは失われます。",
    "Cancel": "キャンセル",

    // profile editor
    "Edit profile": "プロファイルを編集",
    "Save": "保存",
    "Name": "名前",
    "Quiet while this profile is on": "このプロファイルがオンのあいだ静かにするもの",
    "Every server": "すべてのサーバー",
    "Servers": "サーバー",
    "Single channels": "個別のチャンネル",
    "Every direct message and group": "すべてのダイレクトメッセージとグループ",
    "Always get through": "常に通す",
    "People": "人",
    "Words, separated by commas": "単語（カンマ区切り）",
    "A message from one of these people, or with one of these words, is never silenced.": "これらの人からのメッセージや、これらの単語を含むメッセージは静かになりません。",
    "Schedule": "スケジュール",
    "Turn on by itself at these times": "この時間に自動でオンにする",
    "Mon": "月",
    "Tue": "火",
    "Wed": "水",
    "Thu": "木",
    "Fri": "金",
    "Sat": "土",
    "Sun": "日",
    "From": "開始",
    "to": "終了",
    "ends the next day": "翌日に終了",
    "Remove": "削除",
    "Add a time range": "時間帯を追加",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "深夜 0 時をまたぐ時間帯は、開始した日のものとして扱います。手動でオフにすると、次の時間帯が始まるまでオフのままです。",
    "Group": "グループ",
    "Nothing found": "見つかりません",
    "Type to find the others": "入力してほかを探す",
};

const units = { min: "$1 分", h: "$1 時間", d: "$1 日" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "<D> 離れていました。メンション：$2 · 新着のあるチャット：$3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord を <D> 閉じていました。メンション：$2 · 新着のあるチャット：$3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus は <D> オンでした。静かにしたメッセージ：$2 · チャット：$3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Discord を閉じていたあいだ。メンション：$1 · 新着のあるチャット：$2"],
    [/^Focus on: (.+)$/, "Focus オン：$1"],
];

export default { strings, rules } satisfies PluginStrings;
