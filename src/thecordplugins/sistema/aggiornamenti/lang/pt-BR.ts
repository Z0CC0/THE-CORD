/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Brazilian Portuguese strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Atualizações do Discord só após confirmar",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Mantém o app de desktop do Discord e seus módulos nativos na versão que você tem até você confirmar uma atualização, e avisa quando há uma esperando (só Windows, começa na próxima reinicialização). A interface web, que o Discord carrega dos servidores dele a cada início, não é retida",
    "Hold Max Days": "Máximo de dias de espera",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Dias que uma atualização pode ficar esperando antes de a retenção acabar sozinha. Uma versão antiga fica sem correções de segurança e se afasta do que os servidores do Discord esperam, então a espera sempre tem fim",
    "Warn Web Build Change": "Avisar quando a build web mudar",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Avisa ao iniciar quando o Discord carregou uma nova build da interface web, a parte que não dá para reter e da qual dependem os ganchos da interface (acontece cerca de uma vez por dia)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "Indisponível aqui: a retenção foi escrita e verificada só para o Discord no Windows x64.",
    "The hold is off: Discord updates by itself.": "A retenção está desligada: o Discord se atualiza sozinho.",
    "Turned on. Restart Discord to start holding.": "Ligada. Reinicie o Discord para começar a reter.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Sem retenção: o atualizador do Discord não carregou do jeito que a retenção espera, então o Discord se atualiza sozinho.",
    "Update allowed: Discord installs it at its next start.": "Atualização permitida: o Discord a instala no próximo início.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "A retenção acabou sozinha depois do número máximo de dias: o Discord se atualiza sozinho.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Sem retenção: esta instalação está no meio de uma atualização, então o atualizador do Discord é deixado em paz.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "Nenhuma atualização em espera conhecida: o servidor de atualizações do Discord ainda não foi consultado.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Interface web: não retida, cada início ou recarga do Discord carrega a mais recente.",
    "The newest web build is the one you are running.": "A build web mais recente é a que você está usando.",
    "A newer web build is out: the next start or reload of Discord loads it.": "Saiu uma build web mais recente: o próximo início ou recarga do Discord a carrega.",
    "Reading the state of the hold": "Lendo o estado da retenção",
    "Check now": "Verificar agora",
    "Update now": "Atualizar agora",

    // the two choices
    "Update Discord now?": "Atualizar o Discord agora?",
    "Newer native modules will replace the ones you have.": "Módulos nativos mais recentes vão substituir os que você tem.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "O Discord reinicia e instala a atualização. Uma atualização pode mudar o código em que este mod se engancha: layouts feitos com o construtor de interface podem quebrar até serem ajustados.",
    "The restart also loads the newest web interface, as every start of Discord does.": "A reinicialização também carrega a interface web mais recente, como todo início do Discord.",
    "Later": "Depois",
    "The hold could not be lifted. Turn the option off to update.": "Não foi possível remover a retenção. Desligue a opção para atualizar.",

    // notifications
    "Discord update waiting": "Atualização do Discord em espera",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Módulos nativos mais recentes do Discord estão retidos. Clique para escolher: atualizar agora ou depois.",
    "New Discord web build": "Nova build web do Discord",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Retendo o Discord $1."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Em espera: Discord $1, vista pela primeira vez em $2. A retenção acaba sozinha em $3."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "Em espera: Discord $1, vista pela primeira vez em $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "Em espera: módulos nativos mais recentes, vistos pela primeira vez em $1. A retenção acaba sozinha em $2."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "Em espera: módulos nativos mais recentes, vistos pela primeira vez em $1."],
    [/^No update waiting, checked on (.+)\.$/, "Nenhuma atualização em espera, verificado em $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Não foi possível consultar o servidor de atualizações do Discord: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Interface web: build $1, carregada aqui desde $2. Não é retida: cada início ou recarga do Discord carrega a mais recente."],
    [/^Discord (\S+) will replace (\S+)\.$/, "O Discord $1 vai substituir o $2."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "O Discord $1 está retido, você tem o $2. Clique para escolher: atualizar agora ou depois."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "O Discord carregou a build web $1, antes era a $2. Se algo na interface parecer estranho, esta é a causa provável."],
];

export default { strings, rules } satisfies PluginStrings;
