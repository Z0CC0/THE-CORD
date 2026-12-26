/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Main process only (imported by native.ts): the git commands of the backup.
 *
 * Git is run with execFile and an argument array, never through a shell. Addresses reach this
 * file already checked by remote.ts (native.ts checks every one that comes from the renderer
 * or from the state file), and still go after "--" where git allows it.
 * Signing in is left to the user's git (credential manager, SSH keys): no password or token is
 * ever asked for, stored or passed here.
 */

import { execFile } from "node:child_process";
import { stat } from "node:fs/promises";
import path from "node:path";

import { BACKUP_DIR_NAME } from "./format";
import type { GitOutcome, GitStep } from "./types";

const LOCAL_TIMEOUT = 60_000;
const NETWORK_TIMEOUT = 180_000;
const CLONE_TIMEOUT = 600_000;

interface Run {
    ok: boolean;
    code: number | null;
    stdout: string;
    stderr: string;
    missing: boolean;
    timedOut: boolean;
}

function run(cwd: string, args: string[], timeout: number, interactive: boolean): Promise<Run> {
    return new Promise(resolve => {
        const env: NodeJS.ProcessEnv = { ...process.env, GIT_TERMINAL_PROMPT: "0" };
        // an automatic backup must not open a sign-in window out of nowhere
        if (!interactive) env.GCM_INTERACTIVE = "never";

        execFile("git", args, { cwd, env, timeout, windowsHide: true, maxBuffer: 8 * 1024 * 1024, encoding: "utf8" }, (error, stdout, stderr) => {
            const err = error as (NodeJS.ErrnoException & { killed?: boolean; code?: string | number; }) | null;
            resolve({
                ok: !err,
                code: err ? (typeof err.code === "number" ? err.code : null) : 0,
                stdout: String(stdout ?? ""),
                stderr: String(stderr ?? ""),
                missing: err?.code === "ENOENT",
                timedOut: !!err?.killed
            });
        });
    });
}

/** The end of what git printed: its error is in the last lines. */
function words(result: Run): string {
    const text = (result.stderr.trim() || result.stdout.trim()).replace(/\r/g, "");
    const lines = text.split("\n").map(l => l.trimEnd()).filter(Boolean);
    // the "hint:" lines are advice for someone at a terminal; the error itself is in the others
    const errors = lines.filter(l => !l.startsWith("hint:"));
    return (errors.length ? errors : lines).slice(-8).join("\n").slice(-700);
}

function failure(outcome: GitOutcome, step: GitStep, result: Run): GitOutcome {
    return {
        ...outcome,
        step,
        problem: result.missing ? "missing" : result.timedOut ? "timeout" : "failed",
        detail: result.missing ? undefined : words(result)
    };
}

export async function isRepo(folder: string): Promise<boolean> {
    // the folder itself, not a parent: a backup folder inside someone's bigger repository is not one
    return stat(path.join(folder, ".git")).then(() => true, () => false);
}

let gitFound: boolean | undefined;

export async function hasGit(): Promise<boolean> {
    if (gitFound === undefined || gitFound === false)
        gitFound = (await run(process.cwd(), ["--version"], LOCAL_TIMEOUT, false)).ok;
    return gitFound;
}

export async function originOf(folder: string): Promise<string | null> {
    if (!await isRepo(folder)) return null;
    const result = await run(folder, ["remote", "get-url", "origin"], LOCAL_TIMEOUT, false);
    return result.ok ? result.stdout.trim() || null : null;
}

/**
 * After the files are written: make the folder a repository if an address was given, record
 * the backup as a commit, send it if asked.
 */
export async function syncRepo(folder: string, options: { remote: string | null; push: boolean; message: string; interactive: boolean; skipPushIfNoCommit: boolean; }): Promise<GitOutcome> {
    const outcome: GitOutcome = { used: false, committed: false, pushed: "no", problem: null };
    let repo = await isRepo(folder);
    if (!repo && !options.remote) return outcome;
    outcome.used = true;

    const local = (args: string[]) => run(folder, args, LOCAL_TIMEOUT, false);

    if (!repo) {
        const init = await local(["init"]);
        if (!init.ok) return failure(outcome, "init", init);
        repo = true;
    }

    const current = await local(["remote", "get-url", "origin"]);
    if (current.missing) return failure(outcome, "remote", current);
    let origin = current.ok ? current.stdout.trim() : "";
    if (options.remote && options.remote !== origin) {
        const set = await local(origin ? ["remote", "set-url", "--", "origin", options.remote] : ["remote", "add", "--", "origin", options.remote]);
        if (!set.ok) return failure(outcome, "remote", set);
        origin = options.remote;
    }

    const add = await local(["add", "--all", "--", BACKUP_DIR_NAME]);
    if (!add.ok) return failure(outcome, "add", add);

    // exit code 1: something is staged under the backup folder
    const staged = await local(["diff", "--cached", "--quiet", "--", BACKUP_DIR_NAME]);
    if (!staged.ok && staged.code !== 1) return failure(outcome, "commit", staged);
    if (!staged.ok) {
        // a PC where git was never told a name: commit as the app rather than fail
        const identity: string[] = [];
        if (!(await local(["config", "user.name"])).stdout.trim()) identity.push("-c", "user.name=THE CORD");
        if (!(await local(["config", "user.email"])).stdout.trim()) identity.push("-c", "user.email=the-cord@localhost");

        const commit = await local([...identity, "commit", "--message", options.message, "--", BACKUP_DIR_NAME]);
        if (!commit.ok) return failure(outcome, "commit", commit);
        outcome.committed = true;
    }

    if (!options.push) return { ...outcome, pushed: "off" };
    if (!origin) return { ...outcome, pushed: "no-remote" };
    if (!outcome.committed && options.skipPushIfNoCommit) return { ...outcome, pushed: "nothing" };

    // a repository with no commit at all has nothing to send
    if (!(await local(["rev-parse", "--verify", "--quiet", "HEAD"])).ok) return { ...outcome, pushed: "nothing" };

    const push = await run(folder, ["push", "--set-upstream", "origin", "HEAD"], NETWORK_TIMEOUT, options.interactive);
    if (!push.ok) return failure(outcome, "push", push);
    return { ...outcome, pushed: outcome.committed || !/up.to.date/i.test(push.stderr + push.stdout) ? "yes" : "nothing" };
}

/** Bring the folder up to the repository, only if that needs no merge. */
export async function pullRepo(folder: string, interactive: boolean): Promise<GitOutcome> {
    const outcome: GitOutcome = { used: true, committed: false, pushed: "no", problem: null };
    if (!await isRepo(folder)) return { ...outcome, step: "pull", problem: "failed", detail: "This folder is not a git repository." };

    let pull = await run(folder, ["pull", "--ff-only"], NETWORK_TIMEOUT, interactive);
    if (!pull.ok && !pull.missing && !pull.timedOut && /no tracking information|no upstream/i.test(pull.stderr)) {
        // a repository we made ourselves whose first push never went through
        const branch = (await run(folder, ["symbolic-ref", "--short", "HEAD"], LOCAL_TIMEOUT, false)).stdout.trim();
        if (/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(branch))
            pull = await run(folder, ["pull", "--ff-only", "origin", branch], NETWORK_TIMEOUT, interactive);
    }
    return pull.ok ? outcome : failure(outcome, "pull", pull);
}

/** Download the repository into `target`, a folder that does not exist yet or is empty. */
export async function cloneRepo(url: string, target: string, interactive: boolean): Promise<GitOutcome> {
    const outcome: GitOutcome = { used: true, committed: false, pushed: "no", problem: null };
    const clone = await run(path.dirname(target), ["clone", "--", url, target], CLONE_TIMEOUT, interactive);
    return clone.ok ? outcome : failure(outcome, "clone", clone);
}
