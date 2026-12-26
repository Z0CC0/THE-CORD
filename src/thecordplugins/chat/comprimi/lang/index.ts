/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings } from "../../../lingua/types";
import de from "./de";
import es from "./es";
import fr from "./fr";
import it from "./it";
import ja from "./ja";
import ko from "./ko";
import pl from "./pl";
import ptBR from "./pt-BR";
import ru from "./ru";
import tr from "./tr";
import zhCN from "./zh-CN";

/** The strings of this part, keyed by language code; merged into the plugin's translations. */
export const comprimiTranslations: Record<string, PluginStrings> = {
    it, es, fr, de, "pt-BR": ptBR, ru, pl, "zh-CN": zhCN, ja, ko, tr
};
