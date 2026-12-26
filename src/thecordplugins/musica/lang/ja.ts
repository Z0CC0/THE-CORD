/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Japanese strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "話している間も Spotify が止まらず、左下のプレーヤーでスキップ・一時停止・シークができます",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify を自動停止しない",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "ボイスチャンネルで 30 秒以上話しても Spotify を一時停止しない",
    "Keep Spotify Activity On Idle": "退席中も Spotify のアクティビティを表示",
    "Keep showing what you listen to in your status while you are idle": "退席中でも聴いている曲をステータスに表示し続ける",
    "Player": "プレーヤー",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "左下のアカウントパネルの上に Spotify プレーヤー（Discord の「接続」で Spotify の連携が必要）",
    "Hover Controls": "ホバーで操作ボタン",
    "Show the player buttons only when the mouse is over it": "マウスを乗せたときだけプレーヤーのボタンを表示",
    "Match Background": "背景をテーマに合わせる",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "プレーヤーを背後の背景になじませ、文字とアイコンを黒か白にしてコントラストを最適化します",
    "Media Keys Fallback": "メディアキーで代用",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Spotify Premium がない場合、再生・一時停止・次へ・前へはメディアキーとして送信（音量・シーク・シャッフル・リピートは Premium が必要）",
    "Previous Button Restarts Track": "「前へ」で曲を頭から",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "3 秒以上再生している場合、「前へ」で今の曲を頭から再生",
    "Use Spotify Uris": "Spotify アプリで開く",
    "Open links in the Spotify app instead of the browser": "リンクをブラウザではなく Spotify アプリで開く",

    // player
    "Copy Song Name": "曲名をコピー",
    "Copy Song Link": "曲のリンクをコピー",
    "Open Song in Spotify": "Spotify で曲を開く",
    "Copy Artist Name": "アーティスト名をコピー",
    "Copy Artist Link": "アーティストのリンクをコピー",
    "Open Artist in Spotify": "Spotify でアーティストを開く",
    "Copy Album Name": "アルバム名をコピー",
    "Copy Album Link": "アルバムのリンクをコピー",
    "Open Album in Spotify": "Spotify でアルバムを開く",
    "Open Album": "アルバムを開く",
    "View Album Cover": "ジャケットを表示",
    "Volume": "音量",
    "by": "—",
    "on": "収録",
    "Failed to render Spotify Modal :(": "Spotify プレーヤーを表示できません :(",
    "Check the console for errors": "コンソールでエラーを確認してください",
};

export default { strings } satisfies PluginStrings;
