/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Korean strings of Comprimi (files shrunk to fit the upload limit), merged into the Chat plugin's. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Compress Files": "파일 압축",
    "Compress Without Asking": "묻지 않고 압축",
    "Compress Limit": "압축 한도",
    "When an image or a video is over the upload limit, offer to shrink it so it fits. Nothing is sent: the smaller file lands in the message box": "이미지나 동영상이 업로드 한도를 넘으면 들어가도록 줄일지 제안합니다. 아무것도 전송되지 않습니다: 줄인 파일은 메시지 입력창에 들어갑니다",
    "Shrink files over the limit right away, without asking first (the window still shows the progress and can be cancelled)": "한도를 넘는 파일을 묻지 않고 바로 줄입니다 (창에는 여전히 진행 상황이 표시되고 취소할 수 있습니다)",
    "Upload limit in MB to shrink files to. 0 = the one Discord gives you here (Nitro and server boosts included), or 10 MB when it cannot be read": "파일을 줄일 업로드 한도(MB). 0 = Discord가 여기서 주는 한도(Nitro와 서버 부스트 포함), 읽을 수 없으면 10 MB",

    // the window
    "Shrink to fit": "들어가도록 줄이기",
    "Shrink": "줄이기",
    "Cancel": "취소",
    "Close": "닫기",
    "Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.": "Discord의 한도를 읽을 수 없어 10 MB로 가정합니다. Chat 플러그인 옵션에서 다른 값을 정할 수 있습니다.",
    "Reading the file…": "파일 읽는 중…",
    "Waiting for its turn": "차례를 기다리는 중",
    "In the message box": "메시지 입력창에 있음",
    "Quality: high": "화질: 높음",
    "Quality: good": "화질: 좋음",
    "Quality: fair": "화질: 보통",
    "Quality: low": "화질: 낮음",
    "Stays a JPEG, as sharp as fits": "JPEG 그대로, 한도 안에서 최대한 선명하게",
    "Becomes a WebP, as sharp as fits": "WebP로 바뀜, 한도 안에서 최대한 선명하게",

    // why a file is left as it is, or what went wrong
    "Animated GIFs cannot be shrunk": "움직이는 GIF는 줄일 수 없습니다",
    "Animated images cannot be shrunk": "움직이는 이미지는 줄일 수 없습니다",
    "This kind of file cannot be shrunk": "이 종류의 파일은 줄일 수 없습니다",
    "The sound is in a format that cannot be decoded here: the copy will be silent": "소리가 여기서 디코딩할 수 없는 형식입니다: 사본에는 소리가 없습니다",
    "The sound could not be encoded here: the copy is silent": "여기서 소리를 인코딩할 수 없었습니다: 사본에 소리가 없습니다",
    "The chat this file was for is gone": "이 파일을 보낼 채팅이 더 이상 없습니다",
    "Something went wrong while shrinking this file": "이 파일을 줄이는 중에 문제가 생겼습니다",
    "This image cannot be encoded here": "이 이미지는 여기서 인코딩할 수 없습니다",
    "This image cannot be read here": "이 이미지는 여기서 읽을 수 없습니다",
    "This image could not be brought under the limit": "이 이미지를 한도 아래로 줄이지 못했습니다",
    "This file has no video that can be read here": "이 파일에는 여기서 읽을 수 있는 동영상이 없습니다",
    "This video's format cannot be decoded here": "이 동영상의 형식은 여기서 디코딩할 수 없습니다",
    "This video cannot be read here": "이 동영상은 여기서 읽을 수 없습니다",
    "No video encoder is available here": "여기서 쓸 수 있는 동영상 인코더가 없습니다",
    "This video cannot be converted here": "이 동영상은 여기서 변환할 수 없습니다",

    // toasts
    "Animated GIFs cannot be shrunk to fit the upload limit": "움직이는 GIF는 업로드 한도에 맞게 줄일 수 없습니다",
    "Only images and videos can be shrunk to fit the upload limit": "업로드 한도에 맞게 줄일 수 있는 것은 이미지와 동영상뿐입니다",
};

const rules: Rule[] = [
    [/^Over the upload limit here \((.+)\)\. The smaller copies go in the message box: nothing is sent\.$/, "여기의 업로드 한도($1)를 넘었습니다. 줄인 사본은 메시지 입력창에 들어갑니다: 아무것도 전송되지 않습니다."],
    [/^(.+) → about (.+)$/, "$1 → 약 $2"],
    [/^(.+) → at most (.+)$/, "$1 → 최대 $2"],
    [/^Quality: (\d+)%$/, "화질: $1%"],
    [/^Too long to fit: (\S+) in (.+) leaves (\d+) kbps, and a watchable copy takes (\d+) kbps\. About (\S+) of this video would fit\.$/, "너무 길어서 들어가지 않습니다: $1 분량을 $2에 넣으면 $3 kbps만 남고, 볼 만한 사본에는 $4 kbps가 필요합니다. 이 동영상은 약 $5까지 들어갑니다."],
    [/^The copy came out at (.+), over the limit, and a smaller one would not be watchable$/, "사본이 $1로 한도를 넘었고, 더 작게 하면 볼 수 없게 됩니다"],
    [/^The first copy came out at (.+): trying once more, smaller$/, "첫 사본이 $1로 나왔습니다: 더 작게 한 번 더 시도합니다"],
    [/^Still (.+) after two tries, over the limit of (.+)$/, "두 번 시도했지만 여전히 $1로, 한도 $2를 넘습니다"],
    [/^Shrunk from (.+) to (.+)$/, "$1에서 $2로 줄였습니다"],
];

export default { strings, rules } satisfies PluginStrings;
