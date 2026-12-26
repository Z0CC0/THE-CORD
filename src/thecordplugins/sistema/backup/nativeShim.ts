/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Settings } from "@api/Settings";
import type { PluginNative } from "@utils/types";

type BackupNative = PluginNative<typeof import("./native")>;

/** False in a browser: the backup writes files and runs git, which only the desktop app can do. */
export function nativeAvailable(): boolean {
    return !IS_WEB && typeof VencordNative?.pluginHelpers?.Sistema?.backupGetStatus === "function";
}

/** The main-process functions of ./native.ts. Check nativeAvailable() first. */
export const Native = new Proxy({} as BackupNative, {
    get: (_target, name: string) => (VencordNative.pluginHelpers.Sistema as unknown as BackupNative)[name as keyof BackupNative]
});

export interface BackupOptions {
    automatic: boolean;
    maxAgeDays: number;
    push: boolean;
    includeSecrets: boolean;
    includeLargeData: boolean;
    largeLimitBytes: number;
    includeMessageLog: boolean;
}

function positive(value: unknown, fallback: number): number {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : fallback;
}

/**
 * The backup options, read when they are needed. Through the engine's Settings rather than
 * ../settings: that file imports this part's definitions, so importing it back would be a cycle.
 */
export function readOptions(): BackupOptions {
    const s = Settings.plugins.Sistema ?? {};
    return {
        automatic: s.backupAutomatic !== false,
        maxAgeDays: positive(s.backupMaxAgeDays, 3),
        push: s.backupPush !== false,
        includeSecrets: s.backupIncludeSecrets === true,
        includeLargeData: s.backupIncludeLargeData === true,
        largeLimitBytes: positive(s.backupLargeLimitMb, 10) * 1024 * 1024,
        includeMessageLog: s.backupIncludeMessageLog === true
    };
}
