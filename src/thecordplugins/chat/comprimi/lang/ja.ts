/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Japanese strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "ファイルを圧縮",
    "Compress Without Asking": "確認せずに圧縮",
    "Compress Limit": "圧縮の上限",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "画像や動画がアップロード上限を超えたとき、収まるように小さくすることを提案します。何も送信されません：小さくしたファイルはメッセージ欄に入ります",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "上限を超えたファイルを確認なしですぐに小さくします（ウィンドウには進行状況が表示され、キャンセルもできます）",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "ファイルを収めるアップロード上限（MB）。0 = Discord がここであなたに与えている上限（Nitro とサーバーブーストを含む）、読み取れないときは 10 MB",

    // the window
    "Shrink to fit": "収まるように小さくする",
    "Shrink": "小さくする",
    "Cancel": "キャンセル",
    "Close": "閉じる",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Discord の上限を読み取れなかったため、10 MB とみなします。Chat プラグインのオプションで別の値を設定できます。",
    "Reading the file…": "ファイルを読み込み中…",
    "Waiting for its turn": "順番待ち",
    "In the message box": "メッセージ欄に入りました",
    "Quality: high": "画質：高",
    "Quality: good": "画質：良",
    "Quality: fair": "画質：普通",
    "Quality: low": "画質：低",
    "Stays a JPEG, as sharp as fits": "JPEG のまま、上限内でできるだけ鮮明に",
    "Becomes a WebP, as sharp as fits": "WebP になります、上限内でできるだけ鮮明に",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "アニメーション GIF は小さくできません",
    "Animated images cannot be shrunk": "アニメーション画像は小さくできません",
    "This kind of file cannot be shrunk": "この種類のファイルは小さくできません",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "音声がここではデコードできない形式です：コピーは無音になります",
    "The sound could not be encoded here: the copy is silent": "ここでは音声をエンコードできませんでした：コピーは無音です",
    "The chat this file was for is gone": "このファイルの送り先のチャットはもうありません",
    "Something went wrong while shrinking this file": "このファイルを小さくする途中で問題が起きました",
    "This image cannot be encoded here": "この画像はここではエンコードできません",
    "This image cannot be read here": "この画像はここでは読み込めません",
    "This image could not be brought under the limit": "この画像を上限内に収められませんでした",
    "This file has no video that can be read here": "このファイルにはここで読み込める動画がありません",
    "This video's format cannot be decoded here": "この動画の形式はここではデコードできません",
    "This video cannot be read here": "この動画はここでは読み込めません",
    "No video encoder is available here": "ここでは使える動画エンコーダーがありません",
    "This video cannot be converted here": "この動画はここでは変換できません",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "アニメーション GIF はアップロード上限に収まるよう小さくできません",
    "Only images and videos can be shrunk to fit the upload limit": "アップロード上限に収まるよう小さくできるのは画像と動画だけです",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "ここのアップロード上限（$1）を超えています。小さくしたコピーはメッセージ欄に入ります：何も送信されません。"],
    [/^(.+) → about (.+)$/, "$1 → 約 $2"],
    [/^(.+) → at most (.+)$/, "$1 → 最大 $2"],
    [/^Quality: (\d+)%$/, "画質：$1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "長すぎて収まりません：$1 を $2 に収めると $3 kbps しか残らず、見られるコピーには $4 kbps 必要です。この動画は約 $5 までなら収まります。"],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "コピーは $1 になり上限を超えました。これより小さくすると見られません"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "最初のコピーは $1 でした：もう一度、より小さくして試します"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "2 回試しても $1 で、上限の $2 を超えています"],
    [/^Shrunk from (.+) to (.+)$/, "$1 から $2 に小さくしました"],
];

export default { strings, rules } satisfies PluginStrings;
