/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Simplified Chinese strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "说话时 Spotify 继续播放，左下角还有播放器，可切歌、暂停和拖动进度",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify 不自动暂停",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "在语音频道说话超过 30 秒时不暂停 Spotify",
    "Keep Spotify Activity On Idle": "闲置时保留 Spotify 状态",
    "Keep showing what you listen to in your status while you are idle": "闲置时仍在状态中显示你正在听的内容",
    "Player": "播放器",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "左下账户面板上方的 Spotify 播放器（需要在 Discord 的“关联”中连接 Spotify）",
    "Hover Controls": "悬停显示控件",
    "Show the player buttons only when the mouse is over it": "仅在鼠标悬停时显示播放器按钮",
    "Match Background": "背景与主题一致",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "让播放器融入其后方的背景，并将文字和图标切换为黑色或白色以获得最佳对比度",
    "Media Keys Fallback": "备用媒体键",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "没有 Spotify Premium 时，播放、暂停、下一首和上一首以媒体键发送（音量、进度、随机和循环需要 Premium）",
    "Previous Button Restarts Track": "上一首会重播当前曲目",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "当前曲目播放超过 3 秒时，上一首会从头重播",
    "Use Spotify Uris": "在 Spotify 应用中打开",
    "Open links in the Spotify app instead of the browser": "在 Spotify 应用而不是浏览器中打开链接",

    // player
    "Copy Song Name": "复制歌曲名",
    "Copy Song Link": "复制歌曲链接",
    "Open Song in Spotify": "在 Spotify 中打开歌曲",
    "Copy Artist Name": "复制艺人名",
    "Copy Artist Link": "复制艺人链接",
    "Open Artist in Spotify": "在 Spotify 中打开艺人",
    "Copy Album Name": "复制专辑名",
    "Copy Album Link": "复制专辑链接",
    "Open Album in Spotify": "在 Spotify 中打开专辑",
    "Open Album": "打开专辑",
    "View Album Cover": "查看专辑封面",
    "Volume": "音量",
    "by": "—",
    "on": "来自",
    "Failed to render Spotify Modal :(": "无法显示 Spotify 播放器 :(",
    "Check the console for errors": "请在控制台查看错误",
};

export default { strings } satisfies PluginStrings;
