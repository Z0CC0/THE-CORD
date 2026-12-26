/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Korean strings of the Anteprima plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Last message under each DM, and a pop-up inside Discord with the text of new messages": "각 DM 아래에 마지막 메시지를 보여주고, 새 메시지 내용을 Discord 안 팝업으로 표시",

    // option titles (generated from the option keys) and descriptions
    "Dm Preview": "DM 미리보기",
    "Show the last message under each DM and group in the Direct Messages list, with how long ago it arrived": "다이렉트 메시지 목록의 각 DM과 그룹 아래에 마지막 메시지와 도착 후 경과 시간 표시",
    "Preview Hide Muted": "음소거 시 미리보기 숨김",
    "No preview for muted DMs and groups": "음소거된 DM과 그룹은 미리보기 없음",
    "Popups": "팝업",
    "Pop-up inside Discord with who wrote and what, when a message arrives in a chat you are not looking at. Click it to open the chat": "보고 있지 않은 채팅에 메시지가 오면 누가 무엇을 썼는지 Discord 안에 팝업으로 표시. 클릭하면 채팅이 열림",
    "Popup Direct Messages": "DM 팝업",
    "Pop-ups for direct messages": "다이렉트 메시지 팝업",
    "Popup Groups": "그룹 팝업",
    "Pop-ups for group DMs": "그룹 DM 팝업",
    "Popup Server Messages": "서버 메시지 팝업",
    "Which server messages get a pop-up. A muted server, category or channel never does; Do Not Disturb does not stop them": "어떤 서버 메시지에 팝업을 띄울지. 음소거한 서버, 카테고리, 채널은 절대 띄우지 않음; 방해 금지여도 멈추지 않음",
    "None": "없음",
    "Following the notification setting of each server and channel": "서버와 채널마다 정한 알림 설정에 따라",
    "Discord's setting, plus every message from a friend": "Discord 설정에 더해 친구의 모든 메시지",
    "Popup Length": "팝업 길이",
    "Longest text shown in a pop-up, in characters (longer messages are cut)": "팝업에 표시할 최대 글자 수 (더 긴 메시지는 잘림)",
    "Popup Only Focused": "Discord가 활성일 때만",
    "Only while Discord is the active window: otherwise Windows shows Discord's own notification instead, so the same chat gets a pop-up one time and not the next": "Discord가 활성 창일 때만: 그 외에는 Windows가 대신 Discord 알림을 표시하므로, 같은 채팅이 한 번은 팝업이 뜨고 다음에는 안 뜸",
    "Popup Hide In Streamer Mode": "스트리머 모드에서 숨김",
    "No pop-ups in Streamer Mode": "스트리머 모드에서는 팝업 없음",
    "Popup Ignore Users": "팝업 제외 사용자",
    "User IDs that never get a pop-up, separated by commas": "팝업을 띄우지 않을 사용자 ID, 쉼표로 구분",

    // DM list
    "You": "나",
    "Official Discord Message": "Discord 공식 메시지",
    "voice message": "음성 메시지",
    "link": "링크",
};

/** Texts with numbers or names in them. */
const rules: Rule[] = [
    [/^(\d+) Members$/, "멤버 $1명"],
    [/^1 image$/, "이미지 1개"],
    [/^(\d+) images$/, "이미지 $1개"],
    [/^1 video$/, "동영상 1개"],
    [/^(\d+) videos$/, "동영상 $1개"],
    [/^1 file$/, "파일 1개"],
    [/^(\d+) files$/, "파일 $1개"],
    [/^1 GIF$/, "GIF 1개"],
    [/^(\d+) GIFs$/, "GIF $1개"],
    [/^sticker (.+)$/, "스티커 $1"],
];

export default { strings, rules } satisfies PluginStrings;
