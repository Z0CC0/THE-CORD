/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifMaker plugin (src/equicordplugins/gifMaker/index.tsx, GPL-3.0-or-later).
// Changes: entries gated by the gifMaker option, ids prefixed tc-gifs- so they never collide with the
// folder entries of collections/contextMenus.tsx, inline GIF icon (Icons.tsx has none).

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import { Menu } from "@webpack/common";

import { settings } from "../settings";
import { openGifMaker, openGifMakerFromItem } from "./GifMakerModal";
import { getMediaInfo } from "./media";

function GifIcon({ height = 20, width = 20, className }: { height?: number; width?: number; className?: string; }) {
    return (
        <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="currentColor" strokeWidth="2" />
            <text x="12" y="15.5" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="700" fontFamily="sans-serif">GIF</text>
        </svg>
    );
}

const MAKE_ID = "tc-gifs-make-gif";
const EDIT_ID = "tc-gifs-edit-gif";

/** Message context menu: "Make GIF" on any image, video or GIF of the message. */
export const makeGifMessageMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    if (!settings.store.gifMaker || !props) return;
    const info = getMediaInfo(props);
    if (!info) return;

    children.push(
        <Menu.MenuItem
            id={MAKE_ID}
            key={MAKE_ID}
            label="Make GIF"
            icon={GifIcon}
            leadingAccessory={{ type: "icon", icon: GifIcon }}
            action={() => openGifMaker(info)}
        />
    );
};

/** Image context menu (right click on a picture, also in the media viewer): "Make GIF". */
export const makeGifImageMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    if (!settings.store.gifMaker || !props?.src) return;
    if (props.target?.classList?.contains("emoji")) return;

    const info = getMediaInfo(props);
    if (!info) return;

    children.push(
        <Menu.MenuItem
            id={MAKE_ID}
            key={MAKE_ID}
            label="Make GIF"
            icon={GifIcon}
            leadingAccessory={{ type: "icon", icon: GifIcon }}
            action={() => openGifMaker(info)}
        />
    );
};

/** GIF picker context menu: "Edit GIF" on a result or on a GIF in one of our folders, not on categories. */
export const editGifPickerMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    if (!settings.store.gifMaker || !props?.src || typeof props.name === "string") return;

    children.push(
        <Menu.MenuItem
            id={EDIT_ID}
            key={EDIT_ID}
            label="Edit GIF"
            icon={GifIcon}
            leadingAccessory={{ type: "icon", icon: GifIcon }}
            action={() => openGifMakerFromItem(props)}
        />
    );
};
