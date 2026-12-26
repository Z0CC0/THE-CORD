/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Japanese strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Nitro を持っていない人向けに Discord の広告を隠します。まずはクエスト、次に Nitro とショップのオファー、必要ならブーストとアプリの宣伝も。隠すだけで、何もアンロックも偽装もしません",

    // option titles (generated from the option keys) and descriptions
    "Quests": "クエスト",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "クエスト：ダイレクトメッセージのクエストタブ、ユーザーパネル上のクエストバー、アクティブなフレンドとメンバーリストのクエスト、発見のクエストタブ、チャット内のクエスト埋め込み、クエストのポップアップ・バッジ・通知。Discord はサーバーにクエストを問い合わせなくなります",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro：ダイレクトメッセージの Nitro タブ、メッセージ欄のギフトボタン、上部バーの Nitro のオファー・体験版・リマインダー、Nitro のポップアップ・バッジ・お知らせウィンドウ、設定の Nitro の行",
    "Shop": "ショップ",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "ショップ：ダイレクトメッセージのショップタブ、ユーザーパネル上のゲームのオファーカード、ショップのポップアップとバッジ",
    "Locked Emojis": "ロックされた絵文字",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "絵文字ピッカーで、Nitro でしか使えない他のサーバーの絵文字カテゴリーを表示しない",
    "Server Boosts": "サーバーブースト",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "サーバーブースト：チャンネルリスト上部のブースト進行バー、ブーストのポップアップ、設定のサーバーブーストの行。サーバー設定には触れません",
    "Apps And Activities": "アプリとアクティビティ",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "アプリとアクティビティ：メッセージ欄のアプリボタンと、アプリやアクティビティを宣伝するポップアップ。スラッシュコマンドはそのまま使えます",
    "Other Notices": "その他の通知",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "その他の通知：アプリのダウンロード、Spotify や YouTube の接続、アンケートへの回答を求めるバーと、ゲームアカウントの連携のお誘い"
};

export default { strings } satisfies PluginStrings;
