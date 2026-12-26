/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { mergeTranslations } from "../../lingua/merge";
import { holdTranslations } from "../aggiornamenti/lang";
import { backupTranslations } from "../backup/lang";

/** Picked up by the Lingua plugin, keyed by language code. */
export const translations = mergeTranslations(backupTranslations, holdTranslations);
