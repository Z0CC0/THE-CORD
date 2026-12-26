/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Korean strings of the Musica plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek": "말하는 동안에도 Spotify가 계속 재생되고, 왼쪽 아래 플레이어로 건너뛰기, 일시정지, 탐색을 할 수 있습니다",

    // option titles (generated from the option keys) and descriptions
    "No Spotify Auto Pause": "Spotify 자동 일시정지 끄기",
    "Don't pause Spotify when you talk in a voice channel for more than 30 seconds": "음성 채널에서 30초 넘게 말해도 Spotify를 일시정지하지 않음",
    "Keep Spotify Activity On Idle": "자리 비움 중에도 Spotify 활동 표시",
    "Keep showing what you listen to in your status while you are idle": "자리 비움 상태에서도 듣고 있는 곡을 상태에 계속 표시",
    "Player": "플레이어",
    "Spotify player above the account panel at the bottom left (needs Spotify connected in Discord's Connections)": "왼쪽 아래 계정 패널 위의 Spotify 플레이어 (Discord 연결에서 Spotify 연동 필요)",
    "Hover Controls": "마우스를 올릴 때 버튼",
    "Show the player buttons only when the mouse is over it": "마우스를 올렸을 때만 플레이어 버튼 표시",
    "Match Background": "배경을 테마에 맞춤",
    "Make the player blend into the background behind it, and flip the text and icons to black or white for the best contrast": "플레이어를 뒤 배경에 녹아들게 하고, 대비가 가장 좋도록 글자와 아이콘을 검정이나 흰색으로 바꿈",
    "Media Keys Fallback": "미디어 키 대체",
    "Without Spotify Premium, play, pause, next and previous are sent as media keys (volume, seek, shuffle and repeat need Premium)": "Spotify Premium이 없으면 재생, 일시정지, 다음, 이전을 미디어 키로 보냄 (볼륨, 탐색, 셔플, 반복은 Premium 필요)",
    "Previous Button Restarts Track": "이전 버튼으로 곡 다시 시작",
    "Previous restarts the current track if it has been playing for more than 3 seconds": "3초 넘게 재생 중이면 이전 버튼이 현재 곡을 처음부터 재생",
    "Use Spotify Uris": "Spotify 앱에서 열기",
    "Open links in the Spotify app instead of the browser": "링크를 브라우저 대신 Spotify 앱에서 열기",

    // player
    "Copy Song Name": "곡 이름 복사",
    "Copy Song Link": "곡 링크 복사",
    "Open Song in Spotify": "Spotify에서 곡 열기",
    "Copy Artist Name": "아티스트 이름 복사",
    "Copy Artist Link": "아티스트 링크 복사",
    "Open Artist in Spotify": "Spotify에서 아티스트 열기",
    "Copy Album Name": "앨범 이름 복사",
    "Copy Album Link": "앨범 링크 복사",
    "Open Album in Spotify": "Spotify에서 앨범 열기",
    "Open Album": "앨범 열기",
    "View Album Cover": "앨범 커버 보기",
    "Volume": "볼륨",
    "by": "—",
    "on": "수록",
    "Failed to render Spotify Modal :(": "Spotify 플레이어를 표시하지 못했습니다 :(",
    "Check the console for errors": "콘솔에서 오류를 확인하세요",
};

export default { strings } satisfies PluginStrings;
