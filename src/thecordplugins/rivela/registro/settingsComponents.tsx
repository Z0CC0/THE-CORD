/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Testcord's MessageLoggerTestcord (src/testcordplugins/messageLoggerTestcord/settingsComponents.tsx, GPL-3.0-or-later). Changes: no logs folder picker (Testcord never read that folder), toasts through ./utils, "Open saved attachments folder" also works with the folder left empty (it opens the default one).

import { Button } from "@components/Button";
import ErrorBoundary from "@components/ErrorBoundary";

import { settings } from "../settings";
import { getAllLogs } from "./db";
import { Native } from "./nativeShim";
import { ensureDefaultDir } from "./saveImage";
import { showToast, Toasts } from "./utils";

export function ChooseDirButton({ dirKind, label }: { dirKind: "imageCacheDir"; label: string; }) {
    return (
        <Button
            onClick={async () => {
                try {
                    const dir = await Native.chooseDir(dirKind);
                    if (dir) {
                        settings.store[dirKind] = dir;
                        showToast(`${label} set to ${dir}`, Toasts.Type.SUCCESS);
                    }
                } catch (e) {
                    if (e instanceof Error && e.message !== "No directory selected.")
                        showToast(e.message, Toasts.Type.FAILURE);
                }
            }}
        >
            Choose folder...
        </Button>
    );
}

export function OpenAttachmentsFolderButton() {
    // THE CORD: also with the folder left empty, which means the default one in THE CORD's data folder
    const disabled = IS_WEB;
    return (
        <Button
            disabled={disabled}
            onClick={() => void ensureDefaultDir().then(dir => { if (dir) void Native.showItemInFolder(dir); })}
        >
            Open saved attachments folder
        </Button>
    );
}

export function SaveLogsBackupButton() {
    return (
        <Button
            disabled={IS_WEB}
            onClick={async () => {
                try {
                    const logs = await getAllLogs();
                    const date = new Date().toISOString().slice(0, 10);
                    const filePath = await Native.pickSavePath(`message-logger-testcord-${date}.json`);
                    if (!filePath) return;
                    const result = await Native.writeFileAt(filePath, JSON.stringify({
                        format: "MessageLoggerTestcord",
                        version: 1,
                        exportedAt: new Date().toISOString(),
                        messages: logs
                    }));
                    if (result.success) showToast(`Saved ${logs.length} logs to disk.`, Toasts.Type.SUCCESS);
                    else showToast(result.error ?? "Failed to save logs.", Toasts.Type.FAILURE);
                } catch (e) {
                    if (e instanceof Error && e.message !== "No save location selected.")
                        showToast(e.message, Toasts.Type.FAILURE);
                }
            }}
        >
            Save logs backup to disk...
        </Button>
    );
}

export const SafeChooseImageCacheDir = ErrorBoundary.wrap(() => <ChooseDirButton dirKind="imageCacheDir" label="Attachment folder" />, { noop: true });
export const SafeOpenAttachmentsFolder = ErrorBoundary.wrap(OpenAttachmentsFolderButton, { noop: true });
export const SafeSaveLogsBackup = ErrorBoundary.wrap(SaveLogsBackupButton, { noop: true });
