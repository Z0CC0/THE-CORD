/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { Flex } from "@components/Flex";
import { Paragraph } from "@components/Paragraph";
import { OptionType } from "@utils/types";
import { Alerts, useEffect, useState } from "@webpack/common";

import { capsChanged, clearExcluded, excludedCount, forgetRemembered } from "./collector";
import { forgetAll, getStats, Stats } from "./db";
import { openLibrary } from "./LibraryModal";
import { cl, formatBytes, logger } from "./misc";

export const settings = definePluginSettings({
    directMessages: {
        type: OptionType.BOOLEAN,
        description: "Collect from direct messages and group chats",
        default: true
    },
    servers: {
        type: OptionType.SELECT,
        description: "Collect from servers. Live server traffic is huge: by default only the channels you open are read",
        options: [
            { label: "Only the channels I open", value: "opened", default: true },
            { label: "Every channel, as messages arrive", value: "all" },
            { label: "Never", value: "off" },
        ]
    },
    ageRestricted: {
        type: OptionType.BOOLEAN,
        description: "Collect from age-restricted (NSFW) channels too",
        default: false
    },
    maxItems: {
        type: OptionType.NUMBER,
        description: "Largest number of items kept: past it the oldest are dropped (0 = no limit). 50000 items take a few tens of megabytes",
        default: 50_000,
        onChange: capsChanged
    },
    maxAgeDays: {
        type: OptionType.NUMBER,
        description: "Drop items of messages older than this many days (0 = keep them whatever their age)",
        default: 730,
        onChange: capsChanged
    },
    renewLinks: {
        type: OptionType.BOOLEAN,
        description: "Renew the expired Discord links of what is on screen in the library (one request to Discord every few seconds at most, none while the library is closed)",
        default: true
    },
    toolbarButton: {
        type: OptionType.BOOLEAN,
        description: "Library button in the title bar, next to the inbox",
        default: true
    },
    storage: {
        type: OptionType.COMPONENT,
        description: "What the library holds",
        component: StoragePanel
    },
});

/** "Forget everything", from the settings and from the window. */
export function confirmForgetAll(after?: () => void) {
    Alerts.show({
        title: "Forget everything?",
        body: "Every item of the library is removed from this PC. The messages on Discord are not touched.",
        confirmText: "Forget everything",
        cancelText: "Cancel",
        onConfirm: async () => {
            try {
                await forgetAll();
                forgetRemembered();
                after?.();
            } catch (error) {
                logger.error("Failed to empty the library", error);
            }
        },
    });
}

function StoragePanel() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [left, setLeft] = useState(excludedCount());
    const [revision, setRevision] = useState(0);

    useEffect(() => {
        let alive = true;
        getStats()
            .then(value => { if (alive) setStats(value); })
            .catch(error => logger.error("Failed to read the library's size", error));
        return () => { alive = false; };
    }, [revision]);

    return (
        <div className={cl("storage")}>
            <Paragraph>
                {stats ? `${stats.count} items, about ${formatBytes(stats.bytes)} on this PC` : "Counting…"}
            </Paragraph>
            {left > 0 && <Paragraph>{`Not collecting in ${left} chats`}</Paragraph>}
            <Flex gap="0.5em" style={{ flexWrap: "wrap" }}>
                <Button size="small" onClick={() => openLibrary()}>Open library</Button>
                <Button size="small" variant="secondary" onClick={() => setRevision(v => v + 1)}>Count again</Button>
                {left > 0 && (
                    <Button size="small" variant="secondary" onClick={() => void clearExcluded().then(() => setLeft(0))}>
                        Collect everywhere again
                    </Button>
                )}
                <Button size="small" variant="dangerPrimary" onClick={() => confirmForgetAll(() => setRevision(v => v + 1))}>
                    Forget everything
                </Button>
            </Flex>
        </div>
    );
}
