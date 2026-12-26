/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// What travels between the renderer and the main process (native.ts). Types only.

import type { BackupManifest } from "./format";
import type { RemoteProblem } from "./remote";

export type GitStep = "init" | "remote" | "add" | "commit" | "push" | "pull" | "clone";

export interface GitOutcome {
    /** false when the folder is not a repository and no address was given: git was not run at all. */
    used: boolean;
    committed: boolean;
    /** "yes" sent, "nothing" already up to date, "off" sending is switched off, "no-remote" nowhere to send, "no" failed or not reached. */
    pushed: "yes" | "nothing" | "off" | "no-remote" | "no";
    problem: null | "missing" | "timeout" | "failed";
    step?: GitStep;
    /** Git's own words. */
    detail?: string;
}

export interface LastBackup {
    at: number;
    ok: boolean;
    /** Nothing differed from the backup already in the folder, so its files were left alone. */
    unchanged: boolean;
    automatic: boolean;
    bytes: number;
    files: number;
    dataKeys: number;
    skipped: number;
    /** Why the backup could not be written, when ok is false. */
    error?: string;
    git: GitOutcome;
}

export interface BackupStatus {
    folder: string | null;
    remote: string | null;
    isRepo: boolean;
    /** The address the repository in the folder already sends to, if any. */
    origin: string | null;
    gitFound: boolean;
    /** The folder holds a backup that can be restored. */
    hasBackup: boolean;
    last: LastBackup | null;
    /** Since when the settings have changes that are not in a backup yet. */
    dirtySince: number | null;
    /** When the copy made before the last restore was taken. */
    safetyAt: number | null;
}

export type WriteTarget = "folder" | "safety";
export type RestoreSource = "folder" | "safety";

export type Failure<Code extends string> = { ok: false; error: Code; detail?: string; };

export type BeginResult = { ok: true; id: string; } | Failure<"no-folder" | "busy" | "failed">;
export type WriteResult = { ok: true; } | Failure<"session" | "path" | "data" | "failed">;
export type FinishResult = { ok: true; last: LastBackup; status: BackupStatus; } | Failure<"session" | "busy" | "failed">;

export type InspectResult =
    | { ok: true; id: string; manifest: BackupManifest; }
    | { ok: false; problem: "no-folder" | "none" | "unreadable"; }
    | { ok: false; problem: "newer"; formatVersion: number; }
    | { ok: false; problem: "damaged"; files: string[]; count: number; };

export type FolderResult = { ok: true; status: BackupStatus; } | Failure<"cancelled" | "inside-data" | "failed">;
export type RemoteResult = { ok: true; status: BackupStatus; } | { ok: false; problem: RemoteProblem; };
export type PullResult = { ok: boolean; git: GitOutcome; } | Failure<"no-folder" | "busy">;
export type CloneResult =
    | { ok: true; status: BackupStatus; }
    | { ok: false; problem: RemoteProblem; }
    | { ok: false; git: GitOutcome; }
    | Failure<"cancelled" | "not-empty" | "busy" | "failed">;
