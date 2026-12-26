/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifMaker plugin (src/equicordplugins/gifMaker/captions/*.ts and the
// font helpers of fonts.ts, GPL-3.0-or-later). The speech bubble is based on
// https://github.com/TheLazySquid/BetterDiscordPlugins/blob/main/plugins/GifCaptioner/src/render/speechbubble.ts
// Changes: the three caption modes merged in one file, Google Fonts loading dropped.

import type { CaptionDefinition, GifMakerOptions } from "./types";

/** Fonts offered in the maker: installed on Windows and macOS, no download. */
export const FONTS = ["Arial", "Arial Black", "Impact", "Comic Sans MS", "Georgia", "Times New Roman", "Trebuchet MS", "Verdana", "Courier New"];

export function getFontFamilyCss(fontFamily: string) {
    const escaped = fontFamily.trim().replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
    return `"${escaped || "Arial"}", sans-serif`;
}

export function getCanvasFont(size: number, fontFamily: string) {
    return `${size}px ${getFontFamilyCss(fontFamily)}`;
}

type MeasureResult = { lines: string[]; lineHeight: number; };

export function measureTextLines(ctx: CanvasRenderingContext2D, text: string, fontSize: number, fontFamily: string, maxWidth: number): MeasureResult {
    ctx.font = getCanvasFont(fontSize, fontFamily);
    const words = text.split(" ");
    const lines: string[] = [];
    let currentLine = "";

    for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = testLine;
        }
    }
    if (currentLine) lines.push(currentLine);

    return { lines, lineHeight: fontSize * 1.2 };
}

/** Height of the white band above the picture, 0 when there is no caption text. */
export function getCaptionHeight(ctx: CanvasRenderingContext2D, width: number, options: GifMakerOptions): number {
    if (options.captionMode === "caption" && options.captionText) {
        const { lines, lineHeight } = measureTextLines(ctx, options.captionText, options.captionSize, options.fontFamily, width - 20);
        return Math.ceil(lines.length * lineHeight + 20);
    }
    return 0;
}

const noneCaption: CaptionDefinition = {
    type: "none",
    name: "None",
    render: () => { },
};

const captionCaption: CaptionDefinition = {
    type: "caption",
    name: "Caption",
    render: (ctx, width, captionHeight, options) => {
        const { captionText, captionSize, fontFamily } = options;
        if (!captionText || captionHeight <= 0) return;

        const maxWidth = width - 20;
        const { lines, lineHeight } = measureTextLines(ctx, captionText, captionSize, fontFamily, maxWidth);
        const padding = 10;
        const areaHeight = lines.length * lineHeight + padding * 2;

        const drawY = (captionHeight - areaHeight) / 2;

        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, width, captionHeight);

        ctx.fillStyle = "black";
        ctx.font = getCanvasFont(captionSize, fontFamily);
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        for (let i = 0; i < lines.length; i++) {
            ctx.fillText(lines[i], width / 2, drawY + padding + i * lineHeight);
        }
    },
};

type Point = [number, number];

// https://stackoverflow.com/a/5634528
function bezierPoint(t: number, start: Point, control: Point, end: Point): Point {
    const x = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * control[0] + t * t * end[0];
    const y = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * control[1] + t * t * end[1];

    return [x, y];
}

function moveAway(point: Point, from: Point, distance: number): Point {
    const dx = point[0] - from[0];
    const dy = point[1] - from[1];
    const length = Math.sqrt(dx ** 2 + dy ** 2);
    if (length === 0) return point;
    const scale = distance / length;

    return [point[0] + dx * scale, point[1] + dy * scale];
}

function renderSpeechbubble(ctx: CanvasRenderingContext2D, width: number, height: number, tipX: number, tipY: number, tipBase: number) {
    const start: Point = [0, height * 0.1];
    const control: Point = [width * 0.5, height * 0.2];
    const end: Point = [width, height * 0.1];

    // Fill the top (gentle arc left to right 10% of the height down)
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(...start);
    ctx.quadraticCurveTo(...control, ...end);
    ctx.lineTo(width, 0);
    ctx.lineTo(0, 0);
    ctx.fillStyle = "white";
    ctx.fill();

    // Add the bottom stroke
    ctx.beginPath();
    ctx.moveTo(...start);
    ctx.quadraticCurveTo(...control, ...end);
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();

    const tipWidth = 0.2;
    const base1 = bezierPoint(tipBase, start, control, end);
    const base2 = bezierPoint(tipBase + tipWidth, start, control, end);
    const tip: Point = [tipX, tipY];

    // Draw the tip's background
    const bgDistance = 5;
    ctx.beginPath();
    ctx.moveTo(...moveAway(base1, tip, bgDistance));
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(...moveAway(base2, tip, bgDistance));
    ctx.fillStyle = "white";
    ctx.fill();

    // Draw the tip's outline
    ctx.beginPath();
    ctx.moveTo(...base1);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(...base2);
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();
}

const speechbubbleCaption: CaptionDefinition = {
    type: "speechbubble",
    name: "Bubble",
    render: (ctx, width, height, options) => {
        renderSpeechbubble(ctx, width, height, options.bubbleTipX, options.bubbleTipY, options.bubbleTipBase);
    },
};

export const CAPTIONS: CaptionDefinition[] = [noneCaption, captionCaption, speechbubbleCaption];
