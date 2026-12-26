/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Button } from "@components/Button";
import { Flex } from "@components/Flex";
import { Paragraph } from "@components/Paragraph";
import { Text } from "@components/Text";
import { useEffect, useState } from "@webpack/common";

import { cl } from "../collections/misc";
import { channelLabel, farmedChannels, isScanning, loadProgress, progress, resetProgress, savedCount, scanHistory, stopScan, subscribe } from "./farm";

function statusText(channelId: string): string {
    const p = progress[channelId];
    const saved = savedCount(channelId);
    const scanning = isScanning(channelId);

    let history: string;
    if (scanning) history = `scanning the past: ${p?.scanned ?? 0} messages read`;
    else if (p?.done) history = `past fully scanned (${p.scanned} messages)`;
    else if (p?.scanned) history = `scan paused at ${p.scanned} messages`;
    else history = "past not scanned yet";

    const error = p?.error ? ` · error: ${p.error}` : "";
    return `${saved} GIFs saved · ${history}${error}`;
}

export function FarmPanel() {
    const [, bump] = useState(0);

    useEffect(() => {
        loadProgress();
        const unsubscribe = subscribe(() => bump(n => n + 1));
        const interval = setInterval(() => bump(n => n + 1), 2000);
        return () => {
            unsubscribe();
            clearInterval(interval);
        };
    }, []);

    const channels = farmedChannels();
    if (!channels.length) {
        return <Paragraph className={cl("farm-empty")}>No channel to farm. Paste one or more channel IDs in the field above.</Paragraph>;
    }

    return (
        <div className={cl("farm")}>
            {channels.map(id => {
                const p = progress[id];
                const scanning = isScanning(id);
                return (
                    <div key={id} className={cl("farm-row")}>
                        <div className={cl("farm-info")}>
                            <Text size="md" weight="semibold">#{channelLabel(id)}</Text>
                            <Text size="sm" className={cl("farm-status")}>{statusText(id)}</Text>
                        </div>
                        <Flex gap="0.5em" className={cl("farm-actions")}>
                            {scanning
                                ? <Button size="small" variant="secondary" onClick={() => stopScan(id)}>Stop</Button>
                                : <Button size="small" onClick={() => scanHistory(id, !!p?.done)}>{p?.done ? "Rescan past" : p?.scanned ? "Resume" : "Scan past"}</Button>
                            }
                            <Button size="small" variant="dangerPrimary" onClick={() => resetProgress(id)}>Forget progress</Button>
                        </Flex>
                    </div>
                );
            })}
        </div>
    );
}
