/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Testcord's MessageLoggerTestcord (src/testcordplugins/messageLoggerTestcord/nativeShim.ts, GPL-3.0-or-later). Changes: the natives are Rivela's (VencordNative.pluginHelpers.Rivela); no logsDir.

import type { PluginNative } from "@utils/types";

type DownloadResult = { success: true; path: string; } | { success: false; error: string; };

interface NativeApi {
    getDefaultDirs(): Promise<{ imageCacheDir: string; }>;
    chooseDir(kind: "imageCacheDir"): Promise<string>;
    showItemInFolder(targetPath: string): Promise<void>;
    writeImageNative(filename: string, content: Uint8Array, dir: string): Promise<{ success: boolean; error?: string; }>;
    getImageNative(filename: string, dir: string): Promise<Uint8Array | null>;
    downloadAttachment(attachment: { url: string; oldUrl?: string; id: string; ext: string; }, dir: string): Promise<DownloadResult>;
    pruneAttachmentFiles(dir: string, cutoffMs: number, keepIds: string[]): Promise<{ deleted: number; failed: number; }>;
    pickSavePath(defaultName: string): Promise<string>;
    writeFileAt(filePath: string, contents: string): Promise<{ success: boolean; error?: string; }>;
}

const webFallback: NativeApi = {
    async getDefaultDirs() { return { imageCacheDir: "" }; },
    async chooseDir() { return ""; },
    async showItemInFolder() { },
    async writeImageNative() { return { success: false, error: "web" }; },
    async getImageNative() { return null; },
    async downloadAttachment() { return { success: false, error: "web" }; },
    async pruneAttachmentFiles() { return { deleted: 0, failed: 0 }; },
    async pickSavePath() { return ""; },
    async writeFileAt() { return { success: false, error: "web" }; }
};

export const Native: NativeApi = IS_WEB
    ? webFallback
    : VencordNative.pluginHelpers.Rivela as unknown as PluginNative<typeof import("../native")> & NativeApi;
