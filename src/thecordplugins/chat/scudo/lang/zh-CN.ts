/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Simplified Chinese strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "防骗护盾",
    "Scam Shield Files": "防骗护盾：文件",
    "Scam Shield Trusted": "防骗护盾：信任的域名",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "当链接、文件或措辞看起来像诈骗时，在消息下方说明，并在打开前再次确认。仅在本机检查：不会发送任何内容",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "防骗护盾：同时检查文件名（程序、photo.jpg.exe 这类双重扩展名、用来隐藏真实类型的名称）",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "防骗护盾：对其保持沉默的域名，用逗号分隔（警告下方的“信任此域名”会添加到这里）",
    "Careful": "当心",
    "Looks like a scam": "看起来像诈骗",
    "Likely a scam": "很可能是诈骗",
    "Trust this domain": "信任此域名",
    "This link hides an IP address behind a number": "此链接用一个数字隐藏了 IP 地址",
    "This link goes to a bare IP address instead of a site name": "此链接指向裸 IP 地址，而不是网站名称",
    "This domain mixes alphabets to look like another one": "此域名混用多种字母来冒充另一个域名",
    "This domain is made of bait words": "此域名由诱饵词拼成",
    "This link downloads a program": "此链接会下载一个程序",
    "This file name is written to hide its real type": "此文件名的写法是为了隐藏真实类型",
    "This file pretends to be a picture or a document, but it is a program": "此文件伪装成图片或文档，但其实是程序",
    "This file type runs when opened and is rarely sent for a good reason": "这种文件一打开就会运行，很少有正当理由发送",
    "This file is a program: open it only if you trust who sent it": "此文件是程序：只有信任发送者时才打开",
    "This file is named like a scam tool": "此文件的名字像诈骗工具",
    "Reads like the free Nitro scam": "读起来像免费 Nitro 骗局",
    "Reads like the \"I accidentally reported you\" scam": "读起来像“我不小心举报了你”骗局",
    "Reads like the \"try my game\" scam": "读起来像“试试我的游戏”骗局",
    "Reads like a gift card scam": "读起来像礼品卡骗局",
    "Reads like a crypto giveaway scam": "读起来像加密货币赠送骗局",
    "Reads like the QR code login scam": "读起来像二维码登录骗局",
    "Reads like a fake account warning": "读起来像假的账号警告",
    "Reads like a skin giveaway scam": "读起来像皮肤赠送骗局",
    "Reads like adult spam": "读起来像成人垃圾信息",
    "Reads like the \"is this you?\" bait": "读起来像“这是你吗？”诱饵",
    "Pings everyone": "提及了所有人",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "此域名用形似的字母冒充 $1"],
    [/^This domain imitates (\S+)$/, "此域名冒充 $1"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "此地址开头像 $1，但属于 $2"],
    [/^The real address is the part after the @: (\S+)$/, "真正的地址是 @ 后面的部分：$1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "链接文字显示 $1，但打开的是 $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "此域名使用了 $1 的名字，但不是真的"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "此链接的路径里显示 $1，但属于 $2"],
    [/^Sends you to (\S+)$/, "会把你带到 $1"],
    [/^Trust (\S+)$/, "信任 $1"],
];

export default { strings, rules } satisfies PluginStrings;
