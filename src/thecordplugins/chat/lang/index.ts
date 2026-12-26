/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { mergeTranslations } from "../../lingua/merge";
import type { PluginStrings } from "../../lingua/types";
import { comprimiTranslations } from "../comprimi/lang";
import { scudoTranslations } from "../scudo/lang";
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

const base: Record<string, PluginStrings> = {
    it, es, fr, de, "pt-BR": ptBR, ru, pl, "zh-CN": zhCN, ja, ko, tr
};

/** Picked up by the Lingua plugin, keyed by language code. The parts with their own lang/ folder are merged in. */
export const translations = mergeTranslations(base, scudoTranslations, comprimiTranslations);
