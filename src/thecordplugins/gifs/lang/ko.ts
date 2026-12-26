/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Korean strings of the Gifs plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs": "보낸 뒤에도 열려 있고 즐겨찾기에서 열리는 GIF 선택기, 즐겨찾기 외의 폴더, 선택한 채널에서 GIF 수집, 바로 보이는 GIF, 채팅이나 선택기의 어떤 미디어에도 자막을 넣는 GIF 메이커, WhatsApp 스티커를 GIF로 가져오기",

    // option titles (generated from the option keys) and descriptions
    "Keep Picker Open": "선택기 열어 두기",
    "Keep the GIF picker open after sending a GIF": "GIF를 보낸 뒤에도 GIF 선택기를 열어 둬요",
    "Close With Ctrl": "Ctrl로 닫기",
    "Ctrl+click a GIF to send it and close the picker like Discord normally does": "GIF를 Ctrl+클릭하면 보내고 Discord 기본 동작처럼 선택기를 닫아요",
    "Focus Chat After Send": "보낸 뒤 채팅창에 포커스",
    "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)": "GIF를 보낸 뒤 포커스를 채팅창으로 되돌려요 (끄면 GIF 검색창에 포커스가 남아요)",
    "Fast Gifs": "빠른 GIF",
    "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)": "GIF를 먼저 낮은 화질로 바로 보여주고 큰 버전이 도착하면 선명하게 바꿈 (선택기와 채팅)",
    "Fast Gifs Direct Tenor": "채팅에서도 빠른 GIF",
    "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)": "채팅에서 Discord는 큰 버전만 있는 프록시로 Tenor GIF를 불러옴: 대신 Tenor에서 직접 불러오기 (선택기에서처럼 Tenor가 내 IP를 봄)",
    "Collections": "컬렉션",
    "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder": "즐겨찾기 외에 GIF 선택기에 두는 폴더예요. 채팅이나 선택기에서 GIF를 우클릭해 폴더에 추가하세요",
    "Only Show Collections": "컬렉션만 표시",
    "Show only your folders in the picker, hide Tenor's trending categories": "선택기에 내 폴더만 표시하고 Tenor의 인기 카테고리는 숨겨요",
    "Prevent Duplicates": "중복 방지",
    "Refuse to add the same GIF twice to a folder": "같은 GIF를 한 폴더에 두 번 추가하지 않아요",
    "Confirm Deletions": "삭제 확인",
    "Ask before deleting a folder or removing a GIF from it": "폴더를 삭제하거나 폴더에서 GIF를 제거하기 전에 물어봐요",
    "Collections Sort": "컬렉션 정렬",
    "How folders are sorted in the picker": "선택기에서 폴더를 정렬하는 방식",
    "Collections Tools": "컬렉션 도구",
    "Import, export or wipe your folders": "폴더를 가져오거나 내보내거나 모두 지워요",
    "Farm Channels": "수집 채널",
    "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel": "GIF 수집: 수집할 채널의 ID를 쉼표로 구분해 적어요. 거기에 올라오는 모든 GIF가 채널 이름의 폴더에 저장돼요",
    "Farm History": "과거 기록 수집",
    "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)": "수집 채널의 과거 메시지도 수집해요 (전체 기록을 훑고, 다시 시작한 뒤에는 멈춘 곳부터 이어가요)",
    "Farm Panel": "수집 패널",
    "Farming status": "수집 상태",

    // sort component
    "Sort by": "정렬 기준",
    "Name": "이름",
    "Creation date": "생성일",
    "Last update": "마지막 수정",
    "Order": "순서",
    "Ascending": "오름차순",
    "Descending": "내림차순",

    // tools
    "Import folders": "폴더 가져오기",
    "Export folders": "폴더 내보내기",
    "Delete all folders": "모든 폴더 삭제",
    "Importing replaces all your current folders.": "가져오면 현재 폴더가 모두 바뀌어요.",
    "Import": "가져오기",
    "Cancel": "취소",
    "This deletes every folder and every GIF in them.": "모든 폴더와 그 안의 모든 GIF를 삭제해요.",
    "Delete everything": "모두 삭제",
    "Folders imported.": "폴더를 가져왔어요.",

    // context menus
    "Add to folder": "폴더에 추가",
    "New folder": "새 폴더",
    "Folder info": "폴더 정보",
    "Rename": "이름 바꾸기",
    "Delete folder": "폴더 삭제",
    "Remove": "제거",
    "Info": "정보",
    "Copy URL": "URL 복사",
    "URL copied": "URL을 복사했어요",
    "Move to folder": "폴더로 이동",
    "Delete this folder and everything in it?": "이 폴더와 그 안의 모든 항목을 삭제할까요?",
    "Remove this GIF from the folder?": "이 GIF를 폴더에서 제거할까요?",
    "Delete": "삭제",
    "That folder already exists": "같은 이름의 폴더가 이미 있어요",
    "Your GIF folders could not be read, so nothing was saved. Restart Discord.": "GIF 폴더를 읽을 수 없어 아무것도 저장하지 않았어요. Discord를 다시 시작하세요.",
    "This GIF is already in the folder": "이 GIF는 이미 폴더에 있어요",

    // modals
    "Folder": "폴더",
    "GIFs": "GIF",
    "Created": "생성됨",
    "Last updated": "마지막 수정",
    "GIF": "GIF",
    "Added": "추가됨",
    "Width": "너비",
    "Height": "높이",
    "Close": "닫기",
    "Pick the destination folder": "대상 폴더를 선택하세요",
    "Folder name": "폴더 이름",
    "Create": "만들기",
    "Rename folder": "폴더 이름 바꾸기",
    "New name": "새 이름",
    "Name can't be longer than 24 characters": "이름은 24자를 넘을 수 없어요",
    "Unknown": "알 수 없음",

    // farming panel
    "No channel to farm. Paste one or more channel IDs in the field above.": "수집할 채널이 없어요. 위 칸에 채널 ID를 하나 이상 붙여넣으세요.",
    "Scan past": "과거 훑기",
    "Resume": "이어서",
    "Rescan past": "과거 다시 훑기",
    "Stop": "중지",
    "Forget progress": "진행 상황 지우기",

    // picker on Favorites and GIF maker
    "Open On Favorites": "즐겨찾기에서 열기",
    "Open the GIF picker on your Favorites instead of the trending categories": "GIF 선택기를 인기 카테고리 대신 즐겨찾기에서 엽니다",
    "Gif Maker": "GIF 메이커",
    "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it": "Make GIF: 채팅의 이미지, 동영상, GIF나 선택기의 결과를 오른쪽 클릭해 자막이나 말풍선이 있는 GIF로 만든 뒤 보내거나 저장합니다",
    "Gif Maker Max Width": "제안 최대 너비",
    "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)": "GIF 메이커가 새 GIF에 제안하는 최대 너비 (더 큰 원본은 줄어들며, 1024까지는 직접 입력할 수 있습니다)",
    "Gif Maker Max Height": "제안 최대 높이",
    "Largest height the GIF maker proposes for a new GIF": "GIF 메이커가 새 GIF에 제안하는 최대 높이",
    "Make GIF": "GIF 만들기",
    "Edit GIF": "GIF 편집",
    "Send": "보내기",
    "Export": "내보내기",
    "Generating GIF...": "GIF 생성 중...",
    "Captions": "자막",
    "None": "없음",
    "Caption": "자막",
    "Bubble": "말풍선",
    "Text": "텍스트",
    "Enter caption...": "자막을 입력하세요...",
    "Font": "글꼴",
    "Font size": "글꼴 크기",
    "Pick a font": "글꼴 선택",
    "Click on the preview to position the bubble tip": "미리보기를 클릭해 말풍선 꼬리의 위치를 정하세요",
    "Tip base": "꼬리 밑부분",
    "Dimensions": "크기",
    "Video load timed out": "동영상 로드 시간 초과",
    "Video capture timed out": "동영상 캡처 시간 초과",
    "Unsupported animated image format": "지원하지 않는 애니메이션 이미지 형식",

    // sticker import
    "Sticker Import": "스티커 가져오기",
    "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop": "WhatsApp 스티커(또는 아무 이미지)를 GIF로 폴더에 넣기: WhatsApp Desktop에서 끌어오세요",
    "Import stickers": "스티커 가져오기",
    "Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker.": "WhatsApp Desktop에서 스티커를 여기로 끌어오거나 이미지 파일을 고르세요. GIF 선택기 폴더의 GIF가 됩니다.",
    "Drop stickers here": "여기에 스티커를 놓으세요",
    "Choose files": "파일 선택",
    "Clear": "비우기",
    "Size": "크기",
    "Small (160 px)": "작게(160 px)",
    "Medium (256 px)": "보통(256 px)",
    "Large (512 px, as on WhatsApp)": "크게(512 px, WhatsApp과 동일)",
    "Import stickers here": "여기에 스티커 가져오기",
};

/** Dynamic texts of the farming status line. */
const rules: Rule[] = [
    [/^(\d+) GIFs saved · scanning the past: (\d+) messages read(.*)$/, "GIF $1개 저장됨 · 과거 훑는 중: 메시지 $2개 읽음$3"],
    [/^(\d+) GIFs saved · past fully scanned \((\d+) messages\)(.*)$/, "GIF $1개 저장됨 · 과거 전부 훑음 (메시지 $2개)$3"],
    [/^(\d+) GIFs saved · scan paused at (\d+) messages(.*)$/, "GIF $1개 저장됨 · 메시지 $2개에서 훑기 멈춤$3"],
    [/^(\d+) GIFs saved · past not scanned yet(.*)$/, "GIF $1개 저장됨 · 과거 아직 안 훑음$2"],
    [/ · error: /, " · 오류: "],
    // GIF maker errors
    [/^Failed to load image: (.+)$/, "이미지를 불러오지 못했습니다: $1"],
    [/^fetch failed: (\d+)$/, "다운로드 실패: $1"],
    [/^Video load failed: (.+)$/, "동영상을 불러오지 못했습니다: $1"],
    [/^Invalid video: (.+)$/, "잘못된 동영상: $1"],
    [/^Video failed while playing \((.+)\)$/, "재생 중 동영상 오류 ($1)"],
    [/^(\d+) files ready$/, "파일 $1개 준비됨"],
    [/^Converting (\d+) of (\d+)$/, "변환 중 $1 / $2"],
    [/^Sending (\d+) of (\d+)$/, "보내는 중 $1 / $2"],
    [/^They are sent once in (.+), and everyone there sees them\. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own\.$/, "$1에 한 번 보내지며 그곳의 모두가 볼 수 있습니다. 폴더의 GIF에는 링크가 필요하고, 이렇게 링크를 얻습니다. 나만 볼 수 있는 채널(예: 내 서버)을 쓰세요."],
    [/^Added (\d+), already imported (\d+), failed (\d+)$/, "추가 $1, 이미 가져옴 $2, 실패 $3"],
];

export default { strings, rules } satisfies PluginStrings;
