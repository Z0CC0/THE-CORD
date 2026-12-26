/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { classNameFactory } from "@utils/css";
import { Logger } from "@utils/Logger";

export const cl = classNameFactory("tc-gifs-");
export const logger = new Logger("Gifs");

/** "gc:Cats" -> "Cats" */
export function stripPrefix(name: string): string {
    return name.includes(":") ? name.replace(/.+?:/, "") : name;
}

export function sleep(ms: number) {
    return new Promise<void>(r => setTimeout(r, ms));
}
