/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// From Vencord src/plugins/showHiddenChannels/index.tsx (GPL-3.0-or-later), commit 443688b.

import { classNameFactory } from "@utils/css";

export const cl = classNameFactory("vc-shc-");

export const enum ShowMode {
    LockIcon,
    HiddenIconWithMutedStyle
}
