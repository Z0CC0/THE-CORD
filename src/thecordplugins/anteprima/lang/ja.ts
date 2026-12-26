/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Japanese strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "各 DM の下に最後のメッセージを表示し、新着メッセージの本文を Discord 内のポップアップで表示",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "DM プレビュー",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "ダイレクトメッセージ一覧の各 DM とグループの下に、最後のメッセージと届いてからの時間を表示",
    "Preview Hide Muted": "ミュート中はプレビューなし",
    "No preview for muted DMs and groups": "ミュート中の DM とグループはプレビューしない",
    "Popups": "ポップアップ",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "見ていないチャットにメッセージが届いたとき、誰が何を書いたかを Discord 内でポップアップ表示。クリックでチャットを開く",
    "Popup Direct Messages": "DM のポップアップ",
    "Pop-ups for direct messages": "ダイレクトメッセージのポップアップ",
    "Popup Groups": "グループのポップアップ",
    "Pop-ups for group DMs": "グループ DM のポップアップ",
    "Popup Server Messages": "サーバーメッセージのポップアップ",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "どのサーバーメッセージをポップアップするか。ミュートしたサーバー・カテゴリー・チャンネルは常に対象外。取り込み中でも止まりません",
    "None": "なし",
    "Following the notification setting of each server and channel": "各サーバーとチャンネルの通知設定に従う",
    "Discord's setting, plus every message from a friend": "Discord の設定に加えて、フレンドの全メッセージ",
    "Popup Length": "ポップアップの長さ",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "ポップアップに表示する最大文字数（長いメッセージは切り詰め）",
    "Popup Only Focused": "Discord が前面のときだけ",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Discord がアクティブなウィンドウのときだけ。それ以外は代わりに Windows が Discord 自身の通知を表示するため、同じチャットでポップアップが出たり出なかったりします",
    "Popup Hide In Streamer Mode": "配信モードでは非表示",
    "No pop-ups in Streamer Mode": "配信モードではポップアップなし",
    "Popup Ignore Users": "ポップアップしないユーザー",
    "User IDs that never get a pop-up, separated by commas": "ポップアップしないユーザー ID（カンマ区切り）",

    // DM list
    "You": "あなた",
    "Official Discord Message": "Discord 公式メッセージ",
    "voice message": "ボイスメッセージ",
    "link": "リンク",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "メンバー $1 人"],
    [/^1 image$/, "画像 1 枚"],
    [/^(\d+) images$/, "画像 $1 枚"],
    [/^1 video$/, "動画 1 本"],
    [/^(\d+) videos$/, "動画 $1 本"],
    [/^1 file$/, "ファイル 1 個"],
    [/^(\d+) files$/, "ファイル $1 個"],
    [/^1 GIF$/, "GIF 1 個"],
    [/^(\d+) GIFs$/, "GIF $1 個"],
    [/^sticker (.+)$/, "スタンプ $1"],
];

export default { strings, rules } satisfies PluginStrings;
