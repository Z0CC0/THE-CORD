/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifCollections plugin
// (src/equicordplugins/gifCollections/components/contextMenus.tsx, GPL-3.0-or-later).
// Dropped the "copy image link" entries (Discord already has them), swapped icons to the ones Vencord ships.

import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
import { DeleteIcon, FolderIcon, InfoIcon, LinkIcon, PencilIcon, PlusIcon, RightArrow } from "@components/Icons";
import { copyToClipboard } from "@utils/clipboard";
import { Alerts, FluxDispatcher, Menu, showToast } from "@webpack/common";

import { settings } from "../settings";
import { Gif } from "../types";
import { addToCollection, cache_collections, deleteCollection, getGifById, getItemCollectionNameFromId, removeFromCollection } from "./collectionManager";
import { getGif } from "./getGif";
import { stripPrefix } from "./misc";
import { openCollectionInfoModal, openCreateCollectionModal, openGifInfoModal, openMoveToCollectionModal, openRenameCollectionModal } from "./modals";
import { uuidv4 } from "./url";

function dispatchRefresh(collectionName: string) {
    FluxDispatcher.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
    FluxDispatcher.dispatch({ type: "GIF_PICKER_QUERY", query: collectionName });
}

function AddToCollectionMenu(gif: Gif) {
    return (
        <Menu.MenuItem
            label="Add to folder"
            key="add-to-collection"
            id="add-to-collection"
            icon={FolderIcon}
            leadingAccessory={{ type: "icon", icon: FolderIcon }}
        >
            {cache_collections.length > 0 && cache_collections.map(col => (
                <Menu.MenuItem
                    key={col.name}
                    id={col.name}
                    label={stripPrefix(col.name)}
                    action={() => addToCollection(col.name, gif)}
                />
            ))}
            {cache_collections.length > 0 && <Menu.MenuSeparator key="separator" />}
            <Menu.MenuItem
                key="create-collection"
                id="create-collection"
                label="New folder"
                icon={PlusIcon}
                leadingAccessory={{ type: "icon", icon: PlusIcon }}
                action={() => openCreateCollectionModal(gif)}
            />
        </Menu.MenuItem>
    );
}

/** Message context menu: "Add to folder" on any GIF in chat. */
export const addCollectionContextMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    if (!props || !settings.store.collections) return;
    const { message, itemSrc, itemHref, target } = props;
    const gif = getGif(message, itemSrc ?? itemHref, target);
    if (!gif) return;

    const group = findGroupChildrenByChildId("open-native-link", children) ?? findGroupChildrenByChildId("copy-link", children);
    if (!group || group.some(child => child?.props?.id === "add-to-collection")) return;

    group.push(AddToCollectionMenu(gif));
};

export function RemoveItemContextMenuItems({ type, nameOrId }: { type: "collection" | "gif"; nameOrId: string; }) {
    return (
        <Menu.MenuGroup key={`remove-item-${nameOrId}`}>
            {type === "collection" && (
                <>
                    <Menu.MenuItem
                        key="collection-information"
                        id="collection-information"
                        label="Folder info"
                        icon={InfoIcon}
                        leadingAccessory={{ type: "icon", icon: InfoIcon }}
                        action={() => {
                            const collection = cache_collections.find(c => c.name === nameOrId);
                            if (collection) openCollectionInfoModal(collection);
                        }}
                    />
                    <Menu.MenuSeparator key="collection-sep-1" />
                    <Menu.MenuItem
                        key="rename-collection"
                        id="rename-collection"
                        label="Rename"
                        icon={PencilIcon}
                        leadingAccessory={{ type: "icon", icon: PencilIcon }}
                        action={() => openRenameCollectionModal(nameOrId)}
                    />
                </>
            )}
            {type === "gif" && (
                <>
                    <Menu.MenuItem
                        key="gif-information"
                        id="gif-information"
                        label="Info"
                        icon={InfoIcon}
                        leadingAccessory={{ type: "icon", icon: InfoIcon }}
                        action={() => {
                            const gif = getGifById(nameOrId);
                            if (gif) openGifInfoModal(gif);
                        }}
                    />
                    <Menu.MenuSeparator key="gif-sep-1" />
                    <Menu.MenuItem
                        key="copy-url"
                        id="copy-url"
                        label="Copy URL"
                        icon={LinkIcon}
                        leadingAccessory={{ type: "icon", icon: LinkIcon }}
                        action={() => {
                            const gif = getGifById(nameOrId);
                            if (!gif) return;
                            copyToClipboard(gif.url);
                            showToast({ text: "URL copied", variant: "success" });
                        }}
                    />
                    <Menu.MenuItem
                        key="move-to-collection"
                        id="move-to-collection"
                        label="Move to folder"
                        icon={RightArrow}
                        leadingAccessory={{ type: "icon", icon: RightArrow }}
                        action={() => openMoveToCollectionModal(nameOrId)}
                    />
                    <Menu.MenuSeparator key="gif-sep-2" />
                </>
            )}
            <Menu.MenuItem
                key="delete-collection"
                id="delete-collection"
                label={type === "collection" ? "Delete folder" : "Remove"}
                icon={DeleteIcon}
                leadingAccessory={{ type: "icon", icon: DeleteIcon }}
                action={() => {
                    const doDelete = async () => {
                        if (type === "collection") {
                            deleteCollection(nameOrId);
                            FluxDispatcher.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
                        } else {
                            const collectionName = getItemCollectionNameFromId(nameOrId);
                            await removeFromCollection(nameOrId);
                            if (collectionName) dispatchRefresh(collectionName);
                        }
                    };

                    if (!settings.store.confirmDeletions) {
                        doDelete();
                        return;
                    }

                    Alerts.show({
                        title: "Are you sure?",
                        body: type === "collection" ? "Delete this folder and everything in it?" : "Remove this GIF from the folder?",
                        confirmText: type === "collection" ? "Delete" : "Remove",
                        cancelText: "Cancel",
                        onConfirm: doDelete,
                    });
                }}
            />
        </Menu.MenuGroup>
    );
}

/** GIF picker context menu: "Add to folder" on a Tenor result. */
export function getGifPickerContextMenuItems(src: string, url: string, height: number, width: number) {
    const gif: Gif = { id: uuidv4(settings.store.itemPrefix), src, url, height, width };
    return (
        <Menu.MenuGroup key="gif-collections-group">
            {AddToCollectionMenu(gif)}
        </Menu.MenuGroup>
    );
}
