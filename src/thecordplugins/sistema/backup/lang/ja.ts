/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Japanese strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "設定とデータをフォルダまたは git リポジトリにバックアップし、Discord の更新はあなたが確認してから行います",

    // option titles and descriptions
    "Automatic backup": "自動バックアップ",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "自動でバックアップします：設定を変更して数分後（最大で 1 時間に 1 回）、および Discord の起動時に前回のバックアップが古い場合。フォルダを選ぶまでは何も行いません",
    "Days before a backup is old": "バックアップを古いとみなす日数",
    "When Discord starts, back up if the last backup is older than this many days": "Discord の起動時、前回のバックアップがこの日数より古ければバックアップします",
    "Send to the repository": "リポジトリに送信",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "バックアップのたびに git リポジトリにも送信します（push）。オフ：バックアップはフォルダに記録されるだけです",
    "Include keys and passwords": "キーとパスワードを含める",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "プラグインのオプションに保存されている他サービスのキーやパスワード（例：DeepL のキー）も保存します。注意：リモートリポジトリにそれらが保存され、読める人は誰でも使えてしまいます。オフ：バックアップには含まれず、復元時は PC にすでにあるものが保持されます",
    "Include large data": "大きなデータを含める",
    "Also save the data entries bigger than the limit below (for example many saved images)": "下の上限より大きいデータも保存します（例：保存した多数の画像）",
    "Size limit of a data entry (MB)": "データ 1 件のサイズ上限 (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "これより大きいデータは、上のオプションがオンでない限り含まれません。GitHub は 100 MB を超えるファイルを拒否します",
    "Include Rivela's logs": "Rivela のログを含める",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Rivela プラグインが記録したメッセージやイベントも保存します。これらは私的な会話で、大きくなることがあります。保存された添付ファイルは決して含まれません",

    // panel
    "Backup": "バックアップ",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "どのプラグインがオンか、すべてのオプション、QuickCSS、テーマファイル、プラグインのデータ（GIF フォルダなど）を、選んだフォルダと、必要なら git リポジトリに保存します。再インストール後は、そのフォルダをもう一度選ぶかリポジトリをダウンロードして、復元します。",
    "Folder": "フォルダ",
    "No folder chosen yet. Nothing is backed up until you choose one.": "フォルダがまだ選ばれていません。選ぶまでは何もバックアップされません。",
    "Choose folder": "フォルダを選ぶ",
    "Open folder": "フォルダを開く",
    "Stop using this folder": "このフォルダの使用をやめる",
    "Git repository (optional)": "git リポジトリ（任意）",
    "Save address": "アドレスを保存",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "プライベートリポジトリを使ってください：公開リポジトリでは設定が誰にでも見えてしまいます。サインインは git 自身が、この PC にすでに設定されているもので行います：THE CORD がパスワードを尋ねることはありません。",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "この PC に git が見つかりません。リポジトリを使うには git-scm.com からインストールしてください。フォルダは git なしでも使えます。",
    "This folder is a git repository.": "このフォルダは git リポジトリです。",
    "Last backup": "前回のバックアップ",
    "No backup yet.": "バックアップはまだありません。",
    "The last backup failed.": "前回のバックアップは失敗しました。",
    "Automatic": "自動",
    "Nothing had changed since the backup before it.": "その前のバックアップから何も変わっていませんでした。",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "この PC に git が見つからないため、何も記録・送信されませんでした。それでもフォルダ内のファイルは完全なバックアップです。",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "git が時間内に応答しませんでした：サインインを待っているのかもしれません。フォルダでターミナルを開き、\"git push\" を一度実行してください。それでもフォルダ内のファイルは完全なバックアップです。",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "リポジトリへの送信に失敗しました。それでもフォルダ内のファイルは完全なバックアップです。git のメッセージ：",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "git はリポジトリから最新版を取得できませんでした。何も変更されていません。git のメッセージ：",
    "Git could not download the repository. This is what git said:": "git はリポジトリをダウンロードできませんでした。git のメッセージ：",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "git はバックアップを記録できませんでした。それでもフォルダ内のファイルは完全なバックアップです。git のメッセージ：",
    "Sent to the repository.": "リポジトリに送信しました。",
    "The repository already had everything.": "リポジトリはすでに最新でした。",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "この PC のリポジトリに記録しましたが、送信していません：送信がオフです。",
    "Recorded in the repository on this PC. It has no address to send to yet.": "この PC のリポジトリに記録しました。送信先のアドレスがまだありません。",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "別のバックアップまたは復元がまだ実行中です。少ししてからもう一度お試しください。",
    "Choose the backup folder first.": "まずバックアップフォルダを選んでください。",
    "The backup could not be written.": "バックアップを書き込めませんでした。",
    "OK": "OK",

    // restore
    "Written on": "作成日時",
    "THE CORD version": "THE CORD のバージョン",
    "Plugins with settings": "設定のあるプラグイン",
    "Plugins switched on": "オンのプラグイン",
    "Data entries": "データ項目",
    "Theme files": "テーマファイル",
    "Messages of Rivela's log": "Rivela のログのメッセージ",
    "What will be replaced": "置き換えられるもの",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "THE CORD とそのプラグインのすべての設定、および QuickCSS。",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "バックアップに含まれるデータ項目。この PC にあってバックアップにない項目はそのまま残ります。",
    "Theme files with the same name.": "同じ名前のテーマファイル。",
    "Rivela's messages are added to its log: none is deleted.": "Rivela のメッセージはログに追加されます：削除されるものはありません。",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "このバックアップには他サービスのキーとパスワードが含まれています：この PC のものを置き換えます。",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "他サービスのキーとパスワードはこのバックアップに含まれていません：この PC のものが保持されます。",
    "A copy of what is replaced is saved first, so you can undo the restore.": "置き換えられるもののコピーを先に保存するので、復元を元に戻せます。",
    "Restore": "復元",
    "There is no saved copy to go back to.": "戻れる保存済みのコピーがありません。",
    "There is no backup in this folder.": "このフォルダにバックアップはありません。",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "バックアップのファイル一覧 (manifest.json) を読み取れません。何も変更されていません。",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "このバックアップは新しいバージョンの THE CORD で作成されました。先に THE CORD を更新してから復元してください。何も変更されていません。",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "バックアップの一部のファイルが見つからないか、作成後に変更されているため、復元しませんでした。何も変更されていません。",
    "Restored, but some entries could not be put back": "復元しましたが、一部の項目は戻せませんでした",
    "Restore complete": "復元が完了しました",
    "Keys and passwords kept from this PC": "この PC から保持したキーとパスワード",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "今すぐ Discord を再起動してください：それまでは、動作中のプラグインが古いデータを復元内容の上に書き込む可能性があります。",
    "Restart now": "今すぐ再起動",
    "Later": "あとで",
    "Go back to the copy saved before the last restore?": "前回の復元の前に保存したコピーに戻しますか？",
    "Restore this backup?": "このバックアップを復元しますか？",
    "Cancel": "キャンセル",
    "Restoring...": "復元中...",
    "Restore failed": "復元に失敗しました",
    "The restore stopped before it was complete.": "復元は完了する前に止まりました。",

    // restore from a git address
    "Git could not download the repository.": "git はリポジトリをダウンロードできませんでした。",
    "That folder already has files in it. Choose an empty folder.": "そのフォルダにはすでにファイルがあります。空のフォルダを選んでください。",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "そのフォルダは THE CORD 自身のデータフォルダの中にあり、再インストールで消える可能性があります。別のフォルダを選んでください。",
    "The repository could not be downloaded.": "リポジトリをダウンロードできませんでした。",
    "Restore from a git address": "git アドレスから復元",
    "Choose folder and download": "フォルダを選んでダウンロード",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "バックアップが入っているリポジトリのアドレスを入力してください。次に空のフォルダを選びます：リポジトリはそこにダウンロードされ、そのフォルダがバックアップフォルダになります。",
    "Downloading the repository...": "リポジトリをダウンロード中...",

    // panel: progress and results
    "Loading...": "読み込み中...",
    "Something went wrong.": "問題が発生しました。",
    "Waiting for you to choose a folder...": "フォルダの選択を待っています...",
    "The folder could not be used.": "そのフォルダは使用できませんでした。",
    "Saving the address...": "アドレスを保存中...",
    "Address saved.": "アドレスを保存しました。",
    "Address removed.": "アドレスを削除しました。",
    "Backing up...": "バックアップ中...",
    "The backup is in the folder, but git had a problem: see the panel.": "バックアップはフォルダにありますが、git で問題が発生しました：パネルを確認してください。",
    "Nothing had changed since the last backup.": "前回のバックアップから何も変わっていませんでした。",
    "Backup done.": "バックアップが完了しました。",
    "Checking the backup...": "バックアップを確認中...",
    "Asking git for the latest version...": "git に最新版を問い合わせ中...",
    "Git could not get the latest version from the repository.": "git はリポジトリから最新版を取得できませんでした。",
    "Saving...": "保存中...",
    "Back up now": "今すぐバックアップ",
    "Restore from the folder": "フォルダから復元",
    "Pull and restore": "最新版を取得して復元",
    "Undo the last restore": "前回の復元を元に戻す",
    "The backup writes files and runs git, so it only works in the desktop app.": "バックアップはファイルの書き込みと git の実行を行うため、デスクトップアプリでのみ動作します。",

    // repository address problems
    "Type the address of the repository first.": "まずリポジトリのアドレスを入力してください。",
    "The address is too long.": "アドレスが長すぎます。",
    "The address cannot start with a dash.": "アドレスはハイフンで始めることはできません。",
    "The address cannot contain spaces.": "アドレスに空白を含めることはできません。",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "https:// で始まるアドレス、または git@host:path の形式のアドレスのみ受け付けます。",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "アドレスにユーザー名、パスワード、またはトークンが含まれています：削除してください。git はこの PC にすでに設定されているもので自らサインインします。",
    "The server name in the address is not valid.": "アドレスのサーバー名が正しくありません。",
    "The part of the address after the server name is not valid.": "アドレスのサーバー名より後ろの部分が正しくありません。",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "自動バックアップに失敗しました。理由は Sistema プラグインの設定で確認できます。",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "$1 ファイル、$2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "$1 件のデータ項目が除外されました（大きすぎる、非公開、または保存不可）。一覧は manifest.json にあります。"],
];

export default { strings, rules } satisfies PluginStrings;
