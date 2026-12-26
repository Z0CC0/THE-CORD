/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Korean strings of the Libreria plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "One place for every image, video, GIF, file and link that passed through your chats: a gallery across all of them with filters by person, chat, date and text. Everything stays on this PC": "채팅을 거쳐 간 모든 이미지, 동영상, GIF, 파일, 링크를 한곳에: 모든 채팅을 아우르는 갤러리이며 사람, 채팅, 날짜, 텍스트로 걸러 볼 수 있습니다. 모든 것은 이 PC에 남습니다",

    // option titles (generated from the option keys) and descriptions
    "Direct Messages": "개인 메시지",
    "Collect from direct messages and group chats": "개인 메시지와 그룹 채팅에서 수집",
    "Servers": "서버",
    "Collect from servers. Live server traffic is huge: by default only the channels you open are read": "서버에서 수집. 서버의 실시간 트래픽은 매우 많으므로 기본값은 직접 연 채널만 읽습니다",
    "Only the channels I open": "내가 연 채널만",
    "Every channel, as messages arrive": "모든 채널, 메시지가 도착하는 대로",
    "Never": "안 함",
    "Age Restricted": "연령 제한 채널",
    "Collect from age-restricted (NSFW) channels too": "연령 제한(NSFW) 채널에서도 수집",
    "Max Items": "최대 항목 수",
    "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes": "보관할 항목의 최대 개수: 넘으면 가장 오래된 것부터 버립니다 (0 = 제한 없음). 50000개면 수십 메가바이트 정도입니다",
    "Max Age Days": "최대 보관 일수",
    "Drop items of messages older than this many days (0 = keep them whatever their age)": "이 일수보다 오래된 메시지의 항목을 버립니다 (0 = 기간과 관계없이 보관)",
    "Renew Links": "링크 갱신",
    "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)": "라이브러리 화면에 보이는 항목의 만료된 Discord 링크를 갱신합니다 (Discord 요청은 많아야 몇 초에 한 번, 라이브러리가 닫혀 있으면 없음)",
    "Toolbar Button": "막대 버튼",
    "Library button in the title bar, next to the inbox": "제목 표시줄의 받은 편지함 옆에 라이브러리 버튼 표시",
    "Storage": "저장 공간",
    "What the library holds": "라이브러리에 담긴 것",

    // settings panel
    "Counting…": "세는 중…",
    "Open library": "라이브러리 열기",
    "Count again": "다시 세기",
    "Collect everywhere again": "모든 곳에서 다시 수집",
    "Forget everything": "모두 잊기",

    // confirmations
    "Forget everything?": "모두 잊을까요?",
    "Every item of the library is removed from this PC. The messages on Discord are not touched.": "라이브러리의 모든 항목이 이 PC에서 제거됩니다. Discord의 메시지는 건드리지 않습니다.",
    "Cancel": "취소",
    "Forget this chat?": "이 채팅을 잊을까요?",
    "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.": "이 채팅에서 수집한 모든 항목이 이 PC에서 제거됩니다. Discord의 메시지는 건드리지 않습니다.",
    "Forget this chat": "이 채팅 잊기",

    // channel and user menus
    "Library of this chat": "이 채팅의 라이브러리",
    "Library of this person": "이 사람의 라이브러리",
    "Do not collect here": "여기서는 수집 안 함",
    "Chat forgotten": "채팅을 잊었습니다",

    // item menu
    "Open": "열기",
    "Jump to message": "메시지로 이동",
    "Copy link": "링크 복사",
    "Download": "다운로드",
    "Only this person": "이 사람만",
    "Only this chat": "이 채팅만",
    "Forget this item": "이 항목 잊기",
    "Download failed: opening the link in the browser instead": "다운로드 실패: 대신 브라우저에서 링크를 엽니다",

    // the window
    "Library": "라이브러리",
    "Media": "미디어",
    "Links": "링크",
    "Files": "파일",
    "Anyone": "모든 사람",
    "Everywhere": "모든 곳",
    "From": "시작일",
    "To": "종료일",
    "By size": "크기순",
    "By date": "날짜순",
    "Largest first": "큰 것부터",
    "Smallest first": "작은 것부터",
    "Newest first": "최신순",
    "Oldest first": "오래된순",
    "Loading…": "불러오는 중…",
    "Nothing matches these filters": "이 필터에 맞는 것이 없습니다",
    "Nothing here yet": "아직 아무것도 없습니다",
    "Items appear as messages arrive and as you open chats.": "메시지가 도착하고 채팅을 열면 항목이 나타납니다.",
    "Discord refused to renew expired links: paused for a few minutes": "Discord가 만료된 링크 갱신을 거부했습니다: 몇 분간 일시 중지",
    "New items: refresh": "새 항목: 새로 고침",
    "Type to narrow the list": "입력해서 목록 좁히기",
    "Nothing found": "찾은 것이 없습니다",
    "Server": "서버",
    "Direct messages": "개인 메시지",
    "Unknown": "알 수 없음",
    "Video": "동영상",
    "Deleted": "삭제됨",
    "Forwarded": "전달됨",
    "Preview": "미리 보기",
};

/** Texts with a number in them. */
const rules: Rule[] = [
    [/^(\d+) items, about (.+) on this PC$/, "$1개 항목, 이 PC에서 약 $2"],
    [/^Not collecting in (\d+) chats$/, "$1개 채팅에서는 수집하지 않음"],
    [/^([\d.,'\s]+) items$/, "$1개 항목"],
    [/^([\d.,'\s]+) found so far$/, "지금까지 $1개 찾음"],
    [/^([\d.,'\s]+) found$/, "$1개 찾음"],
];

export default { strings, rules } satisfies PluginStrings;
