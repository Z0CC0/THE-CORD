/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { PluginDef } from "@utils/types";

/** One feature of Rivela: what would have been a plugin of its own, merged into Rivela's definition. */
export function definePart<P extends Partial<PluginDef>>(p: P & Record<PropertyKey, any>) {
    return p;
}
