/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Simplified Chinese strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "压缩文件",
    "Compress Without Asking": "不询问直接压缩",
    "Compress Limit": "压缩上限",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "图片或视频超过上传上限时，提议把它缩小到能放得下。不会发送任何内容：缩小后的文件会出现在消息框里",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "超过上限的文件立即缩小，不先询问（窗口仍会显示进度，也可以取消）",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "把文件缩小到的上传上限，单位 MB。0 = Discord 在这里给你的上限（包含 Nitro 和服务器助力），读取不到时为 10 MB",

    // the window
    "Shrink to fit": "缩小到能放得下",
    "Shrink": "缩小",
    "Cancel": "取消",
    "Close": "关闭",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "读取不到 Discord 的上限，因此按 10 MB 处理。可以在 Chat 插件的选项里另设一个。",
    "Reading the file…": "正在读取文件…",
    "Waiting for its turn": "正在排队",
    "In the message box": "已在消息框里",
    "Quality: high": "画质：高",
    "Quality: good": "画质：好",
    "Quality: fair": "画质：一般",
    "Quality: low": "画质：低",
    "Stays a JPEG, as sharp as fits": "仍是 JPEG，在上限内尽量清晰",
    "Becomes a WebP, as sharp as fits": "转为 WebP，在上限内尽量清晰",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "动态 GIF 无法缩小",
    "Animated images cannot be shrunk": "动态图片无法缩小",
    "This kind of file cannot be shrunk": "这种文件无法缩小",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "声音的格式在这里无法解码：副本将没有声音",
    "The sound could not be encoded here: the copy is silent": "声音在这里无法编码：副本没有声音",
    "The chat this file was for is gone": "这个文件要发往的聊天已经不存在",
    "Something went wrong while shrinking this file": "缩小这个文件时出了问题",
    "This image cannot be encoded here": "这张图片在这里无法编码",
    "This image cannot be read here": "这张图片在这里无法读取",
    "This image could not be brought under the limit": "无法把这张图片压到上限以内",
    "This file has no video that can be read here": "这个文件里没有能在这里读取的视频",
    "This video's format cannot be decoded here": "这个视频的格式在这里无法解码",
    "This video cannot be read here": "这个视频在这里无法读取",
    "No video encoder is available here": "这里没有可用的视频编码器",
    "This video cannot be converted here": "这个视频在这里无法转换",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "动态 GIF 无法缩小到上传上限以内",
    "Only images and videos can be shrunk to fit the upload limit": "只有图片和视频可以缩小到上传上限以内",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "超过了这里的上传上限（$1）。缩小后的副本会出现在消息框里：不会发送任何内容。"],
    [/^(.+) → about (.+)$/, "$1 → 约 $2"],
    [/^(.+) → at most (.+)$/, "$1 → 最多 $2"],
    [/^Quality: (\d+)%$/, "画质：$1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "太长，放不下：$1 放进 $2 只剩 $3 kbps，而能看的副本需要 $4 kbps。这个视频大约能放下 $5。"],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "副本有 $1，超过上限，再小就没法看了"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "第一个副本有 $1：再试一次，更小一些"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "试了两次仍有 $1，超过上限 $2"],
    [/^Shrunk from (.+) to (.+)$/, "已从 $1 缩小到 $2"],
];

export default { strings, rules } satisfies PluginStrings;
