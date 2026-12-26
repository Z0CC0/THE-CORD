/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Korean strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "사기 방패",
    "Scam Shield Files": "사기 방패: 파일",
    "Scam Shield Trusted": "사기 방패: 신뢰하는 도메인",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "링크, 파일 또는 문구가 사기처럼 보이면 메시지 아래에 알리고, 열기 전에 다시 확인합니다. 이 PC에서만 검사하며 아무것도 전송하지 않습니다",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "사기 방패: 파일 이름도 확인 (프로그램, photo.jpg.exe 같은 이중 확장자, 실제 종류를 숨기는 이름)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "사기 방패: 경고하지 않을 도메인, 쉼표로 구분 (경고 아래의 '이 도메인 신뢰'가 여기에 추가합니다)",
    "Careful": "주의",
    "Looks like a scam": "사기처럼 보입니다",
    "Likely a scam": "사기일 가능성이 높습니다",
    "Trust this domain": "이 도메인 신뢰",
    "This link hides an IP address behind a number": "이 링크는 숫자 뒤에 IP 주소를 숨기고 있습니다",
    "This link goes to a bare IP address instead of a site name": "이 링크는 사이트 이름 대신 IP 주소로 바로 연결됩니다",
    "This domain mixes alphabets to look like another one": "이 도메인은 다른 도메인처럼 보이려고 여러 문자를 섞었습니다",
    "This domain is made of bait words": "이 도메인은 미끼 단어로 만들어졌습니다",
    "This link downloads a program": "이 링크는 프로그램을 내려받습니다",
    "This file name is written to hide its real type": "이 파일 이름은 실제 종류를 숨기도록 쓰였습니다",
    "This file pretends to be a picture or a document, but it is a program": "이 파일은 사진이나 문서인 척하지만 프로그램입니다",
    "This file type runs when opened and is rarely sent for a good reason": "이 종류의 파일은 열면 실행되며 좋은 이유로 보내는 일이 드뭅니다",
    "This file is a program: open it only if you trust who sent it": "이 파일은 프로그램입니다. 보낸 사람을 믿을 때만 여세요",
    "This file is named like a scam tool": "이 파일은 사기 도구 같은 이름입니다",
    "Reads like the free Nitro scam": "무료 Nitro 사기처럼 읽힙니다",
    "Reads like the \"I accidentally reported you\" scam": "\"실수로 너를 신고했어\" 사기처럼 읽힙니다",
    "Reads like the \"try my game\" scam": "\"내 게임 해 봐\" 사기처럼 읽힙니다",
    "Reads like a gift card scam": "기프트 카드 사기처럼 읽힙니다",
    "Reads like a crypto giveaway scam": "암호화폐 증정 사기처럼 읽힙니다",
    "Reads like the QR code login scam": "QR 코드 로그인 사기처럼 읽힙니다",
    "Reads like a fake account warning": "가짜 계정 경고처럼 읽힙니다",
    "Reads like a skin giveaway scam": "스킨 나눔 사기처럼 읽힙니다",
    "Reads like adult spam": "성인 스팸처럼 읽힙니다",
    "Reads like the \"is this you?\" bait": "\"이거 너야?\" 미끼처럼 읽힙니다",
    "Pings everyone": "모두를 멘션합니다",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "이 도메인은 비슷하게 생긴 글자로 $1 을(를) 흉내 냅니다"],
    [/^This domain imitates (\S+)$/, "이 도메인은 $1 을(를) 흉내 냅니다"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "이 주소는 $1 처럼 시작하지만 $2 의 것입니다"],
    [/^The real address is the part after the @: (\S+)$/, "진짜 주소는 @ 뒤의 부분입니다: $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "링크 글자는 $1 이지만 $2 을(를) 엽니다"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "이 도메인은 $1 의 이름을 쓰지만 진짜가 아닙니다"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "이 링크는 경로에 $1 을(를) 보여 주지만 $2 의 것입니다"],
    [/^Sends you to (\S+)$/, "$1 (으)로 보냅니다"],
    [/^Trust (\S+)$/, "$1 신뢰"],
];

export default { strings, rules } satisfies PluginStrings;
