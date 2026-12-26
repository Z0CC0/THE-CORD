/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Japanese strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "展開されたロールとプロフィール、プラットフォーム表示、タイムアウトのカウントダウン、フレンドタブの暗黙の関係、空きユーザー名の検索",
    "Profile Popout": "プロフィールポップアップ",
    "What opens when you click a name or an avatar": "名前やアバターをクリックしたときに開くもの",
    "Discord's popout": "Discord のポップアップ",
    "Popout with every role shown": "ロールをすべて展開したポップアップ",
    "The full profile instead of the popout": "ポップアップの代わりにフルプロフィール",
    "Platform Indicators": "プラットフォーム表示",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "相手がどのプラットフォームから接続しているかを表示します（デスクトップ、モバイル、ウェブ、コンソール、VR）",
    "Indicators In Member List": "メンバー一覧の表示",
    "Show platform indicators in the member list": "メンバー一覧にプラットフォーム表示を出します",
    "Indicators In Profiles": "プロフィールの表示",
    "Show platform indicators in user profiles, as badges": "ユーザープロフィールにバッジとしてプラットフォーム表示を出します",
    "Indicators In Messages": "メッセージの表示",
    "Show platform indicators next to the name in messages": "メッセージの名前の横にプラットフォーム表示を出します",
    "Color Mobile Indicator": "モバイル表示に色を付ける",
    "Make the mobile indicator match the color of the user status": "モバイル表示をユーザーのステータスの色に合わせます",
    "Timeout Duration": "タイムアウトの残り時間",
    "Show how much longer a timed out member's timeout will last": "タイムアウト中のメンバーのタイムアウトがあとどれくらい続くかを表示します",
    "Timeout Display": "タイムアウトの表示位置",
    "Where to show the timeout duration": "タイムアウトの残り時間をどこに表示するか",
    "In the tooltip": "ツールチップ内",
    "Next to the timeout icon": "タイムアウトアイコンの横",
    "Implicit Relationships": "暗黙の関係",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "フレンドタブに「暗黙」セクションを表示します：よく話すのにフレンドではない人たち",
    "Sort By Affinity": "親密度で並べ替え",
    "Sort implicit relationships by how much you interact with them": "暗黙の関係をやり取りの多さで並べ替えます",
    "timeout remaining": "タイムアウト残り",
    "Implicit": "暗黙",
    "Desktop": "デスクトップ",
    "Web": "ウェブ",
    "Mobile": "モバイル",
    "Embedded (Console or Game)": "組み込み（コンソールまたはゲーム）",
    "VR": "VR",

    // free username finder
    "Find free usernames": "空きユーザー名を探す",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "フィルターは何度でも使えます。数えられるのはチェックだけで、Discord では約 20 回の後に約 35 分の休止があります。",
    "Done": "完了",
    "Try a name": "名前を試す",
    "Check": "チェック",
    "2 to 32 characters: letters, numbers, _ and a single .": "2〜32 文字：英字、数字、_、1 つの .",
    "Copy": "コピー",
    "Filters": "フィルター",
    "Italian and English": "イタリア語と英語",
    "Italian": "イタリア語",
    "English": "英語",
    "Invented": "造語",
    "Other names": "別の名前",
    "Must contain these letters": "これらの文字を含む",
    "Starts with": "先頭の文字",
    "Ends with": "末尾の文字",
    "Only free names": "空き名前のみ",
    "Stop": "停止",
    "Check them all slowly": "すべてゆっくりチェック",
    "Click a name to check it, click a free one to copy it.": "名前をクリックでチェック、空き名前をクリックでコピーします。",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "空きとは現時点で空いているという意味です。取得するときに、予約された名前は Discord に拒否されることがあります。名前は Discord の設定で変更します。",
    "Can't reach Discord. Check your connection and try again.": "Discord に接続できません。接続を確認してやり直してください。",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord がキャプチャを要求したため、検索を停止しました。後でもう一度お試しください。",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "リクエストが多すぎるため Discord が拒否し続けているので、検索を停止しました。後でもう一度お試しください。",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "暗黙 — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Discord の制限：$1 後にチェックを再開"],
    [/^"(.+)" is free$/, "「$1」は空いています"],
    [/^"(.+)" is taken$/, "「$1」は使用中です"],
    [/^"(.+)" is not allowed: (.*)$/, "「$1」は使えません：$2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 件、チェック済み $2、空き $3"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "自動でチェック中、残り $1 件。このウィンドウを閉じても Discord が開いている間は続きます。"],
    [/^First (\d+) shown$/, "最初の $1 件を表示"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord がエラーを返したため（HTTP $1）、検索を停止しました。"],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "このセッションで $1 件の名前を確認したため、検索を停止しました。Discord を再起動すると続行できます。"],
];

export default { strings, rules } satisfies PluginStrings;
