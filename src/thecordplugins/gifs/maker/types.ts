/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifMaker plugin (src/equicordplugins/gifMaker/types.ts, GPL-3.0-or-later).
// Changes: Google Fonts metadata types dropped (the maker uses a fixed list of fonts).

export type CaptionMode = "none" | "caption" | "speechbubble";

export interface CaptionDefinition {
    type: CaptionMode;
    name: string;
    render: (ctx: CanvasRenderingContext2D, width: number, height: number, options: GifMakerOptions) => void;
}

export interface GifMakerOptions {
    width: number;
    height: number;
    captionMode: CaptionMode;
    captionText: string;
    captionSize: number;
    fontFamily: string;
    bubbleTipX: number;
    bubbleTipY: number;
    bubbleTipBase: number;
}

export const DEFAULT_OPTIONS: GifMakerOptions = {
    width: 256,
    height: 256,
    captionMode: "none",
    captionText: "",
    captionSize: 40,
    fontFamily: "Arial",
    bubbleTipX: 80,
    bubbleTipY: 80,
    bubbleTipBase: 0.1,
};
