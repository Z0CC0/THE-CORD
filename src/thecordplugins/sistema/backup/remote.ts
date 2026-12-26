/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The address of the git repository is typed by the user and ends up as an argument of git.
 * Two shapes are accepted, https://host/path and git@host:path; everything else is refused:
 * other transports (ext::, file://, ssh://, http://, local paths), anything git could read as
 * an option (a leading "-"), spaces and control characters, and addresses that carry a user
 * name, password or token (git's own sign-in is used, we never hold one).
 *
 * Pure: no engine, Electron or Node imports (the test script loads it on its own).
 */

export type RemoteProblem = "empty" | "long" | "dash" | "spaces" | "scheme" | "credentials" | "host" | "path";

export type RemoteCheck =
    | { ok: true; url: string; kind: "https" | "ssh"; }
    | { ok: false; problem: RemoteProblem; };

const HOST = /^[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?$/;
const SSH = /^git@([^:@/\\]+):(.+)$/;
const PATH_CHARS = /^[A-Za-z0-9._~/+-]+$/;

function isGoodPath(path: string): boolean {
    return PATH_CHARS.test(path)
        && !path.startsWith("-")
        && !path.split("/").includes("..")
        && /[A-Za-z0-9]/.test(path);
}

export function checkRemote(input: unknown): RemoteCheck {
    if (typeof input !== "string") return { ok: false, problem: "empty" };
    const url = input.trim();
    if (!url) return { ok: false, problem: "empty" };
    if (url.length > 512) return { ok: false, problem: "long" };
    if (url.startsWith("-")) return { ok: false, problem: "dash" };
    // oxlint-disable-next-line no-control-regex
    if (/[\s\u0000-\u001f\u007f]/.test(url)) return { ok: false, problem: "spaces" };

    if (/^https:\/\//i.test(url)) {
        let parsed: URL;
        try {
            parsed = new URL(url);
        } catch {
            return { ok: false, problem: "host" };
        }
        if (parsed.protocol !== "https:") return { ok: false, problem: "scheme" };
        // the raw text too: URL() hides an empty "user@" part and skips extra slashes before the server name
        const authority = url.slice(8).split("/")[0];
        if (parsed.username || parsed.password || authority.includes("@"))
            return { ok: false, problem: "credentials" };
        if (!HOST.test(parsed.hostname) || authority.replace(/:\d+$/, "").toLowerCase() !== parsed.hostname.toLowerCase())
            return { ok: false, problem: "host" };
        if (parsed.search || parsed.hash || url.includes("?") || url.includes("#")) return { ok: false, problem: "path" };

        const rawPath = url.slice(8).split("/").slice(1).join("/");
        if (!rawPath || !isGoodPath(rawPath)) return { ok: false, problem: "path" };
        return { ok: true, url, kind: "https" };
    }

    const ssh = SSH.exec(url);
    if (ssh) {
        if (!HOST.test(ssh[1])) return { ok: false, problem: "host" };
        if (!isGoodPath(ssh[2])) return { ok: false, problem: "path" };
        return { ok: true, url, kind: "ssh" };
    }

    return { ok: false, problem: "scheme" };
}

/** English, shown as it is: the Lingua plugin translates it on screen. */
export function remoteProblemText(problem: RemoteProblem): string {
    switch (problem) {
        case "empty": return "Type the address of the repository first.";
        case "long": return "The address is too long.";
        case "dash": return "The address cannot start with a dash.";
        case "spaces": return "The address cannot contain spaces.";
        case "scheme": return "Only addresses that start with https:// or look like git@host:path are accepted.";
        case "credentials": return "The address contains a user name, password or token: remove it. Git signs in by itself, with what is already set up on this PC.";
        case "host": return "The server name in the address is not valid.";
        case "path": return "The part of the address after the server name is not valid.";
    }
}

/** A folder name for a clone, from the last part of the address: "you/my-backup.git" -> "my-backup". */
export function repoFolderName(url: string): string {
    const last = url.replace(/\/+$/, "").split(/[/:]/).pop() ?? "";
    const name = last.replace(/\.git$/i, "").replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^[.-]+/, "").slice(0, 60);
    return name || "the-cord-backup-repo";
}
