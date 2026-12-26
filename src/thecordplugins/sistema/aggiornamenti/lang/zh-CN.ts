/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Simplified Chinese strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "确认后才更新 Discord",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "让 Discord 桌面应用及其原生模块保持在你现有的版本，直到你确认更新，并在有更新等待时提醒你（仅限 Windows，下次重启后生效）。Discord 每次启动都会从服务器加载的网页界面不在保留范围内",
    "Hold Max Days": "最长等待天数",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "一个更新最多可以等待多少天，之后保留会自行结束。旧版本缺少安全修复，并且会逐渐偏离 Discord 服务器的预期，所以等待总有尽头",
    "Warn Web Build Change": "网页构建变化时提醒",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "当 Discord 加载了新的网页界面构建时在启动时提醒你，这部分无法保留，界面挂钩正依赖于它（大约每天一次）",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "此处不可用：保留功能只针对 Windows x64 上的 Discord 编写和验证。",
    "The hold is off: Discord updates by itself.": "保留已关闭：Discord 会自行更新。",
    "Turned on. Restart Discord to start holding.": "已开启。重启 Discord 后开始保留。",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "未保留：Discord 的更新器没有按保留功能预期的方式加载，所以 Discord 会自行更新。",
    "Update allowed: Discord installs it at its next start.": "已允许更新：Discord 会在下次启动时安装。",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "保留在达到最长天数后已自行结束：Discord 会自行更新。",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "未保留：当前安装正处于更新过程中，所以不干预 Discord 的更新器。",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "目前没有已知的等待更新：尚未询问 Discord 的更新服务器。",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "网页界面：不保留，Discord 每次启动或重新加载都会加载最新的构建。",
    "The newest web build is the one you are running.": "最新的网页构建就是你正在使用的。",
    "A newer web build is out: the next start or reload of Discord loads it.": "已有更新的网页构建：Discord 下次启动或重新加载时会加载它。",
    "Reading the state of the hold": "正在读取保留状态",
    "Check now": "立即检查",
    "Update now": "立即更新",

    // the two choices
    "Update Discord now?": "现在更新 Discord 吗？",
    "Newer native modules will replace the ones you have.": "更新的原生模块将替换你现有的模块。",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord 会重启并安装更新。更新可能改变此模组所挂钩的代码：用界面构建器制作的布局可能会失效，直到调整好为止。",
    "The restart also loads the newest web interface, as every start of Discord does.": "和 Discord 每次启动一样，重启也会加载最新的网页界面。",
    "Later": "稍后",
    "The hold could not be lifted. Turn the option off to update.": "无法解除保留。请关闭该选项以进行更新。",

    // notifications
    "Discord update waiting": "Discord 有更新在等待",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Discord 更新的原生模块已被保留。点击选择：立即更新或稍后。",
    "New Discord web build": "Discord 新的网页构建",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "正在保留 Discord $1。"],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "等待中：Discord $1，首次发现于 $2。保留将于 $3 自行结束。"],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "等待中：Discord $1，首次发现于 $2。"],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "等待中：更新的原生模块，首次发现于 $1。保留将于 $2 自行结束。"],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "等待中：更新的原生模块，首次发现于 $1。"],
    [/^No update waiting, checked on (.+)\.$/, "没有等待中的更新，检查于 $1。"],
    [/^Discord's update server could not be asked: (.+)$/, "无法询问 Discord 的更新服务器：$1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "网页界面：构建 $1，自 $2 起在此加载。它不被保留：Discord 每次启动或重新加载都会加载最新的构建。"],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 将替换 $2。"],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 已被保留，你现在是 $2。点击选择：立即更新或稍后。"],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord 加载了网页构建 $1，之前是 $2。如果界面有些地方看起来不对，很可能就是这个原因。"],
];

export default { strings, rules } satisfies PluginStrings;
