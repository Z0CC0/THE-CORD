/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Japanese strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "送信後も開いたままでお気に入りから開く GIF ピッカー、お気に入り以外のフォルダー、選んだチャンネルからの GIF 収集、すぐに表示される GIF、チャットやピッカーのあらゆるメディアにキャプションを付ける GIF メーカー、WhatsApp のステッカーを GIF として取り込み",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "ピッカーを開いたままにする",
    "Keep the GIF picker open after sending a GIF": "GIF を送信した後も GIF ピッカーを開いたままにします",
    "Close With Ctrl": "Ctrl で閉じる",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "GIF を Ctrl+クリックすると、Discord の通常動作どおり送信してピッカーを閉じます",
    "Focus Chat After Send": "送信後にチャットへフォーカス",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "GIF の送信後にフォーカスをチャット欄へ戻します（オフ = GIF 検索欄にフォーカスが残ります）",
    "Fast Gifs": "GIF を高速表示",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "GIF をまず低画質ですぐ表示し、大きい版が届くたびに鮮明にする（ピッカーとチャット）",
    "Fast Gifs Direct Tenor": "チャットでも GIF を高速表示",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "チャットでは Discord はプロキシ経由で Tenor の GIF を読み込み、大きい版しかありません：代わりに Tenor から直接読み込む（ピッカーと同様、Tenor にあなたの IP が見えます）",
    "Collections": "フォルダ",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "GIF ピッカー内のお気に入り以外のフォルダ。チャットやピッカーの GIF を右クリックするとフォルダに追加できます",
    "Only Show Collections": "フォルダのみ表示",
    "Show only your folders in the picker, hide Tenor's trending categories": "ピッカーに自分のフォルダだけを表示し、Tenor のトレンドカテゴリを隠します",
    "Prevent Duplicates": "重複を防ぐ",
    "Refuse to add the same GIF twice to a folder": "同じ GIF を同じフォルダに二度追加しないようにします",
    "Confirm Deletions": "削除を確認",
    "Ask before deleting a folder or removing a GIF from it": "フォルダを削除したり GIF をフォルダから外したりする前に確認します",
    "Collections Sort": "フォルダの並び順",
    "How folders are sorted in the picker": "ピッカー内でのフォルダの並べ方",
    "Collections Tools": "フォルダのツール",
    "Import, export or wipe your folders": "フォルダのインポート、エクスポート、全削除",
    "Farm Channels": "収集チャンネル",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "GIF 収集：収集するチャンネルの ID をカンマ区切りで指定します。そこに投稿されたすべての GIF が、チャンネル名のフォルダに保存されます",
    "Farm History": "過去も収集",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "収集チャンネルの過去の投稿も収集します（履歴全体をスキャンし、再起動後は中断した場所から再開します）",
    "Farm Panel": "収集状況",
    "Farming status": "収集状況",

    // sort component
    "Sort by": "並べ替え",
    "Name": "名前",
    "Creation date": "作成日",
    "Last update": "最終更新",
    "Order": "順序",
    "Ascending": "昇順",
    "Descending": "降順",

    // tools
    "Import folders": "フォルダをインポート",
    "Export folders": "フォルダをエクスポート",
    "Delete all folders": "すべてのフォルダを削除",
    "Importing replaces all your current folders.": "インポートすると現在のフォルダはすべて置き換えられます。",
    "Import": "インポート",
    "Cancel": "キャンセル",
    "This deletes every folder and every GIF in them.": "すべてのフォルダと、その中の GIF がすべて削除されます。",
    "Delete everything": "すべて削除",
    "Folders imported.": "フォルダをインポートしました。",

    // context menus
    "Add to folder": "フォルダに追加",
    "New folder": "新しいフォルダ",
    "Folder info": "フォルダ情報",
    "Rename": "名前を変更",
    "Delete folder": "フォルダを削除",
    "Remove": "外す",
    "Info": "情報",
    "Copy URL": "URL をコピー",
    "URL copied": "URL をコピーしました",
    "Move to folder": "フォルダへ移動",
    "Delete this folder and everything in it?": "このフォルダと中身をすべて削除しますか？",
    "Remove this GIF from the folder?": "この GIF をフォルダから外しますか？",
    "Delete": "削除",
    "That folder already exists": "その名前のフォルダはすでにあります",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "GIFフォルダを読み込めなかったため、何も保存されませんでした。Discordを再起動してください。",
    "This GIF is already in the folder": "この GIF はすでにフォルダにあります",

    // modals
    "Folder": "フォルダ",
    "GIFs": "GIF",
    "Created": "作成日",
    "Last updated": "最終更新",
    "GIF": "GIF",
    "Added": "追加日",
    "Width": "幅",
    "Height": "高さ",
    "Close": "閉じる",
    "Pick the destination folder": "移動先のフォルダを選択",
    "Folder name": "フォルダ名",
    "Create": "作成",
    "Rename folder": "フォルダ名を変更",
    "New name": "新しい名前",
    "Name can't be longer than 24 characters": "名前は 24 文字以内にしてください",
    "Unknown": "不明",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "収集するチャンネルがありません。上の欄にチャンネル ID を 1 つ以上貼り付けてください。",
    "Scan past": "過去をスキャン",
    "Resume": "再開",
    "Rescan past": "過去を再スキャン",
    "Stop": "停止",
    "Forget progress": "進捗を消去",

    // picker on Favorites and GIF maker
    "Open On Favorites": "お気に入りで開く",
    "Open the GIF picker on your Favorites instead of the trending categories": "GIF ピッカーをトレンドのカテゴリーではなくお気に入りで開きます",
    "Gif Maker": "GIF メーカー",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: チャットの画像・動画・GIF、またはピッカーの結果を右クリックして、キャプションや吹き出し付きの GIF にし、送信または保存します",
    "Gif Maker Max Width": "提案する最大幅",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "GIF メーカーが新しい GIF に提案する最大の幅（大きい元データは縮小されます。1024 までなら手入力できます）",
    "Gif Maker Max Height": "提案する最大高さ",
    "Largest height the GIF maker proposes for a new GIF": "GIF メーカーが新しい GIF に提案する最大の高さ",
    "Make GIF": "GIF を作成",
    "Edit GIF": "GIF を編集",
    "Send": "送信",
    "Export": "エクスポート",
    "Generating GIF...": "GIF を生成中...",
    "Captions": "キャプション",
    "None": "なし",
    "Caption": "キャプション",
    "Bubble": "吹き出し",
    "Text": "テキスト",
    "Enter caption...": "キャプションを入力...",
    "Font": "フォント",
    "Font size": "フォントサイズ",
    "Pick a font": "フォントを選択",
    "Click on the preview to position the bubble tip": "プレビューをクリックして吹き出しの先端を置きます",
    "Tip base": "先端の根元",
    "Dimensions": "サイズ",
    "Video load timed out": "動画の読み込みがタイムアウトしました",
    "Video capture timed out": "動画のキャプチャがタイムアウトしました",
    "Unsupported animated image format": "対応していないアニメーション画像の形式です",

    // sticker import
    "Sticker Import": "ステッカーの取り込み",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "WhatsApp のステッカー（または任意の画像）を GIF としてフォルダーへ：WhatsApp Desktop からドラッグ",
    "Import stickers": "ステッカーを取り込む",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "WhatsApp Desktop からステッカーをここにドラッグするか、画像ファイルを選びます。GIF ピッカーのフォルダー内の GIF になります。",
    "Drop stickers here": "ここにステッカーをドロップ",
    "Choose files": "ファイルを選ぶ",
    "Clear": "クリア",
    "Size": "サイズ",
    "Small (160 px)": "小（160 px）",
    "Medium (256 px)": "中（256 px）",
    "Large (512 px, as on WhatsApp)": "大（512 px、WhatsApp と同じ）",
    "Import stickers here": "ここにステッカーを取り込む",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "$1 件の GIF を保存 · 過去をスキャン中：$2 件のメッセージを読み込み$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "$1 件の GIF を保存 · 過去のスキャン完了（$2 件のメッセージ）$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "$1 件の GIF を保存 · スキャンは $2 件のメッセージで一時停止中$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "$1 件の GIF を保存 · 過去は未スキャン$2"],
    [/ · error: /, " · エラー："],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "画像を読み込めませんでした: $1"],
    [/^fetch failed: (\d+)$/, "ダウンロードに失敗しました: $1"],
    [/^Video load failed: (.+)$/, "動画を読み込めませんでした: $1"],
    [/^Invalid video: (.+)$/, "無効な動画: $1"],
    [/^Video failed while playing \((.+)\)$/, "再生中に動画でエラーが発生しました ($1)"],
    [/^(\d+) files ready$/, "$1 件のファイルを準備済み"],
    [/^Converting (\d+) of (\d+)$/, "変換中 $1 / $2"],
    [/^Sending (\d+) of (\d+)$/, "送信中 $1 / $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "$1 に一度送信され、そこにいる全員が見られます。フォルダー内の GIF にはリンクが必要で、この方法で得られます。自分だけが見られるチャンネル（自分のサーバーなど）を使ってください。"],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "追加 $1、取り込み済み $2、失敗 $3"],
];

export default { strings, rules } satisfies PluginStrings;
