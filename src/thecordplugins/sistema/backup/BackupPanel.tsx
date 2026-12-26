/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The backup panel in the plugin's settings: folder, repository address, last backup, buttons.
 * The options (automatic, what to include) are ordinary plugin options, listed right under it.
 *
 * Texts are English; the Lingua plugin translates them on screen. What the user or git wrote
 * (folder paths, addresses, git's messages) is put in <code>, which Lingua never touches.
 */

import { Button } from "@components/Button";
import ErrorBoundary from "@components/ErrorBoundary";
import { Flex } from "@components/Flex";
import { Heading } from "@components/Heading";
import { Paragraph } from "@components/Paragraph";
import { Text } from "@components/Text";
import { classNameFactory } from "@utils/css";
import { relaunch } from "@utils/native";
import { RenderModalProps } from "@vencord/discord-types";
import { Alerts, Modal, openModal, showToast, TextInput, useEffect, useState } from "@webpack/common";

import { onBackupDone, runBackup, type RunResult } from "./collect";
import { type BackupManifest, formatBytes } from "./format";
import { Native, nativeAvailable } from "./nativeShim";
import { remoteProblemText } from "./remote";
import { applyRestore, type RestoreSummary } from "./restore";
import type { BackupStatus, GitOutcome, InspectResult, LastBackup, RestoreSource } from "./types";

const cl = classNameFactory("tc-sistema-backup-");

const SAFE_ALL_THE_SAME = "The files in the folder are a complete backup all the same.";

function when(time: number | string): string {
    const date = new Date(time);
    return Number.isNaN(date.getTime()) ? "?" : date.toLocaleString();
}

/** What git did, in plain words; `detail` is what git itself printed. */
function gitWords(git: GitOutcome): { text: string; bad: boolean; detail?: string; } | null {
    if (!git.used) return null;

    if (git.problem === "missing")
        return { bad: true, text: `Git was not found on this PC, so nothing was recorded or sent. ${SAFE_ALL_THE_SAME}` };
    if (git.problem === "timeout")
        return { bad: true, text: `Git did not answer in time: it may be waiting for you to sign in. Open a terminal in the folder and run "git push" once. ${SAFE_ALL_THE_SAME}`, detail: git.detail };
    if (git.problem === "failed") {
        if (git.step === "push") return { bad: true, text: `Sending to the repository failed. ${SAFE_ALL_THE_SAME} This is what git said:`, detail: git.detail };
        if (git.step === "pull") return { bad: true, text: "Git could not get the latest version from the repository. Nothing was changed. This is what git said:", detail: git.detail };
        if (git.step === "clone") return { bad: true, text: "Git could not download the repository. This is what git said:", detail: git.detail };
        return { bad: true, text: `Git could not record the backup. ${SAFE_ALL_THE_SAME} This is what git said:`, detail: git.detail };
    }

    switch (git.pushed) {
        case "yes": return { bad: false, text: "Sent to the repository." };
        case "nothing": return { bad: false, text: "The repository already had everything." };
        case "off": return { bad: false, text: "Recorded in the repository on this PC, not sent: sending is switched off." };
        case "no-remote": return { bad: false, text: "Recorded in the repository on this PC. It has no address to send to yet." };
        default: return null;
    }
}

function GitLine({ git }: { git: GitOutcome; }) {
    const words = gitWords(git);
    if (!words) return null;
    return (
        <>
            <Paragraph className={words.bad ? cl("bad") : cl("muted")}>{words.text}</Paragraph>
            {words.detail && <code className={cl("code")}>{words.detail}</code>}
        </>
    );
}

function failureText(result: Extract<RunResult, { ok: false; }>): string {
    switch (result.error) {
        case "busy": return "Another backup or restore is still running. Try again in a moment.";
        case "no-folder": return "Choose the backup folder first.";
        default: return "The backup could not be written.";
    }
}

function alertWithDetail(title: string, text: string, detail?: string) {
    Alerts.show({
        title,
        body: (
            <div className={cl("alert")}>
                <Paragraph>{text}</Paragraph>
                {detail && <code className={cl("code")}>{detail}</code>}
            </div>
        ),
        confirmText: "OK"
    });
}

function LastBackupLines({ last }: { last: LastBackup | null; }) {
    if (!last) return <Paragraph className={cl("muted")}>No backup yet.</Paragraph>;
    if (!last.ok) {
        return (
            <>
                <Paragraph className={cl("bad")}>The last backup failed.</Paragraph>
                <span className={cl("value")}>{when(last.at)}</span>
                {last.error && <code className={cl("code")}>{last.error}</code>}
            </>
        );
    }
    return (
        <>
            <Flex gap="0.75em" flexWrap="wrap" alignItems="baseline">
                <span className={cl("value")}>{when(last.at)}</span>
                <span className={cl("muted")}>{`${last.files} files, ${formatBytes(last.bytes)}`}</span>
                {last.automatic && <span className={cl("muted")}>Automatic</span>}
            </Flex>
            {last.unchanged && <Paragraph className={cl("muted")}>Nothing had changed since the backup before it.</Paragraph>}
            {last.skipped > 0 && (
                <Paragraph className={cl("muted")}>{`${last.skipped} data entries were left out (too large, private or impossible to save). The list is in manifest.json.`}</Paragraph>
            )}
            <GitLine git={last.git} />
        </>
    );
}

// ---- restore

function Row({ label, value }: { label: string; value: string | number; }) {
    return (
        <div className={cl("info-row")}>
            <span className={cl("muted")}>{label}</span>
            <span className={cl("value")}>{String(value)}</span>
        </div>
    );
}

function RestoreBody({ manifest }: { manifest: BackupManifest; }) {
    const { counts, includes } = manifest;
    return (
        <div className={cl("alert")}>
            <Row label="Written on" value={when(manifest.createdAt)} />
            <Row label="THE CORD version" value={manifest.appVersion || "?"} />
            <Row label="Plugins with settings" value={counts.pluginsWithSettings} />
            <Row label="Plugins switched on" value={counts.pluginsEnabled} />
            <Row label="Data entries" value={counts.dataKeys} />
            <Row label="Theme files" value={counts.themeFiles} />
            {counts.logMessages > 0 && <Row label="Messages of Rivela's log" value={counts.logMessages} />}

            <Heading tag="h5" className={cl("subtitle")}>What will be replaced</Heading>
            <ul className={cl("list")}>
                <li>All the settings of THE CORD and of its plugins, and your QuickCSS.</li>
                <li>The data entries of the backup. Entries that are on this PC but not in the backup stay as they are.</li>
                <li>Theme files with the same name.</li>
                {counts.logMessages > 0 && <li>Rivela's messages are added to its log: none is deleted.</li>}
            </ul>

            <Paragraph>
                {includes.secrets
                    ? "This backup holds keys and passwords of other services: they replace the ones on this PC."
                    : "Keys and passwords of other services are not in this backup: the ones on this PC are kept."}
            </Paragraph>
            <Paragraph>A copy of what is replaced is saved first, so you can undo the restore.</Paragraph>
        </div>
    );
}

function inspectProblem(result: Extract<InspectResult, { ok: false; }>, source: RestoreSource) {
    const title = "Restore";
    switch (result.problem) {
        case "no-folder":
            return alertWithDetail(title, "Choose the backup folder first.");
        case "none":
            return alertWithDetail(title, source === "safety" ? "There is no saved copy to go back to." : "There is no backup in this folder.");
        case "unreadable":
            return alertWithDetail(title, "The list of files of the backup (manifest.json) cannot be read. Nothing was changed.");
        case "newer":
            return alertWithDetail(title, "This backup was written by a newer version of THE CORD. Update THE CORD first, then restore. Nothing was changed.");
        case "damaged":
            return alertWithDetail(title, "Some files of the backup are missing or were changed after it was written, so it was not restored. Nothing was changed.", result.files.join("\n"));
    }
}

function askRestart(summary: RestoreSummary) {
    const failed = summary.failed.map(f => `${f.file}: ${f.reason}`).join("\n");
    Alerts.show({
        title: failed ? "Restored, but some entries could not be put back" : "Restore complete",
        body: (
            <div className={cl("alert")}>
                <Row label="Data entries" value={summary.dataKeys} />
                <Row label="Theme files" value={summary.themeFiles} />
                {summary.logMessages > 0 && <Row label="Messages of Rivela's log" value={summary.logMessages} />}
                {summary.secretsKept > 0 && <Row label="Keys and passwords kept from this PC" value={summary.secretsKept} />}
                {failed && <code className={cl("code")}>{failed}</code>}
                <Paragraph>Restart Discord now: until then the running plugins can write their old data over what was restored.</Paragraph>
            </div>
        ),
        confirmText: "Restart now",
        cancelText: "Later",
        onConfirm: relaunch
    });
}

/** Check the backup, show what it holds and what it replaces, and restore it if the user confirms. */
async function startRestore(source: RestoreSource, onDone: () => void) {
    const inspected = await Native.backupInspect(source);
    if (!inspected.ok) return inspectProblem(inspected, source);

    Alerts.show({
        title: source === "safety" ? "Go back to the copy saved before the last restore?" : "Restore this backup?",
        body: <RestoreBody manifest={inspected.manifest} />,
        confirmText: "Restore",
        cancelText: "Cancel",
        onConfirm: async () => {
            showToast({ text: "Restoring...", variant: "default" });
            try {
                askRestart(await applyRestore(inspected.id, inspected.manifest));
            } catch (error) {
                alertWithDetail("Restore failed", "The restore stopped before it was complete.", error instanceof Error ? error.message : String(error));
            } finally {
                onDone();
            }
        }
    });
}

function CloneModal({ props, onCloned }: { props: RenderModalProps; onCloned: (status: BackupStatus) => void; }) {
    const [address, setAddress] = useState("");
    const [problem, setProblem] = useState<string | null>(null);
    const [detail, setDetail] = useState<string | null>(null);
    const [working, setWorking] = useState(false);

    const download = async () => {
        if (working) return;
        setWorking(true);
        setProblem(null);
        setDetail(null);
        try {
            const result = await Native.backupClone(address.trim());
            if (result.ok) {
                onCloned(result.status);
                props.onClose();
            } else if ("problem" in result) {
                setProblem(remoteProblemText(result.problem));
            } else if ("git" in result) {
                const words = gitWords(result.git);
                setProblem(words?.text ?? "Git could not download the repository.");
                setDetail(words?.detail ?? null);
            } else if (result.error === "not-empty") {
                setProblem("That folder already has files in it. Choose an empty folder.");
            } else if (result.error === "busy") {
                setProblem("Another backup or restore is still running. Try again in a moment.");
            } else if (result.error === "failed") {
                setProblem(result.detail === "inside-data"
                    ? "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one."
                    : "The repository could not be downloaded.");
                if (result.detail && result.detail !== "inside-data") setDetail(result.detail);
            }
        } finally {
            setWorking(false);
        }
    };

    return (
        <Modal
            {...props}
            size="sm"
            title="Restore from a git address"
            actions={[
                { text: "Cancel", variant: "secondary", onClick: props.onClose },
                { text: "Choose folder and download", variant: "primary", disabled: working || !address.trim(), onClick: download }
            ]}
        >
            <div className={cl("alert")}>
                <Paragraph>Type the address of the repository that holds your backup. Next you choose an empty folder: the repository is downloaded there and that folder becomes your backup folder.</Paragraph>
                <TextInput value={address} onChange={setAddress} placeholder="https://github.com/you/your-backup.git" />
                {working && <Paragraph className={cl("muted")}>Downloading the repository...</Paragraph>}
                {problem && <Paragraph className={cl("bad")}>{problem}</Paragraph>}
                {detail && <code className={cl("code")}>{detail}</code>}
            </div>
        </Modal>
    );
}

// ---- the panel

function Panel() {
    const [status, setStatus] = useState<BackupStatus | null>(null);
    const [working, setWorking] = useState<string | null>(null);
    const [address, setAddress] = useState("");
    const [addressProblem, setAddressProblem] = useState<string | null>(null);

    const refresh = () => Native.backupGetStatus().then(setStatus).catch(() => { });

    useEffect(() => {
        let alive = true;
        void Native.backupGetStatus().then(s => {
            if (!alive) return;
            setStatus(s);
            setAddress(s.remote ?? s.origin ?? "");
        }).catch(() => { });
        // an automatic backup can end while the panel is open
        const off = onBackupDone(() => { if (alive) void refresh(); });
        return () => {
            alive = false;
            off();
        };
    }, []);

    if (!status) return <Paragraph className={cl("muted")}>Loading...</Paragraph>;

    /** Run one job at a time, with its name shown while it runs. */
    const job = async (label: string, run: () => Promise<void>) => {
        if (working) return;
        setWorking(label);
        try {
            await run();
        } catch (error) {
            alertWithDetail("Backup", "Something went wrong.", error instanceof Error ? error.message : String(error));
        } finally {
            setWorking(null);
            void refresh();
        }
    };

    const chooseFolder = () => job("Waiting for you to choose a folder...", async () => {
        const result = await Native.backupChooseFolder();
        if (result.ok) {
            setStatus(result.status);
            if (!address) setAddress(result.status.remote ?? result.status.origin ?? "");
        } else if (result.error === "inside-data") {
            alertWithDetail("Backup", "That folder is inside THE CORD's own data folder, which a reinstall can wipe. Choose another one.");
        } else if (result.error === "failed") {
            alertWithDetail("Backup", "The folder could not be used.", result.detail);
        }
    });

    const saveAddress = () => job("Saving the address...", async () => {
        const result = await Native.backupSetRemote(address.trim());
        if (!result.ok) return setAddressProblem(remoteProblemText(result.problem));
        setAddressProblem(null);
        setStatus(result.status);
        showToast({ text: address.trim() ? "Address saved." : "Address removed.", variant: "success" });
    });

    const backUpNow = () => job("Backing up...", async () => {
        const result = await runBackup("manual");
        if (!result.ok) return alertWithDetail("Backup", failureText(result), result.detail);
        setStatus(result.status);
        const words = gitWords(result.last.git);
        showToast(words?.bad
            ? { text: "The backup is in the folder, but git had a problem: see the panel.", variant: "critical" }
            : { text: result.last.unchanged ? "Nothing had changed since the last backup." : "Backup done.", variant: "success" });
    });

    const restore = (source: RestoreSource) => job("Checking the backup...", () => startRestore(source, () => void refresh()));

    const pullAndRestore = () => job("Asking git for the latest version...", async () => {
        const result = await Native.backupPull();
        if ("error" in result) return alertWithDetail("Restore", result.error === "busy" ? "Another backup or restore is still running. Try again in a moment." : "Choose the backup folder first.");
        if (!result.ok) {
            const words = gitWords(result.git);
            return alertWithDetail("Restore", words?.text ?? "Git could not get the latest version from the repository.", words?.detail);
        }
        await startRestore("folder", () => void refresh());
    });

    const cloneAndRestore = () => openModal(props => (
        <CloneModal props={props} onCloned={cloned => {
            setStatus(cloned);
            setAddress(cloned.remote ?? "");
            void startRestore("folder", () => void refresh());
        }} />
    ));

    const hasFolder = !!status.folder;
    const usesGit = status.isRepo || !!status.remote;

    return (
        <section className={cl("panel")}>
            <Heading tag="h4">Backup</Heading>
            <Paragraph>
                Saves which plugins are on, every option, your QuickCSS, your theme files and the plugins' data (GIF folders and the like) in a folder you choose, and in a git repository if you want. After reinstalling you choose that folder again, or download the repository, and restore.
            </Paragraph>

            <div className={cl("block")}>
                <Text weight="semibold">Folder</Text>
                {hasFolder
                    ? <code className={cl("code")}>{status.folder}</code>
                    : <Paragraph className={cl("muted")}>No folder chosen yet. Nothing is backed up until you choose one.</Paragraph>}
                <Flex gap="0.5em" flexWrap="wrap">
                    <Button size="small" disabled={!!working} onClick={chooseFolder}>Choose folder</Button>
                    {hasFolder && <Button size="small" variant="secondary" onClick={() => void Native.backupOpenFolder()}>Open folder</Button>}
                    {hasFolder && (
                        <Button size="small" variant="secondary" disabled={!!working} onClick={() => job("Saving...", async () => setStatus(await Native.backupForgetFolder()))}>
                            Stop using this folder
                        </Button>
                    )}
                </Flex>
            </div>

            <div className={cl("block")}>
                <Text weight="semibold">Git repository (optional)</Text>
                <Flex gap="0.5em" alignItems="center">
                    <div className={cl("grow")}>
                        <TextInput value={address} onChange={setAddress} placeholder="https://github.com/you/your-backup.git" />
                    </div>
                    <Button size="small" disabled={!!working} onClick={saveAddress}>Save address</Button>
                </Flex>
                {addressProblem && <Paragraph className={cl("bad")}>{addressProblem}</Paragraph>}
                <Paragraph className={cl("muted")}>
                    Use a private repository: a public one would show your settings to anyone. Signing in is done by git itself, with what is already set up on this PC: THE CORD never asks for a password.
                </Paragraph>
                {!status.gitFound && (
                    <Paragraph className={cl("bad")}>Git was not found on this PC. Install it from git-scm.com to use a repository. The folder works without it.</Paragraph>
                )}
                {status.isRepo && <Paragraph className={cl("muted")}>This folder is a git repository.</Paragraph>}
            </div>

            <div className={cl("block")}>
                <Text weight="semibold">Last backup</Text>
                <LastBackupLines last={status.last} />
            </div>

            <Flex gap="0.5em" flexWrap="wrap">
                <Button size="small" disabled={!!working || !hasFolder} onClick={backUpNow}>Back up now</Button>
                <Button size="small" variant="secondary" disabled={!!working || !status.hasBackup} onClick={() => restore("folder")}>Restore from the folder</Button>
                {usesGit && hasFolder && (
                    <Button size="small" variant="secondary" disabled={!!working || !status.isRepo} onClick={pullAndRestore}>Pull and restore</Button>
                )}
                <Button size="small" variant="secondary" disabled={!!working} onClick={cloneAndRestore}>Restore from a git address</Button>
                {status.safetyAt !== null && (
                    <Button size="small" variant="secondary" disabled={!!working} onClick={() => restore("safety")}>Undo the last restore</Button>
                )}
            </Flex>
            {working && <Paragraph className={cl("muted")}>{working}</Paragraph>}
        </section>
    );
}

function Unavailable() {
    return <Paragraph>The backup writes files and runs git, so it only works in the desktop app.</Paragraph>;
}

export const BackupPanel = ErrorBoundary.wrap(() => nativeAvailable() ? <Panel /> : <Unavailable />, { noop: true });
