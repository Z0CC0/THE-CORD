/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Simplified Chinese strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "把设置和数据备份到文件夹或 git 仓库，Discord 更新需经你确认后才进行",

    // option titles and descriptions
    "Automatic backup": "自动备份",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "自动备份：在你更改设置几分钟后（每小时最多一次），以及 Discord 启动时上次备份已过旧的情况下。选择文件夹之前不会执行任何操作",
    "Days before a backup is old": "备份多少天后算过旧",
    "When Discord starts, back up if the last backup is older than this many days": "Discord 启动时，如果上次备份早于这个天数就进行备份",
    "Send to the repository": "发送到仓库",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "每次备份后也发送到 git 仓库（push）。关闭：备份只记录在文件夹中",
    "Include keys and passwords": "包含密钥和密码",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "同时保存插件选项中其他服务的密钥和密码（例如 DeepL 密钥）。警告：远程仓库将因此保存它们，任何能读取仓库的人都能使用。关闭：它们不会进入备份，恢复时保留电脑上已有的那些",
    "Include large data": "包含大型数据",
    "Also save the data entries bigger than the limit below (for example many saved images)": "同时保存超过下方限制的数据（例如大量已保存的图片）",
    "Size limit of a data entry (MB)": "单项数据的大小限制 (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "超过此大小的数据不会被保存，除非开启上面的选项。GitHub 拒绝超过 100 MB 的文件",
    "Include Rivela's logs": "包含 Rivela 的日志",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "同时保存 Rivela 插件记录的消息和事件。它们是私人对话，可能很大。它保存的附件文件永远不会被包含",

    // panel
    "Backup": "备份",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "把哪些插件已开启、所有选项、你的 QuickCSS、主题文件以及插件数据（GIF 文件夹等）保存到你选择的文件夹，也可以保存到 git 仓库。重新安装后，再次选择该文件夹或下载仓库，然后恢复即可。",
    "Folder": "文件夹",
    "No folder chosen yet. Nothing is backed up until you choose one.": "尚未选择文件夹。选择之前不会备份任何内容。",
    "Choose folder": "选择文件夹",
    "Open folder": "打开文件夹",
    "Stop using this folder": "不再使用此文件夹",
    "Git repository (optional)": "git 仓库（可选）",
    "Save address": "保存地址",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "请使用私有仓库：公开仓库会把你的设置展示给任何人。登录由 git 自己完成，使用这台电脑上已有的配置：THE CORD 从不索要密码。",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "这台电脑上未找到 git。要使用仓库，请从 git-scm.com 安装。没有它文件夹也能用。",
    "This folder is a git repository.": "此文件夹是一个 git 仓库。",
    "Last backup": "上次备份",
    "No backup yet.": "尚无备份。",
    "The last backup failed.": "上次备份失败。",
    "Automatic": "自动",
    "Nothing had changed since the backup before it.": "自上一次备份以来没有任何变化。",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "这台电脑上未找到 git，因此没有记录或发送任何内容。文件夹中的文件依然是一份完整的备份。",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "git 未及时响应：它可能在等待你登录。请在该文件夹中打开终端并运行一次 \"git push\"。文件夹中的文件依然是一份完整的备份。",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "发送到仓库失败。文件夹中的文件依然是一份完整的备份。git 的提示如下：",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "git 无法从仓库获取最新版本。未做任何更改。git 的提示如下：",
    "Git could not download the repository. This is what git said:": "git 无法下载仓库。git 的提示如下：",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "git 无法记录这次备份。文件夹中的文件依然是一份完整的备份。git 的提示如下：",
    "Sent to the repository.": "已发送到仓库。",
    "The repository already had everything.": "仓库里已经是最新的。",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "已记录在这台电脑的仓库中，未发送：发送已关闭。",
    "Recorded in the repository on this PC. It has no address to send to yet.": "已记录在这台电脑的仓库中。它还没有可发送的地址。",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "另一项备份或恢复仍在进行。请稍后再试。",
    "Choose the backup folder first.": "请先选择备份文件夹。",
    "The backup could not be written.": "无法写入备份。",
    "OK": "确定",

    // restore
    "Written on": "写入时间",
    "THE CORD version": "THE CORD 版本",
    "Plugins with settings": "有设置的插件",
    "Plugins switched on": "已开启的插件",
    "Data entries": "数据项",
    "Theme files": "主题文件",
    "Messages of Rivela's log": "Rivela 日志中的消息",
    "What will be replaced": "将被替换的内容",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "THE CORD 及其插件的全部设置，以及你的 QuickCSS。",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "备份中的数据项。这台电脑上有而备份中没有的数据项保持不变。",
    "Theme files with the same name.": "同名的主题文件。",
    "Rivela's messages are added to its log: none is deleted.": "Rivela 的消息会被添加到它的日志中：不会删除任何一条。",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "此备份包含其他服务的密钥和密码：它们会替换这台电脑上的那些。",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "此备份不包含其他服务的密钥和密码：保留这台电脑上的那些。",
    "A copy of what is replaced is saved first, so you can undo the restore.": "会先保存一份被替换内容的副本，因此你可以撤销恢复。",
    "Restore": "恢复",
    "There is no saved copy to go back to.": "没有可以回退的已保存副本。",
    "There is no backup in this folder.": "此文件夹中没有备份。",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "无法读取备份的文件列表 (manifest.json)。未做任何更改。",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "此备份由更新版本的 THE CORD 写入。请先更新 THE CORD，再进行恢复。未做任何更改。",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "备份中的部分文件缺失或在写入后被修改，因此没有恢复。未做任何更改。",
    "Restored, but some entries could not be put back": "已恢复，但部分数据项未能写回",
    "Restore complete": "恢复完成",
    "Keys and passwords kept from this PC": "从这台电脑保留的密钥和密码",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "请立即重启 Discord：在此之前，正在运行的插件可能会用旧数据覆盖已恢复的内容。",
    "Restart now": "立即重启",
    "Later": "稍后",
    "Go back to the copy saved before the last restore?": "回到上次恢复之前保存的副本吗？",
    "Restore this backup?": "恢复此备份吗？",
    "Cancel": "取消",
    "Restoring...": "正在恢复...",
    "Restore failed": "恢复失败",
    "The restore stopped before it was complete.": "恢复在完成之前停止了。",

    // restore from a git address
    "Git could not download the repository.": "git 无法下载仓库。",
    "That folder already has files in it. Choose an empty folder.": "该文件夹中已有文件。请选择一个空文件夹。",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "该文件夹位于 THE CORD 自己的数据文件夹内，重新安装可能会将其清除。请选择其他文件夹。",
    "The repository could not be downloaded.": "无法下载仓库。",
    "Restore from a git address": "从 git 地址恢复",
    "Choose folder and download": "选择文件夹并下载",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "输入存放你备份的仓库地址。接着选择一个空文件夹：仓库会下载到那里，该文件夹将成为你的备份文件夹。",
    "Downloading the repository...": "正在下载仓库...",

    // panel: progress and results
    "Loading...": "加载中...",
    "Something went wrong.": "出了点问题。",
    "Waiting for you to choose a folder...": "等待你选择文件夹...",
    "The folder could not be used.": "无法使用该文件夹。",
    "Saving the address...": "正在保存地址...",
    "Address saved.": "地址已保存。",
    "Address removed.": "地址已移除。",
    "Backing up...": "正在备份...",
    "The backup is in the folder, but git had a problem: see the panel.": "备份已在文件夹中，但 git 遇到了问题：请查看面板。",
    "Nothing had changed since the last backup.": "自上次备份以来没有任何变化。",
    "Backup done.": "备份完成。",
    "Checking the backup...": "正在检查备份...",
    "Asking git for the latest version...": "正在向 git 获取最新版本...",
    "Git could not get the latest version from the repository.": "git 无法从仓库获取最新版本。",
    "Saving...": "正在保存...",
    "Back up now": "立即备份",
    "Restore from the folder": "从文件夹恢复",
    "Pull and restore": "拉取最新版本并恢复",
    "Undo the last restore": "撤销上次恢复",
    "The backup writes files and runs git, so it only works in the desktop app.": "备份需要写入文件并运行 git，因此只能在桌面应用中使用。",

    // repository address problems
    "Type the address of the repository first.": "请先输入仓库地址。",
    "The address is too long.": "地址过长。",
    "The address cannot start with a dash.": "地址不能以短横线开头。",
    "The address cannot contain spaces.": "地址不能包含空格。",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "只接受以 https:// 开头或形如 git@host:path 的地址。",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "地址中包含用户名、密码或令牌：请将其删除。git 会使用这台电脑上已有的配置自行登录。",
    "The server name in the address is not valid.": "地址中的服务器名称无效。",
    "The part of the address after the server name is not valid.": "地址中服务器名称之后的部分无效。",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "自动备份失败。请打开 Sistema 插件的设置查看原因。",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 个文件，$2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "有 $1 个数据项未被保存（过大、私密或无法保存）。列表见 manifest.json。"],
];

export default { strings, rules } satisfies PluginStrings;
