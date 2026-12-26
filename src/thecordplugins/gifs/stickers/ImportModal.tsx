/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The window of the sticker import, written for THE CORD. Stickers are dragged here from WhatsApp Desktop
// (WhatsApp hands them over as files with no extension, so files are told apart by their bytes, not their
// name) or picked from disk. The channel shown is where they get sent once: everyone there sees them.

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import { Button } from "@components/Button";
import { Channel, RenderModalProps } from "@vencord/discord-types";
import { ChannelStore, Menu, Modal, openModal, Select, SelectedChannelStore, TextInput, useState } from "@webpack/common";
import type { DragEvent } from "react";

import { ImportReport,importStickers } from "./importer";

const SIZES = [
    { value: 160, label: "Small (160 px)" },
    { value: 256, label: "Medium (256 px)" },
    { value: 512, label: "Large (512 px, as on WhatsApp)" }
];

function channelLabel(channel: Channel | undefined) {
    if (!channel) return null;
    if (channel.guild_id) return `#${channel.name}`;
    return channel.name || "this DM";
}

function ImportModal({ rootProps, channelId }: { rootProps: RenderModalProps; channelId: string; }) {
    const channel = ChannelStore.getChannel(channelId);
    const [files, setFiles] = useState<File[]>([]);
    const [folder, setFolder] = useState("WhatsApp");
    const [size, setSize] = useState(256);
    const [busy, setBusy] = useState(false);
    const [progress, setProgress] = useState("");
    const [report, setReport] = useState<ImportReport | null>(null);
    const [over, setOver] = useState(false);

    const add = (list: FileList | null) => {
        if (!list?.length) return;
        setFiles(current => [...current, ...[...list].filter(f => !current.some(c => c.name === f.name && c.size === f.size))]);
        setReport(null);
    };

    const pick = () => {
        const input = document.createElement("input");
        input.type = "file";
        input.multiple = true;
        input.onchange = () => add(input.files);
        input.click();
    };

    async function run() {
        setBusy(true);
        setReport(null);
        try {
            setReport(await importStickers(files, channelId, folder.trim() || "WhatsApp", size, setProgress));
            setFiles([]);
        } finally {
            setBusy(false);
            setProgress("");
        }
    }

    const drop = {
        onDragOver(e: DragEvent) { e.preventDefault(); setOver(true); },
        onDragLeave() { setOver(false); },
        onDrop(e: DragEvent) { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }
    };

    return (
        <Modal
            {...rootProps}
            size="md"
            title="Import stickers"
            subtitle="Drag stickers here from WhatsApp Desktop, or choose image files. They become GIFs in a folder of the GIF picker."
            actions={[{ text: "Close", variant: "secondary", onClick: rootProps.onClose }]}
        >
            <div className="tc-gifs-stickers-root">
                <div className={`tc-gifs-stickers-drop ${over ? "tc-gifs-stickers-over" : ""}`} {...drop}>
                    <span>{files.length ? `${files.length} files ready` : "Drop stickers here"}</span>
                    <Button size="small" variant="secondary" onClick={pick} disabled={busy}>Choose files</Button>
                    {files.length > 0 && !busy && <Button size="small" variant="secondary" onClick={() => setFiles([])}>Clear</Button>}
                </div>

                <div className="tc-gifs-stickers-fields">
                    <label>
                        <span className="tc-gifs-stickers-note">Folder</span>
                        <TextInput value={folder} onChange={setFolder} />
                    </label>
                    <label>
                        <span className="tc-gifs-stickers-note">Size</span>
                        <Select
                            options={SIZES}
                            isSelected={v => v === size}
                            select={v => setSize(v)}
                            serialize={String}
                        />
                    </label>
                </div>

                <div className="tc-gifs-stickers-warning">
                    <span>{`They are sent once in ${channelLabel(channel) ?? "the open channel"}, and everyone there sees them. A GIF in a folder needs a link, this is how it gets one: use a channel only you can see, like one in a server of your own.`}</span>
                </div>

                <div className="tc-gifs-stickers-actions">
                    <Button disabled={busy || !files.length || !channel} onClick={() => void run()}>Import</Button>
                    {progress && <span className="tc-gifs-stickers-note">{progress}</span>}
                </div>

                {report && (
                    <div className="tc-gifs-stickers-report">
                        <span>{`Added ${report.added}, already imported ${report.skipped}, failed ${report.failed.length}`}</span>
                        {report.failed.length > 0 && (
                            <ul className="tc-gifs-stickers-markup-failed">
                                {report.failed.slice(0, 20).map(line => <li key={line}>{line}</li>)}
                            </ul>
                        )}
                    </div>
                )}
            </div>
        </Modal>
    );
}

export function openStickerImport(channelId = SelectedChannelStore.getChannelId()) {
    openModal(props => <ImportModal rootProps={props} channelId={channelId} />);
}

/** The entry in the settings page. */
export function StickerImportButton() {
    return <Button onClick={() => openStickerImport()}>Import stickers</Button>;
}

/** "Import stickers here" in the channel menu: the channel you right click is where they get sent. */
export const stickerChannelMenuPatch: NavContextMenuPatchCallback = (children, { channel }: { channel?: Channel; }) => {
    if (!channel?.id) return;
    children.push(<Menu.MenuItem id="tc-gifs-import-stickers" label="Import stickers here" action={() => openStickerImport(channel.id)} />);
};
