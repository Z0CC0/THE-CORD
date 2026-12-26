/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Gifs: everything about GIFs in one plugin.
 *  - picker that stays open after sending (keepOpen.ts)
 *  - folders in the GIF picker besides Favorites (collections/, adapted from
 *    Equicord's GifCollections plugin, GPL-3.0-or-later)
 *  - GIF farming: harvest every GIF posted in chosen channels (farm/)
 *  - fast GIFs: low quality at once, then sharper (progressive.ts)
 *  - picker that opens on Favorites (patch from Vencord's BetterGifPicker,
 *    GPL-3.0-or-later)
 *  - GIF maker: caption or speech bubble on any media in chat or in the
 *    picker, then send or save (maker/, adapted from Equicord's GifMaker
 *    plugin, GPL-3.0-or-later; the download runs in native.ts)
 */

import "./style.css";

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import definePlugin from "@utils/types";
import { ContextMenuApi, FluxDispatcher, Menu } from "@webpack/common";
import type { MouseEvent } from "react";

import { cache_collections, refreshCacheCollection, updateGifs } from "./collections/collectionManager";
import { addCollectionContextMenuPatch, getGifPickerContextMenuItems, RemoveItemContextMenuItems } from "./collections/contextMenus";
import { logger, sleep, stripPrefix } from "./collections/misc";
import { batchRefreshAttachmentUrls, isCdnUrlExpired } from "./collections/refreshUrl";
import { getFormat } from "./collections/url";
import { onMessageEvent, resumePendingScans, setFarmActive, stopAllScans } from "./farm/farm";
import { afterSelect, afterSubmit, keepOpenPatches } from "./keepOpen";
import { translations } from "./lang";
import { editGifPickerMenuPatch, makeGifImageMenuPatch, makeGifMessageMenuPatch } from "./maker/contextMenus";
import { setFastGifsRunning, startFastGifs, stopFastGifs } from "./progressive";
import { settings, SortingOptions } from "./settings";
import { stickerChannelMenuPatch } from "./stickers/ImportModal";
import { Category, Collection, Gif, GifPickerInstance } from "./types";

let GIF_COLLECTION_PREFIX = "gc:";
let GIF_ITEM_PREFIX = "gc-item:";
let refreshingUrls = false;
/** No link renewal before this time: set after Discord refused one. */
let refreshBlockedUntil = 0;
/** Links renewed per round: 10 requests of 50. */
const REFRESH_ROUND = 500;
let oldTrendingCat: Category[] | null = null;
let farmStartTimer: ReturnType<typeof setTimeout> | undefined;

const collectionsOn = () => settings.store.collections;

const collectionsPickerMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    if (!collectionsOn() || !props) return;
    const { name, id } = props;

    if (name?.startsWith(GIF_COLLECTION_PREFIX)) {
        children.push(RemoveItemContextMenuItems({ type: "collection", nameOrId: name }));
        return;
    }

    if (id?.startsWith(GIF_ITEM_PREFIX)) {
        children.push(RemoveItemContextMenuItems({ type: "gif", nameOrId: id }));
        return;
    }

    const { src, url, height, width } = props;
    if (!src || !url || !height || !width) return;

    children.push(getGifPickerContextMenuItems(src, url, height, width));
};

// one callback per menu id: folders first, then the GIF maker
const messageContextMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    if (collectionsOn()) addCollectionContextMenuPatch(children, props);
    makeGifMessageMenuPatch(children, props);
};

const gifPickerContextMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    collectionsPickerMenuPatch(children, props);
    editGifPickerMenuPatch(children, props);
};

export default definePlugin({
    name: "Gifs",
    description: "GIF picker that stays open after sending and opens on Favorites, folders besides Favorites, GIF farming from chosen channels, GIFs that show at once, a GIF maker that captions any media in chat or in the picker, and WhatsApp stickers imported as GIFs",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Chat", "Media"],
    enabledByDefault: true,
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    contextMenus: {
        "message": messageContextMenuPatch,
        "gif-picker": gifPickerContextMenuPatch,
        "image-context": makeGifImageMenuPatch,
        // sticker import: the channel you right click is where the stickers get sent once
        "channel-context": stickerChannelMenuPatch,
        "thread-context": stickerChannelMenuPatch,
        "gdm-context": stickerChannelMenuPatch,
    },

    patches: [
        ...keepOpenPatches,

        // ---- open the picker on Favorites (from Vencord's BetterGifPicker)
        {
            find: "renderHeaderContent(){",
            predicate: () => settings.store.openOnFavorites,
            replacement: {
                match: /(?<=state={resultType:)null/,
                replace: '"Favorites"'
            }
        },

        // ---- folders in the picker (adapted from Equicord's GifCollections)
        {
            find: "renderCategoryExtras",
            predicate: collectionsOn,
            replacement: [
                {
                    match: /(render\(\){)(.{1,50}getItemGrid)/,
                    replace: "$1;$self.insertCollections(this);$2",
                },
                {
                    match: /("span",\{className:\i\.\i,children:)(\i)/,
                    replace: "$1$self.hidePrefix($2),",
                },
            ],
        },
        {
            find: "renderHeaderContent()",
            predicate: collectionsOn,
            replacement: {
                match: /(renderContent\(\){)(.{1,50}resultItems)/,
                replace: "$1$self.renderContent(this);$2",
            },
        },
        {
            find: "type:\"GIF_PICKER_QUERY\"",
            predicate: collectionsOn,
            replacement: {
                match: /(function \i\(.{1,10}\){)(.{1,200}.GIFS_SEARCH,query:)/,
                replace: "$1if($self.shouldStopFetch(arguments[0])) return;$2",
            },
        },
        {
            find: "renderCategoryExtras",
            predicate: collectionsOn,
            replacement: {
                match: /(\i)\.name\),renderExtras:this\.renderCategoryExtras,/,
                replace: "$&onContextMenu:(e)=>$self.openCategoryContextMenu(e,$1),"
            }
        }
    ],

    flux: {
        MESSAGE_CREATE({ message }: { message: any; }) {
            void onMessageEvent(message);
        },
        MESSAGE_UPDATE({ message }: { message: any; }) {
            void onMessageEvent(message);
        },
    },

    start() {
        GIF_COLLECTION_PREFIX = settings.store.collectionPrefix;
        GIF_ITEM_PREFIX = settings.store.itemPrefix;
        void refreshCacheCollection();
        // give Discord time to connect before hammering the REST API
        setFarmActive(true);
        farmStartTimer = setTimeout(() => void resumePendingScans(), 15_000);
        setFastGifsRunning(true);
        startFastGifs();
    },

    stop() {
        setFastGifsRunning(false);
        stopFastGifs();
        if (farmStartTimer) clearTimeout(farmStartTimer);
        setFarmActive(false);
        stopAllScans();
    },

    // ---- keep the picker open
    afterSelect,
    afterSubmit,

    // ---- folders
    sortedCollections(): Collection[] {
        const sorted = [...cache_collections];
        const sortType = settings.store.collectionsSortType;
        const sortOrder = settings.store.collectionsSortOrder === "asc" ? 1 : -1;

        return sorted.sort((a, b) => {
            switch (sortType) {
                case SortingOptions.NAME:
                    return a.name.localeCompare(b.name) * sortOrder;
                case SortingOptions.CREATION_DATE:
                    return ((a.createdAt ?? 0) - (b.createdAt ?? 0)) * sortOrder;
                case SortingOptions.MODIFIED_DATE:
                    return ((a.lastUpdated ?? 0) - (b.lastUpdated ?? 0)) * sortOrder;
                default:
                    return 0;
            }
        });
    },

    renderContent(instance: GifPickerInstance) {
        if (!instance.props.query.startsWith(GIF_COLLECTION_PREFIX)) return;

        const collection = cache_collections.find(c => c.name === instance.props.query);
        if (!collection) return;

        instance.props.resultItems = collection.gifs.map(g => ({
            id: g.id,
            format: getFormat(g.src),
            src: g.src,
            url: g.url,
            width: g.width,
            height: g.height,
        })).reverse();

        const expiredGifs = collection.gifs.filter(g => g.src && g.url && (isCdnUrlExpired(g.src) || isCdnUrlExpired(g.url)));
        if (expiredGifs.length === 0) return;

        const allUrls = [...new Set<string>(
            expiredGifs.flatMap(g => [g.src, g.url].filter((u): u is string => !!u && isCdnUrlExpired(u)))
        )];

        if (!refreshingUrls && Date.now() >= refreshBlockedUntil) void this.refreshExpiredUrls(allUrls, expiredGifs, instance.props.query);
    },

    /**
     * THE CORD: a farmed folder opened a day later is expired from top to bottom, thousands of links.
     * Equicord asked for all of them in one burst, with no pause, and started over at every redraw
     * after a failure. Here: the newest GIFs first (the ones on screen), at most REFRESH_ROUND links a
     * round, a second between requests, five minutes of quiet after a refusal, one save at the end.
     */
    async refreshExpiredUrls(urls: string[], expiredGifs: Gif[], query: string) {
        refreshingUrls = true;
        try {
            const round = urls.slice(-REFRESH_ROUND).reverse();
            const fullMap: Record<string, string> = {};
            for (let i = 0; i < round.length; i += 50) {
                if (i > 0) await sleep(1000);
                const result = await batchRefreshAttachmentUrls(round.slice(i, i + 50));
                if (!Object.keys(result).length) {
                    refreshBlockedUntil = Date.now() + 5 * 60_000;
                    break;
                }
                Object.assign(fullMap, result);
            }

            if (!Object.keys(fullMap).length) return;

            // only links that really changed: an answer equal to the question would redraw and ask again, for ever
            const updated = expiredGifs
                .map(gif => ({ ...gif, src: fullMap[gif.src] ?? gif.src, url: fullMap[gif.url] ?? gif.url }))
                .filter((gif, i) => gif.src !== expiredGifs[i].src || gif.url !== expiredGifs[i].url);
            if (!updated.length) return;
            await updateGifs(updated);

            FluxDispatcher.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
            FluxDispatcher.dispatch({ type: "GIF_PICKER_QUERY", query });
        } finally {
            refreshingUrls = false;
        }
    },

    hidePrefix: stripPrefix,

    insertCollections(instance: GifPickerInstance) {
        try {
            if (instance.props.trendingCategories.length && instance.props.trendingCategories[0].type === "Trending") {
                oldTrendingCat = instance.props.trendingCategories;
            }
            if (settings.store.onlyShowCollections) {
                instance.props.trendingCategories = this.sortedCollections();
            } else if (oldTrendingCat != null) {
                instance.props.trendingCategories = [...this.sortedCollections(), ...oldTrendingCat];
            }
        } catch (err) {
            logger.error("Failed to insert folders", err);
        }
    },

    shouldStopFetch(query: string) {
        return query.startsWith(GIF_COLLECTION_PREFIX) && cache_collections.some(c => c.name === query);
    },

    openCategoryContextMenu(e: MouseEvent, item: any) {
        if (!item?.name?.startsWith(GIF_COLLECTION_PREFIX)) return;

        const children = [RemoveItemContextMenuItems({ type: "collection", nameOrId: item.name })];

        ContextMenuApi.openContextMenu(e, () =>
            <Menu.Menu
                navId="gif-picker-category"
                onClose={() => FluxDispatcher.dispatch({ type: "CONTEXT_MENU_CLOSE" })}
                aria-label="GIF Picker Category Options"
            >
                {children}
            </Menu.Menu>
        );
    },
});
