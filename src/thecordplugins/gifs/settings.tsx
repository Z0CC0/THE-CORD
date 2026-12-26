/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Sort and import/export controls adapted from Equicord's GifCollections plugin
// (src/equicordplugins/gifCollections/settings.tsx, GPL-3.0-or-later).

import { definePluginSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { Flex } from "@components/Flex";
import { Paragraph } from "@components/Paragraph";
import { Text } from "@components/Text";
import { OptionType } from "@utils/types";
import { Alerts, useState } from "@webpack/common";

import { getCollections, replaceCollections } from "./collections/collectionManager";
import { cl } from "./collections/misc";
import { downloadCollections, uploadGifCollections } from "./collections/settingsUtils";
import { resumePendingScans, stopAllScans } from "./farm/farm";
import { FarmPanel } from "./farm/FarmPanel";
import { DEFAULT_OPTIONS } from "./maker/types";
import { startFastGifs, stopFastGifs } from "./progressive";
import { StickerImportButton } from "./stickers/ImportModal";

export const SortingOptions = {
    NAME: 1,
    CREATION_DATE: 2,
    MODIFIED_DATE: 3,
} as const;

export const settings = definePluginSettings({
    // ---- picker
    keepPickerOpen: {
        type: OptionType.BOOLEAN,
        description: "Keep the GIF picker open after sending a GIF",
        default: true
    },
    closeWithCtrl: {
        type: OptionType.BOOLEAN,
        description: "Ctrl+click a GIF to send it and close the picker like Discord normally does",
        default: true
    },
    focusChatAfterSend: {
        type: OptionType.BOOLEAN,
        description: "Move the focus back to the chat box after sending a GIF (off = the GIF search keeps the focus)",
        default: false
    },
    openOnFavorites: {
        type: OptionType.BOOLEAN,
        description: "Open the GIF picker on your Favorites instead of the trending categories",
        default: true,
        restartNeeded: true
    },

    // ---- fast GIFs
    fastGifs: {
        type: OptionType.BOOLEAN,
        description: "Show GIFs at once in low quality, then sharpen them as the bigger versions arrive (picker and chat)",
        default: true,
        onChange: v => v ? startFastGifs() : stopFastGifs()
    },
    fastGifsDirectTenor: {
        type: OptionType.BOOLEAN,
        description: "In chat Discord loads Tenor GIFs through its proxy, which only has the big version: load them straight from Tenor instead (Tenor sees your IP, as it already does in the picker)",
        default: true
    },

    // ---- folders
    collections: {
        type: OptionType.BOOLEAN,
        description: "Folders in the GIF picker besides Favorites. Right click a GIF in chat or in the picker to add it to a folder",
        default: true,
        restartNeeded: true
    },
    onlyShowCollections: {
        type: OptionType.BOOLEAN,
        description: "Show only your folders in the picker, hide Tenor's trending categories",
        default: false,
        restartNeeded: true
    },
    preventDuplicates: {
        type: OptionType.BOOLEAN,
        description: "Refuse to add the same GIF twice to a folder",
        default: true
    },
    confirmDeletions: {
        type: OptionType.BOOLEAN,
        description: "Ask before deleting a folder or removing a GIF from it",
        default: true
    },
    collectionsSort: {
        type: OptionType.COMPONENT,
        description: "How folders are sorted in the picker",
        component: SortSettingsComponent
    },
    collectionsTools: {
        type: OptionType.COMPONENT,
        description: "Import, export or wipe your folders",
        component: CollectionsTools
    },

    stickerImport: {
        type: OptionType.COMPONENT,
        description: "WhatsApp stickers (or any image) into a folder, as GIFs: drag them in from WhatsApp Desktop",
        component: StickerImportButton
    },

    // ---- farming
    farmChannels: {
        type: OptionType.STRING,
        description: "GIF farming: IDs of the channels to harvest, separated by commas. Every GIF posted there is saved into a folder named after the channel",
        default: "",
        placeholder: "123456789012345678, 234567890123456789",
        onChange: () => void resumePendingScans()
    },
    farmHistory: {
        type: OptionType.BOOLEAN,
        description: "Also harvest the past of farmed channels (scans the whole history, resumes where it stopped after a restart)",
        default: true,
        onChange: v => v ? void resumePendingScans() : stopAllScans()
    },
    farmPanel: {
        type: OptionType.COMPONENT,
        description: "Farming status",
        component: FarmPanel
    },

    // ---- GIF maker
    gifMaker: {
        type: OptionType.BOOLEAN,
        description: "Make GIF: right click an image, video or GIF in chat, or a result in the picker, to turn it into a GIF with a caption or a speech bubble, then send or save it",
        default: true
    },
    gifMakerMaxWidth: {
        type: OptionType.NUMBER,
        description: "Largest width the GIF maker proposes for a new GIF (bigger sources are scaled down, you can still type up to 1024)",
        default: 1024
    },
    gifMakerMaxHeight: {
        type: OptionType.NUMBER,
        description: "Largest height the GIF maker proposes for a new GIF",
        default: 576
    },

    // ---- internals
    gifMakerLastWidth: {
        type: OptionType.NUMBER,
        description: "Last width used in the GIF maker",
        default: DEFAULT_OPTIONS.width,
        hidden: true
    },
    gifMakerLastHeight: {
        type: OptionType.NUMBER,
        description: "Last height used in the GIF maker",
        default: DEFAULT_OPTIONS.height,
        hidden: true
    },
    gifMakerLastCaptionMode: {
        type: OptionType.STRING,
        description: "Last caption mode used in the GIF maker",
        default: DEFAULT_OPTIONS.captionMode,
        hidden: true
    },
    gifMakerLastCaptionText: {
        type: OptionType.STRING,
        description: "Last caption text used in the GIF maker",
        default: DEFAULT_OPTIONS.captionText,
        hidden: true
    },
    gifMakerLastCaptionSize: {
        type: OptionType.NUMBER,
        description: "Last caption size used in the GIF maker",
        default: DEFAULT_OPTIONS.captionSize,
        hidden: true
    },
    gifMakerLastFontFamily: {
        type: OptionType.STRING,
        description: "Last font used in the GIF maker",
        default: DEFAULT_OPTIONS.fontFamily,
        hidden: true
    },
    gifMakerLastBubbleTipBase: {
        type: OptionType.NUMBER,
        description: "Last bubble tip base used in the GIF maker",
        default: DEFAULT_OPTIONS.bubbleTipBase,
        hidden: true
    },
    itemPrefix: {
        type: OptionType.STRING,
        description: "Prefix of GIF item ids",
        default: "gc-item:",
        hidden: true,
        restartNeeded: true
    },
    collectionPrefix: {
        type: OptionType.STRING,
        description: "Prefix of folder names",
        default: "gc:",
        hidden: true,
        restartNeeded: true
    },
    defaultEmptyCollectionImage: {
        type: OptionType.STRING,
        description: "Cover shown for an empty folder",
        default: "https://c.tenor.com/YEG33HsLEaIAAAAC/parksandrec-oops.gif",
        hidden: true
    },
    collectionsSortType: {
        type: OptionType.NUMBER,
        description: "Folder sort key",
        default: SortingOptions.NAME,
        hidden: true
    },
    collectionsSortOrder: {
        type: OptionType.STRING,
        description: "Folder sort order",
        default: "asc",
        hidden: true
    }
});

function RadioOption({ name, value, checked, onChange, label }: { name: string; value: string | number; checked: boolean; onChange: () => void; label: string; }) {
    return (
        <label className={cl("sort-label")}>
            <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className={cl("sort-input")} />
            <Text tag="span" size="sm">{label}</Text>
        </label>
    );
}

function SortSettingsComponent() {
    const [sortType, setSortType] = useState<number>(settings.store.collectionsSortType ?? SortingOptions.NAME);
    const [sortOrder, setSortOrder] = useState<string>(settings.store.collectionsSortOrder ?? "asc");

    const handleSortType = (value: number) => {
        setSortType(value);
        settings.store.collectionsSortType = value;
    };
    const handleSortOrder = (value: string) => {
        setSortOrder(value);
        settings.store.collectionsSortOrder = value;
    };

    return (
        <div className={cl("sort")}>
            <div className={cl("sort-group")}>
                <Paragraph className={cl("sort-title")}>Sort by</Paragraph>
                <RadioOption name="tc-gifs-sort-type" value={SortingOptions.NAME} checked={sortType === SortingOptions.NAME} onChange={() => handleSortType(SortingOptions.NAME)} label="Name" />
                <RadioOption name="tc-gifs-sort-type" value={SortingOptions.CREATION_DATE} checked={sortType === SortingOptions.CREATION_DATE} onChange={() => handleSortType(SortingOptions.CREATION_DATE)} label="Creation date" />
                <RadioOption name="tc-gifs-sort-type" value={SortingOptions.MODIFIED_DATE} checked={sortType === SortingOptions.MODIFIED_DATE} onChange={() => handleSortType(SortingOptions.MODIFIED_DATE)} label="Last update" />
            </div>
            <div className={cl("sort-group")}>
                <Paragraph className={cl("sort-title")}>Order</Paragraph>
                <RadioOption name="tc-gifs-sort-order" value="asc" checked={sortOrder === "asc"} onChange={() => handleSortOrder("asc")} label="Ascending" />
                <RadioOption name="tc-gifs-sort-order" value="desc" checked={sortOrder === "desc"} onChange={() => handleSortOrder("desc")} label="Descending" />
            </div>
        </div>
    );
}

function CollectionsTools() {
    return (
        <Flex gap="0.5em">
            <Button size="small" onClick={async () =>
                (await getCollections()).length
                    ? Alerts.show({
                        title: "Are you sure?",
                        body: "Importing replaces all your current folders.",
                        confirmText: "Import",
                        cancelText: "Cancel",
                        onConfirm: () => uploadGifCollections(),
                    })
                    : uploadGifCollections()
            }>
                Import folders
            </Button>
            <Button size="small" onClick={downloadCollections}>
                Export folders
            </Button>
            <Button size="small" variant="dangerPrimary" onClick={() =>
                Alerts.show({
                    title: "Are you sure?",
                    body: "This deletes every folder and every GIF in them.",
                    confirmText: "Delete everything",
                    cancelText: "Cancel",
                    onConfirm: () => replaceCollections([]),
                })
            }>
                Delete all folders
            </Button>
        </Flex>
    );
}
