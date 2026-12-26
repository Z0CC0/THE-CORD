/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifCollections plugin
// (src/equicordplugins/gifCollections/utils/settingsUtils.ts, GPL-3.0-or-later).

import { chooseFile, saveFile } from "@utils/web";
import { showToast } from "@webpack/common";

import { getCollections, replaceCollections } from "./collectionManager";
import { logger } from "./misc";

export async function downloadCollections() {
    const collections = await getCollections();
    const data = new TextEncoder().encode(JSON.stringify({ collections }, null, 4));

    if (IS_DISCORD_DESKTOP) {
        DiscordNative.fileManager.saveWithDialog(data, "gif-folders.json");
    } else {
        saveFile(new File([data], "gif-folders.json", { type: "application/json" }));
    }
}

async function importCollections(data: string) {
    const parsed = JSON.parse(data);
    if (!("collections" in parsed) || !Array.isArray(parsed.collections)) throw new Error("Invalid folders file");

    await replaceCollections(parsed.collections);
}

export async function uploadGifCollections(): Promise<void> {
    try {
        if (IS_DISCORD_DESKTOP) {
            const [file] = await DiscordNative.fileManager.openFiles({
                filters: [
                    { name: "GIF folders", extensions: ["json"] },
                    { name: "all", extensions: ["*"] },
                ],
            });
            if (!file) return;
            await importCollections(new TextDecoder().decode(file.data));
        } else {
            const file = await chooseFile("application/json");
            if (!file) return;
            await importCollections(await file.text());
        }
        showToast({ text: "Folders imported.", variant: "success" });
    } catch (err) {
        logger.error("Failed to import folders", err);
        showToast({ text: `Failed to import folders: ${String(err)}`, variant: "critical" });
    }
}
