/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Simplified Chinese strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "展开的角色和个人资料、平台指示器、禁言倒计时、好友页中的隐含关系，以及空闲用户名查找",
    "Profile Popout": "资料弹窗",
    "What opens when you click a name or an avatar": "点击名字或头像时打开什么",
    "Discord's popout": "Discord 的弹窗",
    "Popout with every role shown": "展开全部身份组的弹窗",
    "The full profile instead of the popout": "用完整资料代替弹窗",
    "Platform Indicators": "平台指示器",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "显示用户所用的平台（桌面、手机、网页、主机、VR）",
    "Indicators In Member List": "成员列表中的指示器",
    "Show platform indicators in the member list": "在成员列表中显示平台指示器",
    "Indicators In Profiles": "资料中的指示器",
    "Show platform indicators in user profiles, as badges": "在用户资料中以徽章形式显示平台指示器",
    "Indicators In Messages": "消息中的指示器",
    "Show platform indicators next to the name in messages": "在消息中的名字旁显示平台指示器",
    "Color Mobile Indicator": "手机指示器着色",
    "Make the mobile indicator match the color of the user status": "让手机指示器使用用户状态的颜色",
    "Timeout Duration": "禁言时长",
    "Show how much longer a timed out member's timeout will last": "显示被禁言成员的禁言还剩多久",
    "Timeout Display": "禁言显示位置",
    "Where to show the timeout duration": "在哪里显示禁言时长",
    "In the tooltip": "在提示框中",
    "Next to the timeout icon": "在禁言图标旁",
    "Implicit Relationships": "隐性关系",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "在好友页显示“隐性”分区：经常与你交流却不是好友的人",
    "Sort By Affinity": "按亲密度排序",
    "Sort implicit relationships by how much you interact with them": "按你与对方的互动多少对隐性关系排序",
    "timeout remaining": "后禁言结束",
    "Implicit": "隐性",
    "Desktop": "桌面",
    "Web": "网页",
    "Mobile": "手机",
    "Embedded (Console or Game)": "嵌入式（主机或游戏）",
    "VR": "VR",

    // free username finder
    "Find free usernames": "查找空闲用户名",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "随意筛选，只有检查才计数：Discord 允许约 20 次，之后暂停约 35 分钟。",
    "Done": "完成",
    "Try a name": "试一个名字",
    "Check": "检查",
    "2 to 32 characters: letters, numbers, _ and a single .": "2 到 32 个字符：字母、数字、_ 和单个 .",
    "Copy": "复制",
    "Filters": "筛选",
    "Italian and English": "意大利语和英语",
    "Italian": "意大利语",
    "English": "英语",
    "Invented": "自创",
    "Other names": "其他名字",
    "Must contain these letters": "必须包含这些字母",
    "Starts with": "开头为",
    "Ends with": "结尾为",
    "Only free names": "仅空闲名字",
    "Stop": "停止",
    "Check them all slowly": "慢慢检查全部",
    "Click a name to check it, click a free one to copy it.": "点击名字进行检查，点击空闲的名字进行复制。",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "空闲指现在空闲：你使用时，Discord 仍可能拒绝保留的名字。名字在 Discord 自己的设置中更改。",
    "Can't reach Discord. Check your connection and try again.": "无法连接 Discord。请检查网络后重试。",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord 要求验证码，搜索已停止。请稍后再试。",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "Discord 仍因请求过多而拒绝，搜索已停止。请稍后再试。",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "隐性 — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Discord 限制：$1 后继续检查"],
    [/^"(.+)" is free$/, "“$1” 空闲"],
    [/^"(.+)" is taken$/, "“$1” 已被占用"],
    [/^"(.+)" is not allowed: (.*)$/, "“$1” 不允许：$2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "$1 个名字，已检查 $2，空闲 $3"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "正在自动检查，还剩 $1 个。只要 Discord 开着就会继续，即使关闭此窗口。"],
    [/^First (\d+) shown$/, "显示前 $1 个"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord 返回错误（HTTP $1），搜索已停止。"],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "本次会话已检查 $1 个名称，搜索已停止。重启 Discord 后可以继续。"],
];

export default { strings, rules } satisfies PluginStrings;
