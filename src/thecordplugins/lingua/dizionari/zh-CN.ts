/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Simplified Chinese for the engine's own interface (settings section, plugin
 * list, plugin modal, updater, notifications, prompts). Keys are the exact
 * English text nodes as rendered. Plugins ship their own strings in a
 * `translations.zh-CN` map on the plugin object.
 */

import type { LanguagePack, Rule, Strings } from "../types";

const strings: Strings = {
    // ---- Lingua plugin
    "Language": "语言",
    "Language of THE CORD's interface": "THE CORD 界面语言",
    "Same as Discord": "跟随 Discord",
    "English": "英语",
    "Shows THE CORD's interface in your language (follows Discord's language, or pick one). Turn it off for English": "用你的语言显示 THE CORD 界面（跟随 Discord 或自行选择）。关闭即为英语",

    // ---- sidebar
    "Plugins": "插件",
    "Themes": "主题",
    "THE CORD Settings": "THE CORD 设置",

    // ---- main tab
    "Quick Actions": "快捷操作",
    "Notification Log": "通知记录",
    "Edit QuickCSS": "编辑 QuickCSS",
    "Relaunch Discord": "重启 Discord",
    "Open Settings Folder": "打开设置文件夹",
    "View Source Code": "查看源代码",
    "Settings": "设置",
    "Hint: You can change the position of this settings section in the": "提示：此设置区域的位置可在",
    "settings of the Settings plugin": "Settings 插件的设置中更改",
    "Enable Custom CSS": "启用自定义 CSS",
    "Apply your configured QuickCSS": "应用你编写的 QuickCSS",
    "Enable React Developer Tools": "启用 React Developer Tools",
    "Mainly useful for plugin developers. Ignore this if you don't know what it is": "主要供插件开发者使用。如果不知道这是什么，请忽略",
    "Disable the window frame": "禁用窗口边框",
    "Enable the system's title bar in addition to Discord's custom one": "在 Discord 自定义标题栏之外，同时显示系统标题栏",
    "Enable window transparency": "启用窗口透明",
    "A theme that supports transparency is required or this will do nothing. Stops the window from being resizable as a side effect": "需要支持透明的主题，否则无效。副作用：窗口将无法调整大小",
    "Register Ctrl+Q as shortcut to close Discord (Alternative to Alt+F4)": "将 Ctrl+Q 注册为关闭 Discord 的快捷键（Alt+F4 的替代）",
    "Disable minimum window size": "禁用窗口最小尺寸",
    "Allows you to resize the window to any size, even smaller than Discord's minimum size": "允许将窗口调整为任意大小，甚至小于 Discord 的最小尺寸",
    "Block Discord Analytics": "屏蔽 Discord 数据统计",
    "Updates": "更新",
    "Backup & Restore": "备份与恢复",

    // ---- updater
    "Automatically update": "自动更新",
    "Automatically update THE CORD without confirmation prompt": "自动更新 THE CORD，无需确认",
    "Get notified when an automatic update completes": "自动更新完成时通知我",
    "Show a notification when THE CORD automatically updates": "THE CORD 自动更新时显示通知",
    "Repo": "仓库",
    "Failed to retrieve - check console": "获取失败 - 请查看控制台",
    "Loading...": "加载中...",
    "Check for Updates": "检查更新",
    "Update Now": "立即更新",
    "Up to Date!": "已是最新！",
    "No updates found!": "未找到更新！",
    "There is 1 Update": "有 1 个更新",
    "Update Success!": "更新成功！",
    "Successfully updated. Restart now to apply the changes?": "更新成功。现在重启以应用更改？",
    "Restart": "重启",
    "Not now!": "暂不！",
    "Failed to check updates. Check the console for more info": "检查更新失败。详情请查看控制台",
    "An unknown error occurred": "发生未知错误",
    "Oops!": "哎呀！",
    "OK": "确定",
    "A THE CORD update is available!": "THE CORD 有可用更新！",
    "Click here to view the update": "点击此处查看更新",
    "THE CORD has been updated!": "THE CORD 已更新！",
    "Click here to restart": "点击此处重启",

    // ---- backup
    "Warning": "警告",
    "Importing a settings file will overwrite your current settings.": "导入设置文件将覆盖当前设置。",
    "You can import and export your THE CORD settings as a JSON file.": "你可以将 THE CORD 设置导入或导出为 JSON 文件。",
    "This allows you to easily transfer your settings to another device,": "这样可以轻松地将设置转移到另一台设备，",
    "or recover your settings after reinstalling THE CORD or Discord.": "或在重新安装 THE CORD 或 Discord 后恢复设置。",
    "Settings Export contains:": "导出的设置包含：",
    "— Custom QuickCSS": "— 自定义 QuickCSS",
    "— Theme Links": "— 主题链接",
    "— Plugin Settings": "— 插件设置",
    "Import Settings": "导入设置",
    "Export Settings": "导出设置",

    // ---- notifications
    "Notifications": "通知",
    "Notification Settings": "通知设置",
    "Notification Style": "通知样式",
    "Only use Desktop notifications when Discord is not focused": "仅在 Discord 未处于前台时使用桌面通知",
    "Always use Desktop notifications": "始终使用桌面通知",
    "Always use Vencord notifications": "始终使用 Vencord 通知",
    "Desktop Notifications": "桌面通知",
    ": Native Desktop notifications (like when you get a ping)": "：系统原生桌面通知（例如被提及时）",
    "Vencord Notifications": "Vencord 通知",
    ": These are in-app notifications": "：应用内通知",
    "Notification Position": "通知位置",
    "Top Right": "右上角",
    "Bottom Right": "右下角",
    "Notification Timeout": "通知显示时长",
    "Set to 0s to never automatically time out": "设为 0s 则永不自动消失",
    "Notification Log Limit": "通知记录上限",
    "The amount of notifications to save in the log until old ones are removed.": "记录中保存的通知数量，超出后移除旧通知。",
    "Set to": "设为",
    "to disable Notification log and": "以禁用通知记录，",
    "to never automatically remove old Notifications": "则永不自动移除旧通知",
    "Desktop Notification Permission denied": "桌面通知权限被拒绝",
    "You have denied Notification Permissions. Thus, Desktop notifications will not work!": "你已拒绝通知权限，因此桌面通知将无法使用！",
    "Clear Notification Log": "清空通知记录",
    "Do it!": "确定！",
    "Dismiss Notification": "关闭通知",

    // ---- plugins tab
    "Plugin Management": "插件管理",
    "Press the cog wheel or info icon to get more info on a plugin": "点击齿轮或信息图标查看插件详情",
    "Plugins with a cog wheel have settings you can modify!": "带齿轮的插件有可修改的设置！",
    "Search for a plugin...": "搜索插件...",
    "Filter by Type": "按类型筛选",
    "Filter by Tags": "按标签筛选",
    "Show All": "显示全部",
    "Show Enabled": "显示已启用",
    "Show Disabled": "显示已禁用",
    "Show New": "显示新增",
    "Show Favorites": "显示收藏",
    "Show API Plugins": "显示 API 插件",
    "Show UserPlugins": "显示 UserPlugins",
    "No plugins meet the search criteria.": "没有符合搜索条件的插件。",
    "Are you looking for:": "你是否在找：",
    "Restart required!": "需要重启！",
    "The following plugins require a restart:": "以下插件需要重启：",
    "This plugin is required by:": "此插件被以下插件依赖：",
    "This plugin is required for THE CORD to function.": "此插件是 THE CORD 运行所必需的。",
    "Manage plugin UI elements": "管理插件界面元素",
    "Chatbar Buttons": "聊天栏按钮",
    "These are the buttons on the right side of the chat input bar": "聊天输入栏右侧的按钮",
    "Message Popover Buttons": "消息悬浮按钮",
    "These are the floating buttons on the right when you hover over a message": "鼠标悬停在消息上时右侧出现的浮动按钮",
    "Required Plugins": "必需插件",
    "NEW": "新",

    // ---- plugin modal
    "Authors": "作者",
    "There are no settings for this plugin.": "此插件没有设置。",
    "View more info": "查看更多信息",
    "View source code": "查看源代码",
    "An error occurred while rendering this plugin's custom Info Component": "渲染此插件的自定义信息组件时出错",
    "Enter a value": "输入一个值",
    "Enter a number": "输入一个数字",
    "Select an option": "选择一个选项",
    "Invalid input provided": "输入无效",
    "Restart to apply changes!": "重启以应用更改！",

    // ---- Settings core plugin
    "Adds Settings UI and debug info": "添加设置界面和调试信息",
    "Settings Location": "设置位置",
    "Where to put the THE CORD settings section": "THE CORD 设置区域的放置位置",
    "At the very top": "最顶部",
    "Above the Nitro section": "Nitro 区域上方",
    "Below the Nitro section": "Nitro 区域下方",
    "Above Activity Settings": "活动设置上方",
    "Below Activity Settings": "活动设置下方",
    "At the very bottom": "最底部",
    "Include Vencord Info When Copying": "复制时包含 Vencord 信息",
    "Also copy THE CORD info (THE CORD, Electron, Chromium) when clicking the version info in the bottom left area of the Settings page": "点击设置页面左下角的版本信息时，同时复制 THE CORD 信息（THE CORD、Electron、Chromium）",
    "Disables Discord's analytics and crash reporting": "禁用 Discord 的数据统计和崩溃报告",
    "Disable Analytics": "禁用数据统计",
    "Disable Discord's tracking (analytics/'science')": "禁用 Discord 的跟踪（analytics/'science'）",

    // ---- prompts
    "Restart Required": "需要重启",
    "A restart is required to apply this change": "需要重启才能应用此更改",
    "Restart now": "立即重启",
    "Later!": "稍后！",
    "Are you sure?": "确定吗？",
    "Nevermind": "算了",
    "Oh no!": "糟糕！",

    // ---- themes
    "Theme Performance": "主题性能",
    "Local Themes": "本地主题",
    "Online Themes": "在线主题",
    "Open Themes Folder": "打开主题文件夹",
    "Load missing Themes": "加载缺失的主题",
    "Find Themes:": "查找主题：",
    "BetterDiscord theme list": "BetterDiscord 主题列表",
    "External Resources": "外部资源",
    "For security reasons, loading resources (styles, fonts, images, ...) from most sites is blocked.": "出于安全考虑，从大多数网站加载资源（样式、字体、图片等）已被阻止。",
    "Make sure all your assets are hosted on GitHub, GitLab, Codeberg, Imgur, Discord or Google Fonts.": "请确保所有资源托管在 GitHub、GitLab、Codeberg、Imgur、Discord 或 Google Fonts 上。",
    "If using the BD site, click on \"Download\" and place the downloaded .theme.css file into your themes folder.": "如果使用 BD 网站，请点击“Download”，然后将下载的 .theme.css 文件放入主题文件夹。",
    "Paste links to css files here": "在此粘贴 CSS 文件链接",
    "One link per line": "每行一个链接",
    "Make sure to use direct links to files (raw or github.io)!": "请使用文件的直接链接（raw 或 github.io）！",
    "You can prefix lines with @light or @dark to toggle them based on your Discord theme": "可在行首加上 @light 或 @dark，根据 Discord 主题切换启用",
    "Enter Theme Links...": "输入主题链接...",
    "Website": "网站",
    "Invalid or expired invite": "邀请无效或已过期",
    "Blocked Resources": "被阻止的资源",
    "Blocked URLs": "被阻止的 URL",
    "Some images, styles, or fonts were blocked because they come from disallowed domains.": "部分图片、样式或字体因来自不允许的域名而被阻止。",
    "It is highly recommended to move them to GitHub or Imgur. But you may also allow domains if you fully trust them.": "强烈建议将它们移到 GitHub 或 Imgur。如果你完全信任某些域名，也可以允许它们。",
};

const rules: Rule[] = [
    [/^There are (\d+) Updates$/, "有 $1 个更新"],
    [/^This will permanently remove (\d+) notifications?\. This action cannot be undone\.$/, "将永久删除 $1 条通知。此操作无法撤销。"],
    [/^Failed to render the (.+) tab\. If this issue persists, try using the installer to reinstall!$/, "$1 标签页渲染失败。如果问题持续，请尝试使用安装程序重新安装！"],
    [/^(\d+) plugins? (?:require|requires) a restart$/, "$1 个插件需要重启"],
];

export default { code: "zh-CN", name: "简体中文", strings, rules } satisfies LanguagePack;
