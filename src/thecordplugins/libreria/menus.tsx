/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/* The entries in the menus of a channel, a thread, a group and a person. */

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import { Alerts, ChannelStore, Menu, showToast } from "@webpack/common";

import { forgetRemembered, isExcluded, setExcluded } from "./collector";
import { forgetChannel } from "./db";
import { openLibrary } from "./LibraryModal";
import { logger } from "./misc";

const CATEGORY = 4;

function confirmForgetChat(channelId: string) {
    Alerts.show({
        title: "Forget this chat?",
        body: "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.",
        confirmText: "Forget this chat",
        cancelText: "Cancel",
        onConfirm: async () => {
            try {
                await forgetChannel(channelId);
                forgetRemembered();
                showToast({ text: "Chat forgotten", variant: "success" });
            } catch (error) {
                logger.error("Failed to forget a chat", error);
            }
        },
    });
}

/**
 * "Library of this chat" opens at a click; what else concerns the chat sits under it.
 * @param userId adds "Library of this person": the same person across every chat
 */
function chatEntry(channelId: string, userId?: string) {
    const excluded = isExcluded(channelId);
    return (
        <Menu.MenuItem id="tc-lib-chat" key="tc-lib-chat" label="Library of this chat" action={() => openLibrary({ channel: channelId })}>
            {userId && <Menu.MenuItem id="tc-lib-person" label="Library of this person" action={() => openLibrary({ author: userId })} />}
            <Menu.MenuCheckboxItem
                id="tc-lib-exclude"
                label="Do not collect here"
                checked={excluded}
                action={() => void setExcluded(channelId, !excluded)}
            />
            <Menu.MenuItem id="tc-lib-forget-chat" label="Forget this chat" color="danger" action={() => confirmForgetChat(channelId)} />
        </Menu.MenuItem>
    );
}

export const channelMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    const channel = props?.channel;
    // a category has no messages
    if (!channel?.id || channel.type === CATEGORY) return;
    children.push(chatEntry(channel.id));
};

export const userMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    const userId = props?.user?.id;
    if (!userId) return;
    // the chat of a person is your direct chat with them, wherever the menu was opened
    const dm = ChannelStore.getDMFromUserId(userId);
    children.push(dm
        ? chatEntry(dm, userId)
        : <Menu.MenuItem id="tc-lib-person" key="tc-lib-person" label="Library of this person" action={() => openLibrary({ author: userId })} />);
};
