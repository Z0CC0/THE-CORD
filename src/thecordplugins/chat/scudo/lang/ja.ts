/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Japanese strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "詐欺シールド",
    "Scam Shield Files": "詐欺シールド：ファイル",
    "Scam Shield Trusted": "詐欺シールド：信頼するドメイン",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "リンク、ファイル、文面が詐欺に見えるとメッセージの下に知らせ、開く前にもう一度確認します。この PC の中だけで判定し、何も送信しません",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "詐欺シールド：ファイル名も確認する（プログラム、photo.jpg.exe のような二重拡張子、本当の種類を隠す名前）",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "詐欺シールド：警告しないドメイン（カンマ区切り。警告の下の「このドメインを信頼」でここに追加されます）",
    "Careful": "注意",
    "Looks like a scam": "詐欺のようです",
    "Likely a scam": "詐欺の可能性が高い",
    "Trust this domain": "このドメインを信頼",
    "This link hides an IP address behind a number": "このリンクは IP アドレスを数字の裏に隠しています",
    "This link goes to a bare IP address instead of a site name": "このリンクはサイト名ではなく IP アドレスに直接つながります",
    "This domain mixes alphabets to look like another one": "このドメインは別のドメインに見せるために複数の文字体系を混ぜています",
    "This domain is made of bait words": "このドメインは釣り文句でできています",
    "This link downloads a program": "このリンクはプログラムをダウンロードします",
    "This file name is written to hide its real type": "このファイル名は本当の種類を隠すように書かれています",
    "This file pretends to be a picture or a document, but it is a program": "このファイルは画像や文書のふりをしていますが、プログラムです",
    "This file type runs when opened and is rarely sent for a good reason": "この種類のファイルは開くと実行され、まともな理由で送られることはまれです",
    "This file is a program: open it only if you trust who sent it": "このファイルはプログラムです。送り主を信頼できる場合だけ開いてください",
    "This file is named like a scam tool": "このファイルは詐欺ツールのような名前です",
    "Reads like the free Nitro scam": "無料 Nitro 詐欺のような文面です",
    "Reads like the \"I accidentally reported you\" scam": "「間違えてあなたを通報した」詐欺のような文面です",
    "Reads like the \"try my game\" scam": "「私のゲームを試して」詐欺のような文面です",
    "Reads like a gift card scam": "ギフトカード詐欺のような文面です",
    "Reads like a crypto giveaway scam": "暗号資産プレゼント詐欺のような文面です",
    "Reads like the QR code login scam": "QR コードログイン詐欺のような文面です",
    "Reads like a fake account warning": "偽のアカウント警告のような文面です",
    "Reads like a skin giveaway scam": "スキン配布詐欺のような文面です",
    "Reads like adult spam": "アダルトスパムのような文面です",
    "Reads like the \"is this you?\" bait": "「これあなた？」の釣りのような文面です",
    "Pings everyone": "全員にメンションしています",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "このドメインはよく似た文字で $1 をまねています"],
    [/^This domain imitates (\S+)$/, "このドメインは $1 をまねています"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "このアドレスは $1 のように始まりますが、$2 のものです"],
    [/^The real address is the part after the @: (\S+)$/, "本当のアドレスは @ の後ろです：$1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "リンクの文字は $1 ですが、開くのは $2 です"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "このドメインは $1 の名前を使っていますが、本物ではありません"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "このリンクはパスに $1 を見せていますが、$2 のものです"],
    [/^Sends you to (\S+)$/, "$1 に移動します"],
    [/^Trust (\S+)$/, "$1 を信頼"],
];

export default { strings, rules } satisfies PluginStrings;
