/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Simplified Chinese strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "每个私信下显示最后一条消息，并在 Discord 内弹出新消息的内容",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "私信预览",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "在私信列表中每个私信和群组下显示最后一条消息及其到达时间",
    "Preview Hide Muted": "已静音不预览",
    "No preview for muted DMs and groups": "已静音的私信和群组不显示预览",
    "Popups": "弹窗",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "当你没在看的聊天收到消息时，在 Discord 内弹出谁写了什么。点击打开聊天",
    "Popup Direct Messages": "私信弹窗",
    "Pop-ups for direct messages": "私信消息弹窗",
    "Popup Groups": "群组弹窗",
    "Pop-ups for group DMs": "群组私信弹窗",
    "Popup Server Messages": "服务器消息弹窗",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "哪些服务器消息会弹窗。已静音的服务器、分类或频道从不弹窗；请勿打扰不会阻止它们",
    "None": "无",
    "Following the notification setting of each server and channel": "按每个服务器和频道的通知设置",
    "Discord's setting, plus every message from a friend": "Discord 的设置，再加上好友的每条消息",
    "Popup Length": "弹窗长度",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "弹窗中显示的最长文本（字符数，更长的消息会被截断）",
    "Popup Only Focused": "仅在 Discord 处于前台时",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "仅当 Discord 是活动窗口时：否则由 Windows 显示 Discord 自己的通知，于是同一个聊天这次弹窗、下次不弹",
    "Popup Hide In Streamer Mode": "主播模式下隐藏弹窗",
    "No pop-ups in Streamer Mode": "主播模式下不弹窗",
    "Popup Ignore Users": "不弹窗的用户",
    "User IDs that never get a pop-up, separated by commas": "永不弹窗的用户 ID，用逗号分隔",

    // DM list
    "You": "你",
    "Official Discord Message": "Discord 官方消息",
    "voice message": "语音消息",
    "link": "链接",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "$1 位成员"],
    [/^1 image$/, "1 张图片"],
    [/^(\d+) images$/, "$1 张图片"],
    [/^1 video$/, "1 个视频"],
    [/^(\d+) videos$/, "$1 个视频"],
    [/^1 file$/, "1 个文件"],
    [/^(\d+) files$/, "$1 个文件"],
    [/^1 GIF$/, "1 个 GIF"],
    [/^(\d+) GIFs$/, "$1 个 GIF"],
    [/^sticker (.+)$/, "贴纸 $1"],
];

export default { strings, rules } satisfies PluginStrings;
