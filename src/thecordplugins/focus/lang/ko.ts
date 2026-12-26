/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";
import { durationRules } from "./duration";

/** Korean strings of the Focus plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    // plugin card
    "Notification profiles that keep chosen chats silent while they are on, and a recap of what you missed when you come back": "켜져 있는 동안 선택한 채팅을 조용하게 하는 알림 프로필과, 돌아왔을 때 놓친 내용의 요약",

    // option titles (generated from the option keys) and descriptions
    "Focus profiles: while a profile is on, the chats it lists give no notification, no sound and no pop-up. Unread markers and mention badges stay, calls still ring": "Focus 프로필: 프로필이 켜져 있는 동안 목록에 있는 채팅은 알림, 소리, 팝업을 내지 않습니다. 읽지 않음 표시와 멘션 배지는 그대로 남고, 통화는 계속 울립니다",
    "Focus Keybind": "Focus 단축키",
    "Keybind that turns Focus off, or back on with the profile used last, e.g. Alt+F or Ctrl+Shift+M. Empty for none": "Focus를 끄거나 마지막에 쓴 프로필로 다시 켜는 단축키. 예: Alt+F, Ctrl+Shift+M. 비워 두면 없음",
    "Recap": "요약",
    "Recap: when you come back, a small notice offers a panel with what you missed (mentions and replies, unread direct messages, the people who always get through, the liveliest conversations, what Focus silenced)": "요약: 돌아오면 작은 알림이 놓친 내용을 담은 패널을 제안합니다(멘션과 답장, 읽지 않은 개인 메시지, 항상 통과하는 사람, 가장 활발한 대화, Focus가 조용히 한 것)",
    "Recap Threshold": "요약 기준 시간",
    "Minutes away (Discord not in front, or the PC idle) before a recap is offered": "요약을 제안하기까지의 자리 비움 시간(분). Discord가 앞에 없거나 PC가 대기 상태인 시간",
    "At least 1 minute": "최소 1분",
    "Recap On Start": "시작할 때 요약",
    "Also offer a recap when Discord starts. For the time Discord was closed there are only counts, not messages": "Discord를 시작할 때도 요약을 제안합니다. Discord가 닫혀 있던 시간은 개수만 있고 메시지는 없습니다",
    "Recap Keybind": "요약 단축키",
    "Keybind that opens the recap, e.g. Alt+R. Empty for none": "요약을 여는 단축키. 예: Alt+R. 비워 두면 없음",
    "Open the recap of what you missed": "놓친 내용의 요약 열기",

    // button in the server list, its menu, toasts
    "Focus is off": "Focus가 꺼져 있습니다",
    // the three examples keep their translated name in the toast (the rule below leaves a name as typed)
    "Focus on: Work": "Focus 켜짐: 업무",
    "Focus on: Game": "Focus 켜짐: 게임",
    "Focus on: Night": "Focus 켜짐: 밤",
    "Off": "끔",
    "Open recap": "요약 열기",
    "Edit profiles": "프로필 편집",
    "silenced": "개 조용히 함",
    "Work": "업무",
    "Game": "게임",
    "Night": "밤",

    // recap panel
    "Since": "시작:",
    "Close": "닫기",
    "Nothing new.": "새로운 내용이 없습니다.",
    "Mentions and replies": "멘션과 답장",
    "Other mentions Discord counts, without the message": "Discord가 센 다른 멘션(메시지 없음)",
    "mentions": "개 멘션",
    "Direct messages and groups": "개인 메시지와 그룹",
    "People who always get through": "항상 통과하는 사람",
    "Liveliest conversations": "가장 활발한 대화",
    "messages": "개 메시지",
    "message": "개 메시지",
    "reactions": "개 반응",
    "Unread": "읽지 않음",
    "Unread channels, counted by Discord": "읽지 않은 채널(Discord 집계)",
    "unread": "개 읽지 않음",
    "Silenced by Focus": "Focus가 조용히 한 것",
    "still on": "아직 켜짐",
    "For the time Discord was closed there are only counts, not messages.": "Discord가 닫혀 있던 시간은 개수만 있고 메시지는 없습니다.",
    "No text (attachment or embed)": "텍스트 없음(첨부 파일 또는 임베드)",

    // profiles in the settings
    "Focus profiles": "Focus 프로필",
    "One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.": "한 번에 하나의 프로필만 켜지거나, 모두 꺼집니다. 서버 목록 맨 위의 둥근 버튼이나 단축키로 바꾸거나, 일정에 맡기세요.",
    "On": "켜짐",
    "Scheduled": "일정 있음",
    "Turn on": "켜기",
    "Turn off": "끄기",
    "Edit": "편집",
    "Delete": "삭제",
    "New profile": "새 프로필",
    "Delete profile": "프로필 삭제",
    "Delete this profile? Its lists and its schedule are lost.": "이 프로필을 삭제할까요? 목록과 일정이 사라집니다.",
    "Cancel": "취소",

    // profile editor
    "Edit profile": "프로필 편집",
    "Save": "저장",
    "Name": "이름",
    "Quiet while this profile is on": "이 프로필이 켜져 있는 동안 조용히 할 것",
    "Every server": "모든 서버",
    "Servers": "서버",
    "Single channels": "개별 채널",
    "Every direct message and group": "모든 개인 메시지와 그룹",
    "Always get through": "항상 통과",
    "People": "사람",
    "Words, separated by commas": "단어(쉼표로 구분)",
    "A message from one of these people, or with one of these words, is never silenced.": "이 사람들이 보낸 메시지나 이 단어가 들어간 메시지는 조용히 처리되지 않습니다.",
    "Schedule": "일정",
    "Turn on by itself at these times": "이 시간에 자동으로 켜기",
    "Mon": "월",
    "Tue": "화",
    "Wed": "수",
    "Thu": "목",
    "Fri": "금",
    "Sat": "토",
    "Sun": "일",
    "From": "시작",
    "to": "종료",
    "ends the next day": "다음 날 종료",
    "Remove": "제거",
    "Add a time range": "시간대 추가",
    "A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.": "자정을 넘기는 시간대는 시작한 날에 속합니다. 프로필을 직접 끄면 다음 시간대가 시작될 때까지 꺼진 상태로 유지됩니다.",
    "Group": "그룹",
    "Nothing found": "찾을 수 없음",
    "Type to find the others": "입력해서 나머지를 찾기",
};

const units = { min: "$1분", h: "$1시간", d: "$1일" };

/** Texts with numbers or names: the small notice and the toast of the keybind. */
const rules: Rule[] = [
    ...durationRules("^You were away <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "<D> 동안 자리를 비웠습니다. 멘션: $2 · 새 소식이 있는 채팅: $3", units),
    ...durationRules("^Discord was closed for <D>\\. Mentions: (\\d+) · Chats with news: (\\d+)$", "Discord가 <D> 동안 닫혀 있었습니다. 멘션: $2 · 새 소식이 있는 채팅: $3", units),
    ...durationRules("^Focus was on for <D>\\. Messages silenced: (\\d+) · Chats: (\\d+)$", "Focus가 <D> 동안 켜져 있었습니다. 조용히 한 메시지: $2 · 채팅: $3", units),
    [/^While Discord was closed\. Mentions: (\d+) · Chats with news: (\d+)$/, "Discord가 닫혀 있던 동안. 멘션: $1 · 새 소식이 있는 채팅: $2"],
    [/^Focus on: (.+)$/, "Focus 켜짐: $1"],
];

export default { strings, rules } satisfies PluginStrings;
