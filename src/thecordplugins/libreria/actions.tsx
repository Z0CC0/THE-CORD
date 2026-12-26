/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/* What can be done with one item: open, jump to its message, copy its link, download, forget. */

import { copyWithToast, openImageModal } from "@utils/discord";
import { saveFile } from "@utils/web";
import type { RenderModalProps } from "@vencord/discord-types";
import { ContextMenuApi, Menu, Modal, NavigationRouter, openModal, showToast } from "@webpack/common";
import type { MouseEvent } from "react";

import { forgetItem } from "./db";
import { freshNow, proxyOf } from "./links";
import { cl, logger, MARKUP } from "./misc";
import { Item } from "./types";

/** Past this a download would sit whole in memory: the browser takes it instead. */
const MAX_DOWNLOAD_BYTES = 200 * 1024 * 1024;

export interface ItemHandlers {
    /** closes the library window */
    close(): void;
    forgotten(key: string): void;
    onlyPerson(id: string): void;
    onlyChat(id: string): void;
}

function openInBrowser(url: string) {
    // records come from messages: only web addresses ever leave for the system
    if (/^https?:\/\//i.test(url)) void VencordNative.native.openExternal(url);
}

function PlayerModal({ modalProps, item }: { modalProps: RenderModalProps; item: Item; }) {
    const label = item.name ?? item.title ?? item.host;
    return (
        <Modal {...modalProps} size="lg" title={label ? <span className={MARKUP}>{label}</span> : "Preview"}>
            <div className={cl("player")}>
                {item.k === "audio"
                    ? <audio src={item.url} controls autoPlay />
                    : item.k === "gif"
                        ? <video src={item.src ?? item.url} autoPlay loop muted playsInline />
                        : <video src={item.src ?? item.url} controls autoPlay />}
            </div>
        </Modal>
    );
}

export async function openItem(item: Item) {
    item = await freshNow(item);
    if (item.k === "image" || (item.k === "gif" && !item.src)) {
        openImageModal({
            url: proxyOf(item) ?? item.url,
            original: item.url,
            width: item.w ?? 800,
            height: item.h ?? 600,
            animated: item.k === "gif",
        });
    } else if (item.k === "video" || item.k === "gif" || item.k === "audio") {
        openModal(modalProps => <PlayerModal modalProps={modalProps} item={item} />);
    } else {
        openInBrowser(item.url);
    }
}

export function jumpToMessage(item: Item, close: () => void) {
    close();
    NavigationRouter.transitionTo(`/channels/${item.g}/${item.c}/${item.m}`);
}

export async function copyLink(item: Item) {
    await copyWithToast((await freshNow(item)).url);
}

function downloadName(item: Item, source: string): string {
    let { name } = item;
    if (!name) {
        try {
            name = decodeURIComponent(new URL(source).pathname.split("/").pop() ?? "");
        } catch { /* keeps the default below */ }
    }
    // the video of a GIF embed is an MP4 whatever the page it came from is called
    if (item.k === "gif" && item.src && !/\.(mp4|webm)$/i.test(name ?? "")) name = `${name || "gif"}.mp4`;
    return (name || "download").replace(/[\\/:*?"<>|]/g, "_").slice(0, 120);
}

export async function downloadItem(item: Item) {
    item = await freshNow(item);
    if (item.size > MAX_DOWNLOAD_BYTES) return openInBrowser(item.url);

    // Discord's own hosts answer a request from the client: for media of other sites that means the proxy's copy
    const source = item.src ?? item.px ?? item.url;
    try {
        const response = await fetch(source);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = new Uint8Array(await response.arrayBuffer());
        const name = downloadName(item, source);
        if (IS_DISCORD_DESKTOP) await DiscordNative.fileManager.saveWithDialog(data, name);
        else saveFile(new File([data], name));
    } catch (error) {
        logger.warn("Download failed, opening the link instead", error);
        showToast({ text: "Download failed: opening the link in the browser instead", variant: "critical" });
        openInBrowser(item.url);
    }
}

export async function forget(item: Item, handlers: ItemHandlers) {
    try {
        await forgetItem(item.key);
        handlers.forgotten(item.key);
    } catch (error) {
        logger.error("Failed to forget an item", error);
    }
}

export function openItemMenu(event: MouseEvent, item: Item, handlers: ItemHandlers) {
    ContextMenuApi.openContextMenu(event, () => (
        <Menu.Menu navId="tc-lib-item" onClose={ContextMenuApi.closeContextMenu} aria-label="Library item">
            <Menu.MenuItem id="tc-lib-open" label="Open" action={() => void openItem(item)} />
            <Menu.MenuItem id="tc-lib-jump" label="Jump to message" action={() => jumpToMessage(item, handlers.close)} />
            <Menu.MenuItem id="tc-lib-copy" label="Copy link" action={() => void copyLink(item)} />
            {item.k !== "link" && <Menu.MenuItem id="tc-lib-download" label="Download" action={() => void downloadItem(item)} />}
            <Menu.MenuSeparator />
            {!!item.a && <Menu.MenuItem id="tc-lib-only-person" label="Only this person" action={() => handlers.onlyPerson(item.a)} />}
            <Menu.MenuItem id="tc-lib-only-chat" label="Only this chat" action={() => handlers.onlyChat(item.c)} />
            <Menu.MenuSeparator />
            <Menu.MenuItem id="tc-lib-forget" label="Forget this item" color="danger" action={() => void forget(item, handlers)} />
        </Menu.Menu>
    ));
}
