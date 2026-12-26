/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Korean strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "확인한 뒤에만 Discord 업데이트",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "업데이트를 확인할 때까지 Discord 데스크톱 앱과 네이티브 모듈을 지금 버전으로 유지하고, 기다리는 업데이트가 있으면 알려 줍니다(Windows 전용, 다음 재시작부터 적용). Discord가 시작할 때마다 서버에서 불러오는 웹 인터페이스는 보류되지 않습니다",
    "Hold Max Days": "최대 대기 일수",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "업데이트를 기다리게 둘 수 있는 일수입니다. 이 기간이 지나면 보류가 스스로 끝납니다. 오래된 버전은 보안 수정이 빠져 있고 Discord 서버가 기대하는 것과 점점 멀어지므로 대기에는 항상 끝이 있습니다",
    "Warn Web Build Change": "웹 빌드 변경 알림",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Discord가 웹 인터페이스의 새 빌드를 불러왔을 때 시작 시 알려 줍니다. 이 부분은 보류할 수 없으며 인터페이스 후크가 여기에 의존합니다(하루에 한 번 정도)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "여기서는 사용할 수 없습니다: 보류 기능은 Windows x64의 Discord에서만 작성하고 확인했습니다.",
    "The hold is off: Discord updates by itself.": "보류가 꺼져 있습니다: Discord가 스스로 업데이트합니다.",
    "Turned on. Restart Discord to start holding.": "켜졌습니다. 보류를 시작하려면 Discord를 재시작하세요.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "보류하지 않음: Discord 업데이터가 보류 기능이 예상한 방식으로 로드되지 않아 Discord가 스스로 업데이트합니다.",
    "Update allowed: Discord installs it at its next start.": "업데이트 허용됨: Discord가 다음 시작 때 설치합니다.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "최대 일수가 지나 보류가 스스로 끝났습니다: Discord가 스스로 업데이트합니다.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "보류하지 않음: 이 설치가 업데이트 도중이므로 Discord 업데이터를 그대로 둡니다.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "알려진 대기 중인 업데이트가 없습니다: Discord 업데이트 서버에 아직 문의하지 않았습니다.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "웹 인터페이스: 보류되지 않으며, Discord를 시작하거나 새로 고칠 때마다 최신 빌드를 불러옵니다.",
    "The newest web build is the one you are running.": "최신 웹 빌드는 지금 사용 중인 빌드입니다.",
    "A newer web build is out: the next start or reload of Discord loads it.": "더 새로운 웹 빌드가 나왔습니다: Discord를 다음에 시작하거나 새로 고치면 불러옵니다.",
    "Reading the state of the hold": "보류 상태를 읽는 중",
    "Check now": "지금 확인",
    "Update now": "지금 업데이트",

    // the two choices
    "Update Discord now?": "지금 Discord를 업데이트할까요?",
    "Newer native modules will replace the ones you have.": "더 새로운 네이티브 모듈이 지금 있는 모듈을 대체합니다.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord가 재시작하고 업데이트를 설치합니다. 업데이트는 이 모드가 후킹하는 코드를 바꿀 수 있습니다: 인터페이스 빌더로 만든 레이아웃은 조정하기 전까지 깨질 수 있습니다.",
    "The restart also loads the newest web interface, as every start of Discord does.": "Discord를 시작할 때마다 그렇듯이, 재시작하면 최신 웹 인터페이스도 불러옵니다.",
    "Later": "나중에",
    "The hold could not be lifted. Turn the option off to update.": "보류를 해제하지 못했습니다. 업데이트하려면 옵션을 끄세요.",

    // notifications
    "Discord update waiting": "Discord 업데이트 대기 중",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Discord의 더 새로운 네이티브 모듈이 보류되어 있습니다. 클릭해서 선택하세요: 지금 업데이트 또는 나중에.",
    "New Discord web build": "Discord 새 웹 빌드",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 보류 중."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "대기 중: Discord $1, 처음 확인한 날 $2. 보류는 $3에 스스로 끝납니다."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "대기 중: Discord $1, 처음 확인한 날 $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "대기 중: 더 새로운 네이티브 모듈, 처음 확인한 날 $1. 보류는 $2에 스스로 끝납니다."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "대기 중: 더 새로운 네이티브 모듈, 처음 확인한 날 $1."],
    [/^No update waiting, checked on (.+)\.$/, "대기 중인 업데이트 없음, 확인한 시각 $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Discord 업데이트 서버에 문의하지 못했습니다: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "웹 인터페이스: 빌드 $1, $2부터 여기서 불러오는 중. 보류되지 않습니다: Discord를 시작하거나 새로 고칠 때마다 최신 빌드를 불러옵니다."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1이(가) $2을(를) 대체합니다."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1이(가) 보류되어 있습니다. 지금 버전은 $2입니다. 클릭해서 선택하세요: 지금 업데이트 또는 나중에."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord가 웹 빌드 $1을(를) 불러왔습니다. 이전에는 $2였습니다. 인터페이스 일부가 이상해 보인다면 이것이 원인일 가능성이 큽니다."],
];

export default { strings, rules } satisfies PluginStrings;
