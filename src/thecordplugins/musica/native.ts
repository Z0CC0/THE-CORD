/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Media keys for the Musica plugin, used when Spotify refuses Web API
 * commands (no Premium). One PowerShell process is started on the first
 * press and kept alive (script passed with -EncodedCommand): each line on its stdin is a virtual key code that
 * gets pressed and released with keybd_event. Windows only.
 */

import { ChildProcessWithoutNullStreams, spawn } from "child_process";
import { join } from "path";

/** Next track, previous track, play/pause: the only keys this file will ever press. */
const MEDIA_KEYS: ReadonlySet<unknown> = new Set([0xB0, 0xB1, 0xB3]);

// By absolute path, so a powershell.exe sitting earlier in PATH or in the working directory is never the one started.
const POWERSHELL = join(process.env.SystemRoot || "C:\\Windows", "System32", "WindowsPowerShell", "v1.0", "powershell.exe");

const SCRIPT = `
Add-Type -Name K -Namespace TheCord -MemberDefinition '[DllImport("user32.dll")] public static extern void keybd_event(byte b, byte s, uint f, UIntPtr e);'
while (($l = [Console]::In.ReadLine()) -ne $null) {
    $k = [byte]$l
    [TheCord.K]::keybd_event($k, 0, 1, [UIntPtr]::Zero)
    [TheCord.K]::keybd_event($k, 0, 3, [UIntPtr]::Zero)
}
`;

let host: ChildProcessWithoutNullStreams | null = null;

function getHost() {
    if (host) return host;

    const encoded = Buffer.from(SCRIPT, "utf16le").toString("base64");
    let child: ChildProcessWithoutNullStreams;
    try {
        child = spawn(POWERSHELL, ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded], {
            windowsHide: true
        });
    } catch {
        return null;
    }

    // Without these listeners a PowerShell that can't start or a broken pipe is an uncaught exception in the main process.
    const drop = () => { if (host === child) host = null; };
    child.on("error", drop);
    child.on("exit", drop);
    child.stdin?.on("error", drop);
    child.stderr?.resume();
    child.stdout?.resume();

    // no pid: the process never started, the "error" event is on its way
    if (!child.pid) return null;
    host = child;
    return child;
}

export function pressMediaKey(_: unknown, key: unknown) {
    if (process.platform !== "win32") return false;
    // The renderer is not trusted: any other virtual key (Win, letters, Enter) would let a script there type commands.
    if (!MEDIA_KEYS.has(key)) return false;

    const stdin = getHost()?.stdin;
    if (!stdin?.writable) return false;

    stdin.write(key + "\r\n");
    return true;
}
