/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Simplified Chinese strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "一个地方汇集你的聊天中出现过的所有图片、视频、GIF、文件和链接：跨所有聊天的图库，可按成员、聊天、日期和文字筛选。一切都保存在这台电脑上",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "私信",
    "Collect from direct messages and group chats": "从私信和群聊收集",
    "Servers": "服务器",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "从服务器收集。服务器的实时消息量很大：默认只读取你打开的频道",
    "Only the channels I open": "只收集我打开的频道",
    "Every channel, as messages arrive": "所有频道，消息一到就收集",
    "Never": "从不",
    "Age Restricted": "年龄限制频道",
    "Collect from age-restricted (NSFW) channels too": "也从年龄限制 (NSFW) 频道收集",
    "Max Items": "最多保留条数",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "最多保留的条数：超出后丢弃最旧的（0 = 不限制）。50000 条大约占用几十兆字节",
    "Max Age Days": "最长保留天数",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "丢弃早于这么多天的消息里的条目（0 = 不论多久都保留）",
    "Renew Links": "续期链接",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "为图库中当前屏幕上的内容续期已过期的 Discord 链接（最多每几秒向 Discord 请求一次，图库关闭时不请求）",
    "Toolbar Button": "标题栏按钮",
    "Library button in the title bar, next to the inbox": "标题栏中的图库按钮，位于收件箱旁边",
    "Storage": "存储",
    "What the library holds": "图库中的内容",

    // settings panel
    "Counting…": "正在统计…",
    "Open library": "打开图库",
    "Count again": "重新统计",
    "Collect everywhere again": "恢复在所有聊天收集",
    "Forget everything": "全部忘记",

    // confirmations
    "Forget everything?": "全部忘记？",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "图库中的所有条目都会从这台电脑上移除。Discord 上的消息不受影响。",
    "Cancel": "取消",
    "Forget this chat?": "忘记这个聊天？",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "从这个聊天收集的所有条目都会从这台电脑上移除。Discord 上的消息不受影响。",
    "Forget this chat": "忘记这个聊天",

    // channel and user menus
    "Library of this chat": "这个聊天的图库",
    "Library of this person": "这位成员的图库",
    "Do not collect here": "不在这里收集",
    "Chat forgotten": "已忘记该聊天",

    // item menu
    "Open": "打开",
    "Jump to message": "跳转到消息",
    "Copy link": "复制链接",
    "Download": "下载",
    "Only this person": "只看这位成员",
    "Only this chat": "只看这个聊天",
    "Forget this item": "忘记这一条",
    "Download failed: opening the link in the browser instead": "下载失败：改为在浏览器中打开链接",

    // the window
    "Library": "图库",
    "Media": "媒体",
    "Links": "链接",
    "Files": "文件",
    "Anyone": "所有人",
    "Everywhere": "所有位置",
    "From": "从",
    "To": "到",
    "By size": "按大小",
    "By date": "按日期",
    "Largest first": "最大的在前",
    "Smallest first": "最小的在前",
    "Newest first": "最新的在前",
    "Oldest first": "最旧的在前",
    "Loading…": "加载中…",
    "Nothing matches these filters": "没有符合这些筛选条件的内容",
    "Nothing here yet": "这里还没有内容",
    "Items appear as messages arrive and as you open chats.": "随着消息到达和你打开聊天，条目会陆续出现。",
    "Discord refused to renew expired links: paused for a few minutes": "Discord 拒绝续期已过期的链接：暂停几分钟",
    "New items: refresh": "有新条目：刷新",
    "Type to narrow the list": "输入以缩小列表",
    "Nothing found": "未找到内容",
    "Server": "服务器",
    "Direct messages": "私信",
    "Unknown": "未知",
    "Video": "视频",
    "Deleted": "已删除",
    "Forwarded": "已转发",
    "Preview": "预览",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1 条，在这台电脑上约占 $2"],
    [/^Not collecting in (\d+) chats$/, "有 $1 个聊天不收集"],
    [/^([\d.,'\s]+) items$/, "$1 条"],
    [/^([\d.,'\s]+) found so far$/, "目前找到 $1 条"],
    [/^([\d.,'\s]+) found$/, "找到 $1 条"],
];

export default { strings, rules } satisfies PluginStrings;
