/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../lingua/types";

/** Korean strings of the Profili plugin, picked up by the Lingua plugin. */
const strings: Strings = {
    "Expanded roles and profiles, platform indicators, timeout countdown, implicit relationships in the Friends tab and a free username finder": "펼쳐진 역할과 프로필, 플랫폼 표시, 타임아웃 카운트다운, 친구 탭의 암시적 관계, 사용 가능한 사용자명 찾기",
    "Profile Popout": "프로필 팝업",
    "What opens when you click a name or an avatar": "이름이나 아바타를 클릭하면 열리는 것",
    "Discord's popout": "Discord의 팝업",
    "Popout with every role shown": "모든 역할을 펼친 팝업",
    "The full profile instead of the popout": "팝업 대신 전체 프로필",
    "Platform Indicators": "플랫폼 표시",
    "Show which platform people are on (desktop, mobile, web, console, VR)": "사용자가 어떤 플랫폼에서 접속했는지 표시합니다 (데스크톱, 모바일, 웹, 콘솔, VR)",
    "Indicators In Member List": "멤버 목록의 표시",
    "Show platform indicators in the member list": "멤버 목록에 플랫폼 표시를 보여줍니다",
    "Indicators In Profiles": "프로필의 표시",
    "Show platform indicators in user profiles, as badges": "사용자 프로필에 배지로 플랫폼 표시를 보여줍니다",
    "Indicators In Messages": "메시지의 표시",
    "Show platform indicators next to the name in messages": "메시지의 이름 옆에 플랫폼 표시를 보여줍니다",
    "Color Mobile Indicator": "모바일 표시 색상",
    "Make the mobile indicator match the color of the user status": "모바일 표시를 사용자 상태 색상에 맞춥니다",
    "Timeout Duration": "타임아웃 남은 시간",
    "Show how much longer a timed out member's timeout will last": "타임아웃된 멤버의 타임아웃이 얼마나 남았는지 표시합니다",
    "Timeout Display": "타임아웃 표시 위치",
    "Where to show the timeout duration": "타임아웃 남은 시간을 어디에 표시할지",
    "In the tooltip": "툴팁 안에",
    "Next to the timeout icon": "타임아웃 아이콘 옆에",
    "Implicit Relationships": "암묵적 관계",
    "Show an Implicit section in the Friends tab: people you talk to often but are not friends with": "친구 탭에 '암묵적' 섹션을 표시합니다: 자주 대화하지만 친구가 아닌 사람들",
    "Sort By Affinity": "친밀도순 정렬",
    "Sort implicit relationships by how much you interact with them": "암묵적 관계를 상호작용이 많은 순으로 정렬합니다",
    "timeout remaining": "타임아웃 남음",
    "Implicit": "암묵적",
    "Desktop": "데스크톱",
    "Web": "웹",
    "Mobile": "모바일",
    "Embedded (Console or Game)": "임베디드 (콘솔 또는 게임)",
    "VR": "VR",

    // free username finder
    "Find free usernames": "사용 가능한 사용자명 찾기",
    "Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes.": "필터는 마음껏 쓰세요. 확인만 횟수에 포함됩니다. Discord는 약 20회 후 약 35분 쉬게 합니다.",
    "Done": "완료",
    "Try a name": "이름 시도",
    "Check": "확인",
    "2 to 32 characters: letters, numbers, _ and a single .": "2~32자: 문자, 숫자, _ 그리고 . 하나",
    "Copy": "복사",
    "Filters": "필터",
    "Italian and English": "이탈리아어와 영어",
    "Italian": "이탈리아어",
    "English": "영어",
    "Invented": "지어낸 이름",
    "Other names": "다른 이름",
    "Must contain these letters": "이 글자를 포함",
    "Starts with": "시작 글자",
    "Ends with": "끝 글자",
    "Only free names": "사용 가능한 이름만",
    "Stop": "중지",
    "Check them all slowly": "모두 천천히 확인",
    "Click a name to check it, click a free one to copy it.": "이름을 클릭하면 확인하고, 사용 가능한 이름을 클릭하면 복사합니다.",
    "Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.": "사용 가능은 지금 비어 있다는 뜻입니다. 가져갈 때 Discord가 예약된 이름을 거부할 수 있습니다. 이름은 Discord 설정에서 바꿉니다.",
    "Can't reach Discord. Check your connection and try again.": "Discord에 연결할 수 없습니다. 연결을 확인하고 다시 시도하세요.",
    "Discord asked for a captcha, so the search stopped. Try again later.": "Discord가 캡차를 요구해 검색을 중지했습니다. 나중에 다시 시도하세요.",
    "Discord keeps refusing for too many requests, so the search stopped. Try again later.": "요청이 너무 많아 Discord가 계속 거부해 검색을 중지했습니다. 나중에 다시 시도하세요.",
};

const rules: Rule[] = [
    [/^Implicit — (\d+)$/, "암묵적 — $1"],
    [/^Discord's limit: checks resume in (\d+:\d+)$/, "Discord 제한: $1 후 확인 재개"],
    [/^"(.+)" is free$/, "\"$1\" 사용 가능"],
    [/^"(.+)" is taken$/, "\"$1\" 사용 중"],
    [/^"(.+)" is not allowed: (.*)$/, "\"$1\" 허용되지 않음: $2"],
    [/^(\d+) names, checked (\d+), free (\d+)$/, "이름 $1개, 확인 $2, 사용 가능 $3"],
    [/^Checking by itself, (\d+) left\. It keeps going while Discord is open, even if you close this window\.$/, "자동 확인 중, $1개 남음. 이 창을 닫아도 Discord가 열려 있는 동안 계속됩니다."],
    [/^First (\d+) shown$/, "처음 $1개 표시"],
    [/^Discord answered with an error \(HTTP (\d+)\), so the search stopped\.$/, "Discord가 오류로 응답해(HTTP $1) 검색을 중지했습니다."],
    [/^That's (\d+) names checked in this session, so the search stopped\. It can go on after you restart Discord\.$/, "이번 세션에서 이름 $1개를 확인해 검색을 중지했습니다. Discord를 다시 시작하면 계속할 수 있습니다."],
];

export default { strings, rules } satisfies PluginStrings;
