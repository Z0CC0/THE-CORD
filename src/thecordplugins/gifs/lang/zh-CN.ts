/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Simplified Chinese strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "发送后保持打开并默认显示收藏的 GIF 选择器、收藏之外的文件夹、从所选频道收集 GIF、立即显示的 GIF，以及可为聊天或选择器中任意媒体加字幕的 GIF 制作器，以及作为 GIF 导入的 WhatsApp 贴纸",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "保持选择器打开",
    "Keep the GIF picker open after sending a GIF": "发送 GIF 后保持 GIF 选择器打开",
    "Close With Ctrl": "Ctrl 关闭",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "Ctrl+点击 GIF 可发送并关闭选择器，与 Discord 默认行为一致",
    "Focus Chat After Send": "发送后聚焦聊天框",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "发送 GIF 后将焦点移回聊天框（关闭 = 焦点留在 GIF 搜索框）",
    "Fast Gifs": "快速 GIF",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "先立即以低画质显示 GIF，随着大尺寸版本到达逐步变清晰（选择器和聊天）",
    "Fast Gifs Direct Tenor": "聊天中也快速显示 GIF",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "聊天中 Discord 通过代理加载 Tenor GIF，代理只有大尺寸版本：改为直接从 Tenor 加载（Tenor 会看到你的 IP，选择器中本来就是如此）",
    "Collections": "文件夹",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "GIF 选择器中收藏之外的文件夹。右键点击聊天或选择器中的 GIF 可将其加入文件夹",
    "Only Show Collections": "仅显示文件夹",
    "Show only your folders in the picker, hide Tenor's trending categories": "选择器中仅显示你的文件夹，隐藏 Tenor 的热门分类",
    "Prevent Duplicates": "防止重复",
    "Refuse to add the same GIF twice to a folder": "拒绝将同一 GIF 重复加入文件夹",
    "Confirm Deletions": "删除前确认",
    "Ask before deleting a folder or removing a GIF from it": "删除文件夹或从中移除 GIF 前先询问",
    "Collections Sort": "文件夹排序",
    "How folders are sorted in the picker": "选择器中文件夹的排序方式",
    "Collections Tools": "文件夹工具",
    "Import, export or wipe your folders": "导入、导出或清空文件夹",
    "Farm Channels": "收集频道",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "GIF 收集：要收集的频道 ID，用逗号分隔。在这些频道发送的每个 GIF 都会保存到以频道命名的文件夹中",
    "Farm History": "收集历史消息",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "同时收集这些频道的历史消息（扫描整个历史记录，重启后从中断处继续）",
    "Farm Panel": "收集状态",
    "Farming status": "收集状态",

    // sort component
    "Sort by": "排序依据",
    "Name": "名称",
    "Creation date": "创建日期",
    "Last update": "最后更新",
    "Order": "顺序",
    "Ascending": "升序",
    "Descending": "降序",

    // tools
    "Import folders": "导入文件夹",
    "Export folders": "导出文件夹",
    "Delete all folders": "删除所有文件夹",
    "Importing replaces all your current folders.": "导入将替换当前所有文件夹。",
    "Import": "导入",
    "Cancel": "取消",
    "This deletes every folder and every GIF in them.": "这将删除所有文件夹及其中的全部 GIF。",
    "Delete everything": "全部删除",
    "Folders imported.": "文件夹已导入。",

    // context menus
    "Add to folder": "添加到文件夹",
    "New folder": "新建文件夹",
    "Folder info": "文件夹信息",
    "Rename": "重命名",
    "Delete folder": "删除文件夹",
    "Remove": "移除",
    "Info": "信息",
    "Copy URL": "复制 URL",
    "URL copied": "URL 已复制",
    "Move to folder": "移动到文件夹",
    "Delete this folder and everything in it?": "删除此文件夹及其中的所有内容？",
    "Remove this GIF from the folder?": "从文件夹中移除此 GIF？",
    "Delete": "删除",
    "That folder already exists": "该文件夹已存在",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "无法读取你的 GIF 文件夹，因此没有保存任何内容。请重启 Discord。",
    "This GIF is already in the folder": "此 GIF 已在文件夹中",

    // modals
    "Folder": "文件夹",
    "GIFs": "GIF",
    "Created": "创建于",
    "Last updated": "最后更新",
    "GIF": "GIF",
    "Added": "添加于",
    "Width": "宽度",
    "Height": "高度",
    "Close": "关闭",
    "Pick the destination folder": "选择目标文件夹",
    "Folder name": "文件夹名称",
    "Create": "创建",
    "Rename folder": "重命名文件夹",
    "New name": "新名称",
    "Name can't be longer than 24 characters": "名称不能超过 24 个字符",
    "Unknown": "未知",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "没有要收集的频道。请在上方字段中粘贴一个或多个频道 ID。",
    "Scan past": "扫描历史",
    "Resume": "继续",
    "Rescan past": "重新扫描历史",
    "Stop": "停止",
    "Forget progress": "清除进度",

    // picker on Favorites and GIF maker
    "Open On Favorites": "默认打开收藏",
    "Open the GIF picker on your Favorites instead of the trending categories": "打开 GIF 选择器时显示你的收藏，而不是热门分类",
    "Gif Maker": "GIF 制作器",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF：右键聊天中的图片、视频或 GIF，或选择器中的结果，把它做成带字幕或对话气泡的 GIF，然后发送或保存",
    "Gif Maker Max Width": "建议的最大宽度",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "GIF 制作器为新 GIF 建议的最大宽度（更大的来源会被缩小，你仍可输入最多 1024）",
    "Gif Maker Max Height": "建议的最大高度",
    "Largest height the GIF maker proposes for a new GIF": "GIF 制作器为新 GIF 建议的最大高度",
    "Make GIF": "制作 GIF",
    "Edit GIF": "编辑 GIF",
    "Send": "发送",
    "Export": "导出",
    "Generating GIF...": "正在生成 GIF...",
    "Captions": "字幕",
    "None": "无",
    "Caption": "字幕",
    "Bubble": "气泡",
    "Text": "文本",
    "Enter caption...": "输入字幕...",
    "Font": "字体",
    "Font size": "字体大小",
    "Pick a font": "选择字体",
    "Click on the preview to position the bubble tip": "点击预览来放置气泡的尖端",
    "Tip base": "尖端底部",
    "Dimensions": "尺寸",
    "Video load timed out": "视频加载超时",
    "Video capture timed out": "视频捕获超时",
    "Unsupported animated image format": "不支持的动图格式",

    // sticker import
    "Sticker Import": "导入贴纸",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "将 WhatsApp 贴纸（或任何图片）以 GIF 形式放入文件夹：从 WhatsApp Desktop 拖进来",
    "Import stickers": "导入贴纸",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "从 WhatsApp Desktop 把贴纸拖到这里，或选择图片文件。它们会成为 GIF 选择器文件夹中的 GIF。",
    "Drop stickers here": "把贴纸拖到这里",
    "Choose files": "选择文件",
    "Clear": "清空",
    "Size": "尺寸",
    "Small (160 px)": "小（160 px）",
    "Medium (256 px)": "中（256 px）",
    "Large (512 px, as on WhatsApp)": "大（512 px，与 WhatsApp 相同）",
    "Import stickers here": "在此导入贴纸",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "已保存 $1 个 GIF · 正在扫描历史：已读取 $2 条消息$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "已保存 $1 个 GIF · 历史已全部扫描（$2 条消息）$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "已保存 $1 个 GIF · 扫描暂停于 $2 条消息$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "已保存 $1 个 GIF · 历史尚未扫描$2"],
    [/ · error: /, " · 错误："],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "无法加载图片：$1"],
    [/^fetch failed: (\d+)$/, "下载失败：$1"],
    [/^Video load failed: (.+)$/, "视频加载失败：$1"],
    [/^Invalid video: (.+)$/, "无效的视频：$1"],
    [/^Video failed while playing \((.+)\)$/, "视频播放时出错（$1）"],
    [/^(\d+) files ready$/, "$1 个文件就绪"],
    [/^Converting (\d+) of (\d+)$/, "正在转换 $1 / $2"],
    [/^Sending (\d+) of (\d+)$/, "正在发送 $1 / $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "它们会在 $1 中发送一次，那里的所有人都能看到。文件夹中的 GIF 需要一个链接，这就是获取方式：请使用只有你能看到的频道，例如你自己服务器中的频道。"],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "已添加 $1，已导入过 $2，失败 $3"],
];

export default { strings, rules } satisfies PluginStrings;
