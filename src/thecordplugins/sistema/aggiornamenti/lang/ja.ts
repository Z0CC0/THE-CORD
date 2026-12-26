/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Japanese strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Discord の更新は確認してから",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "更新を確認するまで、Discord のデスクトップアプリとネイティブモジュールを今のバージョンのままにし、更新が待っているときに知らせます（Windows のみ、次の再起動から有効）。Discord が起動のたびにサーバーから読み込むウェブ画面は保留されません",
    "Hold Max Days": "最大待機日数",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "更新を待たせておける日数。これを過ぎると保留は自動的に終わります。古いバージョンにはセキュリティ修正がなく、Discord のサーバーが想定するものから離れていくため、待機には必ず終わりがあります",
    "Warn Web Build Change": "ウェブビルドの変更を知らせる",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Discord がウェブ画面の新しいビルドを読み込んだことを起動時に知らせます。この部分は保留できず、画面のフックはこれに依存しています（1 日に 1 回ほど）",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "ここでは使えません：保留は Windows x64 の Discord だけを対象に作成、確認されています。",
    "The hold is off: Discord updates by itself.": "保留はオフです：Discord は自動で更新されます。",
    "Turned on. Restart Discord to start holding.": "オンになりました。保留を始めるには Discord を再起動してください。",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "保留していません：Discord のアップデーターが保留の想定どおりに読み込まれなかったため、Discord は自動で更新されます。",
    "Update allowed: Discord installs it at its next start.": "更新を許可しました：Discord は次の起動時にインストールします。",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "最大日数に達したため保留は自動的に終わりました：Discord は自動で更新されます。",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "保留していません：このインストールは更新の途中なので、Discord のアップデーターには手を出しません。",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "待っている更新は確認されていません：Discord の更新サーバーにはまだ問い合わせていません。",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "ウェブ画面：保留されません。Discord を起動または再読み込みするたびに最新のものが読み込まれます。",
    "The newest web build is the one you are running.": "最新のウェブビルドは今使っているものです。",
    "A newer web build is out: the next start or reload of Discord loads it.": "新しいウェブビルドが出ています：Discord を次に起動または再読み込みすると読み込まれます。",
    "Reading the state of the hold": "保留の状態を読み込み中",
    "Check now": "今すぐ確認",
    "Update now": "今すぐ更新",

    // the two choices
    "Update Discord now?": "今すぐ Discord を更新しますか？",
    "Newer native modules will replace the ones you have.": "新しいネイティブモジュールが今のものと置き換わります。",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord が再起動して更新をインストールします。更新によってこの MOD がフックしているコードが変わることがあり、インターフェースビルダーで作ったレイアウトは調整するまで壊れる場合があります。",
    "The restart also loads the newest web interface, as every start of Discord does.": "Discord の起動時と同じく、再起動で最新のウェブ画面も読み込まれます。",
    "Later": "あとで",
    "The hold could not be lifted. Turn the option off to update.": "保留を解除できませんでした。更新するにはオプションをオフにしてください。",

    // notifications
    "Discord update waiting": "Discord の更新が待っています",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Discord の新しいネイティブモジュールが保留されています。クリックして選択：今すぐ更新するか、あとにするか。",
    "New Discord web build": "Discord の新しいウェブビルド",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 を保留中。"],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "待機中：Discord $1、最初に確認した日 $2。保留は $3 に自動的に終わります。"],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "待機中：Discord $1、最初に確認した日 $2。"],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "待機中：新しいネイティブモジュール、最初に確認した日 $1。保留は $2 に自動的に終わります。"],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "待機中：新しいネイティブモジュール、最初に確認した日 $1。"],
    [/^No update waiting, checked on (.+)\.$/, "待っている更新はありません。確認日時 $1。"],
    [/^Discord's update server could not be asked: (.+)$/, "Discord の更新サーバーに問い合わせできませんでした：$1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "ウェブ画面：ビルド $1、$2 からここで読み込まれています。保留されません：Discord を起動または再読み込みするたびに最新のものが読み込まれます。"],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 が $2 と置き換わります。"],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 が保留されています。現在は $2 です。クリックして選択：今すぐ更新するか、あとにするか。"],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord がウェブビルド $1 を読み込みました。以前は $2 でした。画面のどこかがおかしく見える場合は、これが原因と考えられます。"],
];

export default { strings, rules } satisfies PluginStrings;
