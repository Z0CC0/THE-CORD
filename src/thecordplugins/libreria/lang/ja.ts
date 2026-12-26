/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Japanese strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "チャットに流れたすべての画像、動画、GIF、ファイル、リンクを一か所に：すべてのチャットを横断するギャラリー。人、チャット、日付、テキストで絞り込めます。すべてこのPCに保存されます",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "ダイレクトメッセージ",
    "Collect from direct messages and group chats": "ダイレクトメッセージとグループチャットから収集する",
    "Servers": "サーバー",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "サーバーから収集する。サーバーのリアルタイムの流量は膨大なため、既定では開いたチャンネルだけを読みます",
    "Only the channels I open": "開いたチャンネルだけ",
    "Every channel, as messages arrive": "すべてのチャンネル（メッセージが届くたび）",
    "Never": "しない",
    "Age Restricted": "年齢制限チャンネル",
    "Collect from age-restricted (NSFW) channels too": "年齢制限 (NSFW) チャンネルからも収集する",
    "Max Items": "最大アイテム数",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "保持するアイテムの最大数：超えると古いものから削除します（0 = 無制限）。50000 件で数十メガバイトほどです",
    "Max Age Days": "最大保持日数",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "この日数より古いメッセージのアイテムを削除する（0 = 古さに関係なく保持）",
    "Renew Links": "リンクを更新",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "ライブラリの画面に出ているものの期限切れ Discord リンクを更新する（Discord へのリクエストは多くても数秒に1回、ライブラリを閉じている間は送りません）",
    "Toolbar Button": "バーのボタン",
    "Library button in the title bar, next to the inbox": "タイトルバーの受信ボックスの隣にライブラリのボタンを置く",
    "Storage": "ストレージ",
    "What the library holds": "ライブラリの中身",

    // settings panel
    "Counting…": "集計中…",
    "Open library": "ライブラリを開く",
    "Count again": "再集計",
    "Collect everywhere again": "すべての場所で収集を再開",
    "Forget everything": "すべて忘れる",

    // confirmations
    "Forget everything?": "すべて忘れますか？",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "ライブラリのすべてのアイテムがこのPCから削除されます。Discord 上のメッセージには触れません。",
    "Cancel": "キャンセル",
    "Forget this chat?": "このチャットを忘れますか？",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "このチャットから収集したすべてのアイテムがこのPCから削除されます。Discord 上のメッセージには触れません。",
    "Forget this chat": "このチャットを忘れる",

    // channel and user menus
    "Library of this chat": "このチャットのライブラリ",
    "Library of this person": "この人のライブラリ",
    "Do not collect here": "ここでは収集しない",
    "Chat forgotten": "チャットを忘れました",

    // item menu
    "Open": "開く",
    "Jump to message": "メッセージへ移動",
    "Copy link": "リンクをコピー",
    "Download": "ダウンロード",
    "Only this person": "この人だけ",
    "Only this chat": "このチャットだけ",
    "Forget this item": "このアイテムを忘れる",
    "Download failed: opening the link in the browser instead": "ダウンロードに失敗しました：代わりにブラウザでリンクを開きます",

    // the window
    "Library": "ライブラリ",
    "Media": "メディア",
    "Links": "リンク",
    "Files": "ファイル",
    "Anyone": "全員",
    "Everywhere": "すべての場所",
    "From": "開始日",
    "To": "終了日",
    "By size": "サイズ順",
    "By date": "日付順",
    "Largest first": "大きい順",
    "Smallest first": "小さい順",
    "Newest first": "新しい順",
    "Oldest first": "古い順",
    "Loading…": "読み込み中…",
    "Nothing matches these filters": "この条件に合うものはありません",
    "Nothing here yet": "まだ何もありません",
    "Items appear as messages arrive and as you open chats.": "メッセージが届いたりチャットを開いたりすると、アイテムが現れます。",
    "Discord refused to renew expired links: paused for a few minutes": "Discord が期限切れリンクの更新を拒否しました：数分間停止します",
    "New items: refresh": "新しいアイテム：更新",
    "Type to narrow the list": "入力して絞り込む",
    "Nothing found": "見つかりません",
    "Server": "サーバー",
    "Direct messages": "ダイレクトメッセージ",
    "Unknown": "不明",
    "Video": "動画",
    "Deleted": "削除済み",
    "Forwarded": "転送",
    "Preview": "プレビュー",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 件、このPC上で約 $2"],
    [/^Not collecting in (\d+) chats$/, "$1 件のチャットでは収集しません"],
    [/^([\d.,'\s]+) items$/, "$1 件"],
    [/^([\d.,'\s]+) found so far$/, "これまでに $1 件見つかりました"],
    [/^([\d.,'\s]+) found$/, "$1 件見つかりました"],
];

export default { strings, rules } satisfies PluginStrings;
