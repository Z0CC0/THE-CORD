/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from customStream-Vencord by TopQ (https://github.com/MrTopQ/customStream-Vencord, GPL-3.0-or-later).
// Changes: pluralRu dropped, the Russian dictionary lives in ../../lang/ru.ts for the Lingua plugin.

export function pluralEn(count: number, one: string, other: string): string {
    return count === 1 ? one : other;
}
