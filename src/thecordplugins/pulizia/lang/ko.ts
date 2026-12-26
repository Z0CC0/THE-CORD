/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Strings } from "../../lingua/types";

/** Korean strings of the Pulizia plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Hides Discord's advertising for someone without Nitro: Quests above all, then Nitro and Shop offers, and, if you want, boost and app promotions. Only hiding: nothing is unlocked or faked": "Nitro가 없는 사람을 위해 Discord 광고를 숨깁니다. 무엇보다 퀘스트, 그다음 Nitro와 상점 혜택, 원하면 부스트와 앱 홍보까지. 숨기기만 합니다: 잠금 해제나 위장은 하지 않습니다",

    // option titles (generated from the option keys) and descriptions
    "Quests": "퀘스트",
    "Quests: the Quests tab in direct messages, the quest bar above your user panel, quests in Active Now and in the member list, the Quests tab in Discover, quest embeds in chat, quest pop-ups, badges and notices. Discord stops asking its servers for quests": "퀘스트: 다이렉트 메시지의 퀘스트 탭, 사용자 패널 위의 퀘스트 바, 지금 활동 중과 멤버 목록의 퀘스트, 탐색의 퀘스트 탭, 채팅의 퀘스트 임베드, 퀘스트 팝업·배지·알림. Discord가 서버에 퀘스트를 더 이상 요청하지 않습니다",
    "Nitro": "Nitro",
    "Nitro: the Nitro tab in direct messages, the gift button in the message box, Nitro offers, trials and reminders in the bar at the top, Nitro pop-ups, badges and announcement windows, the Nitro row in settings": "Nitro: 다이렉트 메시지의 Nitro 탭, 메시지 입력창의 선물 버튼, 상단 바의 Nitro 혜택·체험·알림, Nitro 팝업·배지·공지 창, 설정의 Nitro 항목",
    "Shop": "상점",
    "Shop: the Shop tab in direct messages, the game offer card above your user panel, shop pop-ups and badges": "상점: 다이렉트 메시지의 상점 탭, 사용자 패널 위의 게임 혜택 카드, 상점 팝업과 배지",
    "Locked Emojis": "잠긴 이모지",
    "In the emoji picker, leave out the categories of other servers whose emojis only Nitro can use": "이모지 선택기에서 Nitro로만 쓸 수 있는 다른 서버의 이모지 카테고리를 뺍니다",
    "Server Boosts": "서버 부스트",
    "Server boosts: the boost progress bar at the top of the channel list, boost pop-ups, the Server Boost row in settings. Server settings are not touched": "서버 부스트: 채널 목록 상단의 부스트 진행 바, 부스트 팝업, 설정의 서버 부스트 항목. 서버 설정은 건드리지 않습니다",
    "Apps And Activities": "앱 및 활동",
    "Apps and activities: the apps button in the message box and the pop-ups that advertise apps and activities. Slash commands still work": "앱 및 활동: 메시지 입력창의 앱 버튼과 앱·활동을 홍보하는 팝업. 슬래시 명령어는 그대로 작동합니다",
    "Other Notices": "기타 알림",
    "Other notices: the bars that ask you to download the app, connect Spotify or YouTube, or answer a survey, and the prompts to link game accounts": "기타 알림: 앱 다운로드, Spotify 또는 YouTube 연결, 설문 응답을 요청하는 바와 게임 계정 연동 제안"
};

export default { strings } satisfies PluginStrings;
