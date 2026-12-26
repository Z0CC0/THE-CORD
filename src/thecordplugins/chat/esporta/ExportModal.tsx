/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Testcord's Exporter by sirphantom89 (src/testcordplugins/exporter/index.tsx, GPL-3.0-or-later).
// Changes: messages only (the member list and the "both" tab are gone: they saved bios, roles and dates of
// everyone in a server, which downloading a chat doesn't need); the switches are the options of the plugin,
// so the builders and the window can't disagree; the job runs in ./job.ts; the chat you opened it from is
// added to the list and selected; chat names sit in a class with "markup" in it, so Lingua leaves them alone.

import { ChatBarButton, ChatBarButtonFactory } from "@api/ChatButtons";
import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
import { Button } from "@components/Button";
import { FormSwitch } from "@components/FormSwitch";
import { openModal } from "@utils/modal";
import { Channel, RenderModalProps } from "@vencord/discord-types";
import { ChannelStore, Menu, Modal, React, ScrollerThin, Select, SelectedChannelStore, TextInput, useEffect, useMemo, useReducer, UserStore, useState } from "@webpack/common";

import { settings } from "../settings";
import { ExportFormat } from "./formats";
import { canSaveAgain, ExportChannel, getPhase, getProgress, isExporting, saveAgain, startExport, stopExport, subscribe } from "./job";

const FORMATS: Array<{ key: ExportFormat; label: string; }> = [
    { key: "html", label: "HTML: a page like Discord" },
    { key: "txt", label: "TXT: plain text" },
    { key: "md", label: "MD: Markdown" },
    { key: "json", label: "JSON: structured data" },
    { key: "jsonl", label: "JSONL: one message per line" },
    { key: "csv", label: "CSV: spreadsheet" },
    { key: "xml", label: "XML" },
    { key: "yaml", label: "YAML" },
    { key: "bbcode", label: "BBCode: forum tags" }
];

export function ExportIcon({ width = 20, height = 20, className }: { width?: number | string; height?: number | string; className?: string; }) {
    return (
        <svg aria-hidden="true" role="img" width={width} height={height} viewBox="0 0 24 24" fill="none" className={className}>
            <path fill="currentColor" d="M12 3a1 1 0 0 1 1 1v8.59l2.3-2.29a1 1 0 1 1 1.4 1.41l-4 3.99a1 1 0 0 1-1.4 0l-4-3.99a1 1 0 0 1 1.4-1.41L11 12.59V4a1 1 0 0 1 1-1Z" />
            <path fill="currentColor" d="M5 17a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z" />
        </svg>
    );
}

/** Category, directory, forum, media channel: they hold no messages of their own, asking for them could only fail. */
const NO_MESSAGES = [4, 14, 15, 16];

function nameOf(channel: Channel): string {
    if (channel.guild_id) return `#${channel.name}`;
    if (channel.name) return channel.name;
    const people = (channel.recipients ?? []).map(id => {
        const user = UserStore.getUser(id);
        return user?.globalName ?? user?.username ?? id;
    });
    return people.join(", ") || `DM ${channel.id.slice(-4)}`;
}

function listChannels(openedFrom?: string): ExportChannel[] {
    const raw: any = ChannelStore.getSortedPrivateChannels?.() ?? [];
    const list: ExportChannel[] = (Array.isArray(raw) ? raw : Object.values(raw))
        .filter((c: any) => c.type === 1 || c.type === 3)
        .map((c: any) => ({ id: c.id, name: nameOf(c) }));

    for (const id of [openedFrom, SelectedChannelStore.getChannelId()]) {
        const channel = id ? ChannelStore.getChannel(id) : null;
        if (channel && !NO_MESSAGES.includes(channel.type) && !list.some(c => c.id === channel.id)) list.unshift({ id: channel.id, name: nameOf(channel) });
    }
    return list;
}

export function ExportModal({ rootProps, channelId }: { rootProps: RenderModalProps; channelId?: string; }) {
    const [, redraw] = useReducer((n: number) => n + 1, 0);
    useEffect(() => subscribe(redraw), []);

    const options = settings.use(["exportFormat", "exportIcons", "exportMedia", "exportEmbeds", "exportReactions", "exportDeleted", "exportLoadedOnly"]);
    const channels = useMemo(() => listChannels(channelId), [channelId]);
    const [selected, setSelected] = useState(() => new Set([channelId ?? SelectedChannelStore.getChannelId()].filter(id => channels.some(c => c.id === id))));
    const [search, setSearch] = useState("");

    const query = search.trim().toLowerCase();
    const shown = query ? channels.filter(c => c.name.toLowerCase().includes(query)) : channels;
    const exporting = isExporting();
    const phase = getPhase();
    const progress = getProgress();

    function toggle(id: string) {
        const next = new Set(selected);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setSelected(next);
    }

    return (
        <Modal
            {...rootProps}
            size="md"
            title="Download chats"
            subtitle="One file per chat, you choose where to save it. A long chat takes a while: you can close this window and keep using Discord."
            actions={[{ text: "Close", variant: "secondary", onClick: rootProps.onClose }]}
        >
            <div className="tc-chat-export-root">
                <TextInput value={search} onChange={setSearch} placeholder="Search" />

                <ScrollerThin className="tc-chat-export-markup-list">
                    {shown.map(channel => (
                        <button
                            key={channel.id}
                            type="button"
                            aria-pressed={selected.has(channel.id)}
                            className={`tc-chat-export-row ${selected.has(channel.id) ? "tc-chat-export-row-on" : ""}`}
                            onClick={() => toggle(channel.id)}
                        >
                            <span>{channel.name}</span>
                            {selected.has(channel.id) && <span>✓</span>}
                        </button>
                    ))}
                </ScrollerThin>

                <Select
                    options={FORMATS.map(f => ({ label: f.label, value: f.key }))}
                    isSelected={v => v === options.exportFormat}
                    select={v => { settings.store.exportFormat = v; }}
                    serialize={String}
                />

                <div>
                    <FormSwitch title="Files" description="Links to images, videos and files" value={options.exportMedia} onChange={v => { settings.store.exportMedia = v; }} />
                    <FormSwitch title="Link previews" description="Titles and links of the embeds" value={options.exportEmbeds} onChange={v => { settings.store.exportEmbeds = v; }} />
                    <FormSwitch title="Reactions and stickers" value={options.exportReactions} onChange={v => { settings.store.exportReactions = v; }} />
                    <FormSwitch title="Profile pictures" description="In the HTML page" value={options.exportIcons} onChange={v => { settings.store.exportIcons = v; }} />
                    <FormSwitch title="Deleted messages" description="The ones Rivela kept" value={options.exportDeleted} onChange={v => { settings.store.exportDeleted = v; }} />
                    <FormSwitch title="Only what is already loaded" description="Fast, but only the messages Discord has in memory, not the whole chat" value={options.exportLoadedOnly} onChange={v => { settings.store.exportLoadedOnly = v; }} />
                </div>

                <div className="tc-chat-export-note">Files stay on Discord: the links in the file point there, and Discord's links stop working after about a day.</div>

                <div className="tc-chat-export-actions">
                    {exporting
                        ? <Button variant="dangerSecondary" onClick={stopExport}>Stop and save</Button>
                        : <Button disabled={!selected.size} onClick={() => void startExport(channels.filter(c => selected.has(c.id)), options.exportFormat as ExportFormat)}>Download</Button>}
                    {canSaveAgain() && <Button variant="secondary" onClick={() => void saveAgain()}>Save the last file again</Button>}
                    {progress && <span className={phase === "failed" ? "tc-chat-export-failed" : phase === "done" ? "tc-chat-export-done" : "tc-chat-export-note"}>{progress}</span>}
                </div>
            </div>
        </Modal>
    );
}

export function openExport(channelId?: string) {
    openModal(props => <ExportModal rootProps={props} channelId={channelId} />);
}

export const ExportChatBarButton: ChatBarButtonFactory = ({ isMainChat, channel }) => {
    const { exportChatBarButton } = settings.use(["exportChatBarButton"]);
    if (!isMainChat || !exportChatBarButton) return null;

    return (
        <ChatBarButton tooltip="Download chats" onClick={() => openExport(channel?.id)}>
            <ExportIcon />
        </ChatBarButton>
    );
};

/** "Download chat" in the channel menu. */
export const exportChannelContextPatch: NavContextMenuPatchCallback = (children, { channel }: { channel?: Channel; }) => {
    if (!channel?.id) return;
    if (NO_MESSAGES.includes(channel.type)) return;
    const group = findGroupChildrenByChildId("mark-channel-read", children) ?? children;
    group.push(<Menu.MenuItem id="tc-chat-export" label="Download chat" action={() => openExport(channel.id)} />);
};

/** The user menu carries a channel both in the DM list and in the member list: only DMs get the item. */
export const exportDmContextPatch: NavContextMenuPatchCallback = (children, props: { channel?: Channel; }) => {
    if (!props.channel?.isDM?.()) return;
    exportChannelContextPatch(children, props);
};
