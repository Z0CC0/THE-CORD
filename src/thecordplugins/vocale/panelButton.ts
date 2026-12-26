/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Discord's own button of the user panel (the one mute / deafen / settings
 * use), shared by the fake mute button and the stream preview button.
 * Kept out of index.tsx so that customstream/ can import it without a cycle.
 */

import { findComponentByCodeLazy } from "@webpack";
import type { ComponentType, MouseEventHandler, ReactNode } from "react";

// props as in Testcord's UserAreaButtonProps (src/api/UserArea.tsx)
export interface PanelButtonProps {
    icon: ReactNode | ComponentType;
    tooltipText?: ReactNode;
    onClick?: MouseEventHandler<HTMLDivElement>;
    onContextMenu?: MouseEventHandler<HTMLDivElement>;
    role?: string;
    "aria-label"?: string;
    "aria-checked"?: boolean;
    redGlow?: boolean;
    orangeGlow?: boolean;
    plated?: boolean;
    className?: string;
}

export const PanelButton = findComponentByCodeLazy("tooltipPositionKey", "positionKeyStemOverride") as ComponentType<PanelButtonProps>;
