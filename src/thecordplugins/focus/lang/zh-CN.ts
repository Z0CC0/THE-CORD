/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Simplified Chinese strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "通知配置：开启时让选定的聊天保持安静；回来时还有一份错过内容的回顾",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Focus 配置：配置开启时，它列出的聊天不弹通知、不响声音、不出弹窗。未读标记和提及角标保留，来电照常响铃",
    "Focus Keybind": "Focus 快捷键",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "关闭 Focus，或用上次的配置重新开启的快捷键，例如 Alt+F 或 Ctrl+Shift+M。留空则不设",
    "Recap": "回顾",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "回顾：你回来时，一条小提示会提供一个面板，列出你错过的内容（提及和回复、未读私信、始终放行的人、最热闹的对话、Focus 静音的内容）",
    "Recap Threshold": "回顾阈值",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "离开多少分钟（Discord 不在前台，或电脑空闲）后才提供回顾",
    "At least 1 minute": "至少 1 分钟",
    "Recap On Start": "启动时回顾",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Discord 启动时也提供回顾。Discord 关闭期间只有数量，没有消息内容",
    "Recap Keybind": "回顾快捷键",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "打开回顾的快捷键，例如 Alt+R。留空则不设",
    "Open the recap of what you missed": "打开错过内容的回顾",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus 已关闭",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus 已开启：工作",
    "Focus on: Game": "Focus 已开启：游戏",
    "Focus on: Night": "Focus 已开启：夜间",
    "Off": "关闭",
    "Open recap": "打开回顾",
    "Edit profiles": "编辑配置",
    "silenced": "条已静音",
    "Work": "工作",
    "Game": "游戏",
    "Night": "夜间",

    // recap panel
    "Since": "自",
    "Close": "关闭",
    "Nothing new.": "没有新内容。",
    "Mentions and replies": "提及和回复",
    "Other mentions Discord counts, without the message": "Discord 统计的其他提及，没有消息内容",
    "mentions": "次提及",
    "Direct messages and groups": "私信和群组",
    "People who always get through": "始终放行的人",
    "Liveliest conversations": "最热闹的对话",
    "messages": "条消息",
    "message": "条消息",
    "reactions": "个反应",
    "Unread": "未读",
    "Unread channels, counted by Discord": "未读频道，由 Discord 统计",
    "unread": "条未读",
    "Silenced by Focus": "被 Focus 静音",
    "still on": "仍在开启",
    "For the time Discord was closed there are only counts, not messages.": "Discord 关闭期间只有数量，没有消息内容。",
    "No text (attachment or embed)": "无文字（附件或嵌入内容）",

    // profiles in the settings
    "Focus profiles": "Focus 配置",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "同一时间只开启一个配置，或者不开启。可用服务器列表顶部的圆形按钮、快捷键切换，或交给时间表。",
    "On": "已开启",
    "Scheduled": "按时间表",
    "Turn on": "开启",
    "Turn off": "关闭",
    "Edit": "编辑",
    "Delete": "删除",
    "New profile": "新建配置",
    "Delete profile": "删除配置",
    "Delete this profile? Its lists and its schedule are lost.": "删除这个配置？它的列表和时间表都会丢失。",
    "Cancel": "取消",

    // profile editor
    "Edit profile": "编辑配置",
    "Save": "保存",
    "Name": "名称",
    "Quiet while this profile is on": "配置开启时保持安静",
    "Every server": "所有服务器",
    "Servers": "服务器",
    "Single channels": "单个频道",
    "Every direct message and group": "所有私信和群组",
    "Always get through": "始终放行",
    "People": "人",
    "Words, separated by commas": "词语，用逗号分隔",
    "A message from one of these people, or with one of these words, is never silenced.": "来自这些人的消息，或含有这些词语的消息，永远不会被静音。",
    "Schedule": "时间表",
    "Turn on by itself at these times": "在这些时间自动开启",
    "Mon": "周一",
    "Tue": "周二",
    "Wed": "周三",
    "Thu": "周四",
    "Fri": "周五",
    "Sat": "周六",
    "Sun": "周日",
    "From": "从",
    "to": "到",
    "ends the next day": "次日结束",
    "Remove": "移除",
    "Add a time range": "添加时间段",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "跨过午夜的时间段算在开始的那一天。手动关闭配置后，它会保持关闭，直到下一个时间段开始。",
    "Group": "群组",
    "Nothing found": "未找到",
    "Type to find the others": "输入文字以查找其余项",
};

const units = { min: "$1 分钟", h: "$1 小时", d: "$1 天" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "你离开了 <D>。提及：$2 · 有新消息的聊天：$3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord 关闭了 <D>。提及：$2 · 有新消息的聊天：$3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus 开启了 <D>。已静音的消息：$2 · 聊天：$3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Discord 关闭期间。提及：$1 · 有新消息的聊天：$2"],
    [/^Focus on: (.+)$/, "Focus 已开启：$1"],
];

export default { strings, rules } satisfies PluginStrings;
