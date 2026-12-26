/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Korean strings of the backup part of the Sistema plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Backup of settings and data to a folder or a git repository, and Discord updates only after you confirm": "설정과 데이터를 폴더나 git 저장소에 백업하고, Discord 업데이트는 확인한 뒤에만 진행합니다",

    // option titles and descriptions
    "Automatic backup": "자동 백업",
    "Back up by itself: a few minutes after you change a setting (at most once an hour), and when Discord starts if the last backup is old. Nothing happens until you choose a folder": "스스로 백업합니다: 설정을 바꾼 지 몇 분 뒤(최대 한 시간에 한 번), 그리고 Discord를 시작할 때 마지막 백업이 오래된 경우. 폴더를 선택하기 전에는 아무 일도 일어나지 않습니다",
    "Days before a backup is old": "백업이 오래된 것으로 보는 일수",
    "When Discord starts, back up if the last backup is older than this many days": "Discord를 시작할 때 마지막 백업이 이 일수보다 오래되었으면 백업합니다",
    "Send to the repository": "저장소로 보내기",
    "After each backup, also send it to the git repository (push). Off: the backup is only recorded in the folder": "백업할 때마다 git 저장소로도 보냅니다(push). 끔: 백업이 폴더에만 기록됩니다",
    "Include keys and passwords": "키와 비밀번호 포함",
    "Also save the keys and passwords of other services kept in the plugins' options (for example the DeepL key). Warning: a remote repository will then hold them, and whoever can read it can use them. Off: they stay out, and a restore keeps the ones already on the PC": "플러그인 옵션에 저장된 다른 서비스의 키와 비밀번호(예: DeepL 키)도 저장합니다. 경고: 그러면 원격 저장소에 그것들이 들어가고, 저장소를 읽을 수 있는 사람은 누구나 사용할 수 있습니다. 끔: 백업에서 빠지며, 복원할 때 PC에 이미 있는 것이 유지됩니다",
    "Include large data": "큰 데이터 포함",
    "Also save the data entries bigger than the limit below (for example many saved images)": "아래 한도보다 큰 데이터도 저장합니다(예: 저장한 많은 이미지)",
    "Size limit of a data entry (MB)": "데이터 항목 하나의 크기 한도 (MB)",
    "Data entries bigger than this are left out unless the option above is on. GitHub refuses files over 100 MB": "이보다 큰 데이터는 위 옵션이 켜져 있지 않으면 빠집니다. GitHub는 100 MB가 넘는 파일을 거부합니다",
    "Include Rivela's logs": "Rivela의 기록 포함",
    "Also save the messages and events logged by the Rivela plugin. They are private conversations and can be large. The attachment files it saved are never included": "Rivela 플러그인이 기록한 메시지와 이벤트도 저장합니다. 사적인 대화이며 용량이 클 수 있습니다. 저장된 첨부 파일은 절대 포함되지 않습니다",

    // panel
    "Backup": "백업",
    "Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.": "어떤 플러그인이 켜져 있는지, 모든 옵션, QuickCSS, 테마 파일, 플러그인 데이터(GIF 폴더 등)를 선택한 폴더와, 원하면 git 저장소에 저장합니다. 다시 설치한 뒤에는 그 폴더를 다시 선택하거나 저장소를 내려받아 복원하면 됩니다.",
    "Folder": "폴더",
    "No folder chosen yet. Nothing is backed up until you choose one.": "아직 폴더를 선택하지 않았습니다. 선택하기 전에는 아무것도 백업되지 않습니다.",
    "Choose folder": "폴더 선택",
    "Open folder": "폴더 열기",
    "Stop using this folder": "이 폴더 사용 중지",
    "Git repository (optional)": "git 저장소(선택 사항)",
    "Save address": "주소 저장",
    "Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.": "비공개 저장소를 사용하세요: 공개 저장소는 누구에게나 설정을 보여 줍니다. 로그인은 이 PC에 이미 설정된 것으로 git이 직접 처리합니다: THE CORD는 비밀번호를 절대 묻지 않습니다.",
    "Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.": "이 PC에서 git을 찾지 못했습니다. 저장소를 사용하려면 git-scm.com에서 설치하세요. 폴더는 git 없이도 동작합니다.",
    "This folder is a git repository.": "이 폴더는 git 저장소입니다.",
    "Last backup": "마지막 백업",
    "No backup yet.": "아직 백업이 없습니다.",
    "The last backup failed.": "마지막 백업이 실패했습니다.",
    "Automatic": "자동",
    "Nothing had changed since the backup before it.": "이전 백업 이후로 바뀐 것이 없었습니다.",

    // what git did
    "Git was not found on this PC, so nothing was recorded or sent. The files in the folder are a complete backup all the same.": "이 PC에서 git을 찾지 못해 아무것도 기록되거나 전송되지 않았습니다. 그래도 폴더의 파일은 완전한 백업입니다.",
    "Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run \"git push\" once. The files in the folder are a complete backup all the same.": "git이 제때 응답하지 않았습니다: 로그인을 기다리는 중일 수 있습니다. 폴더에서 터미널을 열고 \"git push\"를 한 번 실행하세요. 그래도 폴더의 파일은 완전한 백업입니다.",
    "Sending to the repository failed. The files in the folder are a complete backup all the same. This is what git said:": "저장소로 보내지 못했습니다. 그래도 폴더의 파일은 완전한 백업입니다. git의 메시지:",
    "Git could not get the latest version from the repository. Nothing was changed. This is what git said:": "git이 저장소에서 최신 버전을 가져오지 못했습니다. 아무것도 바뀌지 않았습니다. git의 메시지:",
    "Git could not download the repository. This is what git said:": "git이 저장소를 내려받지 못했습니다. git의 메시지:",
    "Git could not record the backup. The files in the folder are a complete backup all the same. This is what git said:": "git이 백업을 기록하지 못했습니다. 그래도 폴더의 파일은 완전한 백업입니다. git의 메시지:",
    "Sent to the repository.": "저장소로 보냈습니다.",
    "The repository already had everything.": "저장소에 이미 모두 있었습니다.",
    "Recorded in the repository on this PC, not sent: sending is switched off.": "이 PC의 저장소에 기록했으며 보내지 않았습니다: 보내기가 꺼져 있습니다.",
    "Recorded in the repository on this PC. It has no address to send to yet.": "이 PC의 저장소에 기록했습니다. 아직 보낼 주소가 없습니다.",

    // messages
    "Another backup or restore is still running. Try again in a moment.": "다른 백업 또는 복원이 아직 진행 중입니다. 잠시 후 다시 시도하세요.",
    "Choose the backup folder first.": "먼저 백업 폴더를 선택하세요.",
    "The backup could not be written.": "백업을 기록하지 못했습니다.",
    "OK": "확인",

    // restore
    "Written on": "작성 시각",
    "THE CORD version": "THE CORD 버전",
    "Plugins with settings": "설정이 있는 플러그인",
    "Plugins switched on": "켜진 플러그인",
    "Data entries": "데이터 항목",
    "Theme files": "테마 파일",
    "Messages of Rivela's log": "Rivela 기록의 메시지",
    "What will be replaced": "바뀌는 것",
    "All the settings of THE CORD and of its plugins, and your QuickCSS.": "THE CORD와 그 플러그인의 모든 설정, 그리고 QuickCSS.",
    "The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.": "백업에 들어 있는 데이터 항목. 이 PC에는 있지만 백업에는 없는 항목은 그대로 유지됩니다.",
    "Theme files with the same name.": "같은 이름의 테마 파일.",
    "Rivela's messages are added to its log: none is deleted.": "Rivela의 메시지는 기록에 추가됩니다: 삭제되는 것은 없습니다.",
    "This backup holds keys and passwords of other services: they replace the ones on this PC.": "이 백업에는 다른 서비스의 키와 비밀번호가 들어 있습니다: 이 PC의 것을 대체합니다.",
    "Keys and passwords of other services are not in this backup: the ones on this PC are kept.": "다른 서비스의 키와 비밀번호는 이 백업에 없습니다: 이 PC의 것이 유지됩니다.",
    "A copy of what is replaced is saved first, so you can undo the restore.": "바뀌는 내용의 사본을 먼저 저장하므로 복원을 되돌릴 수 있습니다.",
    "Restore": "복원",
    "There is no saved copy to go back to.": "되돌아갈 저장된 사본이 없습니다.",
    "There is no backup in this folder.": "이 폴더에는 백업이 없습니다.",
    "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.": "백업의 파일 목록(manifest.json)을 읽을 수 없습니다. 아무것도 바뀌지 않았습니다.",
    "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.": "이 백업은 더 새로운 버전의 THE CORD로 작성되었습니다. 먼저 THE CORD를 업데이트한 다음 복원하세요. 아무것도 바뀌지 않았습니다.",
    "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.": "백업의 일부 파일이 없거나 작성 후에 변경되어 복원하지 않았습니다. 아무것도 바뀌지 않았습니다.",
    "Restored, but some entries could not be put back": "복원했지만 일부 항목은 되돌리지 못했습니다",
    "Restore complete": "복원 완료",
    "Keys and passwords kept from this PC": "이 PC에서 유지한 키와 비밀번호",
    "Restart Discord now: until then the running plugins can write their old data over what was restored.": "지금 Discord를 다시 시작하세요: 그때까지는 실행 중인 플러그인이 복원된 내용 위에 예전 데이터를 덮어쓸 수 있습니다.",
    "Restart now": "지금 다시 시작",
    "Later": "나중에",
    "Go back to the copy saved before the last restore?": "마지막 복원 전에 저장한 사본으로 되돌릴까요?",
    "Restore this backup?": "이 백업을 복원할까요?",
    "Cancel": "취소",
    "Restoring...": "복원 중...",
    "Restore failed": "복원 실패",
    "The restore stopped before it was complete.": "복원이 끝나기 전에 멈췄습니다.",

    // restore from a git address
    "Git could not download the repository.": "git이 저장소를 내려받지 못했습니다.",
    "That folder already has files in it. Choose an empty folder.": "그 폴더에는 이미 파일이 있습니다. 빈 폴더를 선택하세요.",
    "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.": "그 폴더는 THE CORD의 데이터 폴더 안에 있어 다시 설치하면 지워질 수 있습니다. 다른 폴더를 선택하세요.",
    "The repository could not be downloaded.": "저장소를 내려받지 못했습니다.",
    "Restore from a git address": "git 주소에서 복원",
    "Choose folder and download": "폴더 선택 후 내려받기",
    "Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.": "백업이 들어 있는 저장소의 주소를 입력하세요. 다음으로 빈 폴더를 선택합니다: 저장소가 그곳에 내려받아지고 그 폴더가 백업 폴더가 됩니다.",
    "Downloading the repository...": "저장소를 내려받는 중...",

    // panel: progress and results
    "Loading...": "불러오는 중...",
    "Something went wrong.": "문제가 발생했습니다.",
    "Waiting for you to choose a folder...": "폴더 선택을 기다리는 중...",
    "The folder could not be used.": "폴더를 사용할 수 없습니다.",
    "Saving the address...": "주소 저장 중...",
    "Address saved.": "주소를 저장했습니다.",
    "Address removed.": "주소를 제거했습니다.",
    "Backing up...": "백업 중...",
    "The backup is in the folder, but git had a problem: see the panel.": "백업은 폴더에 있지만 git에 문제가 있었습니다: 패널을 확인하세요.",
    "Nothing had changed since the last backup.": "마지막 백업 이후로 바뀐 것이 없었습니다.",
    "Backup done.": "백업 완료.",
    "Checking the backup...": "백업 확인 중...",
    "Asking git for the latest version...": "git에 최신 버전을 요청하는 중...",
    "Git could not get the latest version from the repository.": "git이 저장소에서 최신 버전을 가져오지 못했습니다.",
    "Saving...": "저장 중...",
    "Back up now": "지금 백업",
    "Restore from the folder": "폴더에서 복원",
    "Pull and restore": "최신 버전을 받아 복원",
    "Undo the last restore": "마지막 복원 되돌리기",
    "The backup writes files and runs git, so it only works in the desktop app.": "백업은 파일을 쓰고 git을 실행하므로 데스크톱 앱에서만 동작합니다.",

    // repository address problems
    "Type the address of the repository first.": "먼저 저장소 주소를 입력하세요.",
    "The address is too long.": "주소가 너무 깁니다.",
    "The address cannot start with a dash.": "주소는 하이픈으로 시작할 수 없습니다.",
    "The address cannot contain spaces.": "주소에는 공백이 들어갈 수 없습니다.",
    "Only addresses that start with https:// or look like git@host:path are accepted.": "https://로 시작하거나 git@host:path 형태인 주소만 받습니다.",
    "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.": "주소에 사용자 이름, 비밀번호 또는 토큰이 들어 있습니다: 지워 주세요. git은 이 PC에 이미 설정된 것으로 직접 로그인합니다.",
    "The server name in the address is not valid.": "주소의 서버 이름이 올바르지 않습니다.",
    "The part of the address after the server name is not valid.": "주소에서 서버 이름 뒤의 부분이 올바르지 않습니다.",

    // automatic backup
    "The automatic backup failed. Open the settings of the Sistema plugin to see why.": "자동 백업이 실패했습니다. 이유는 Sistema 플러그인 설정에서 확인하세요.",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) files, (.+)$/, "파일 $1개, $2"],
    [/^(\d+) data entries were left out \(too large, private or impossible to save\)\. The list is in manifest\.json\.$/, "데이터 항목 $1개가 빠졌습니다(너무 크거나, 비공개이거나, 저장할 수 없음). 목록은 manifest.json에 있습니다."],
];

export default { strings, rules } satisfies PluginStrings;
