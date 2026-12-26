/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { LanguagePack } from "../types";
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

/** Every language the engine interface can be shown in. English is the source and needs no pack. */
export const packs: LanguagePack[] = [it, es, fr, de, ptBR, ru, pl, zhCN, ja, ko, tr];

export const packByCode: Record<string, LanguagePack> = Object.fromEntries(packs.map(p => [p.code, p]));
