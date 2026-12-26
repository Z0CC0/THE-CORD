/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** Italian strings of "Discord updates only after you confirm" (Sistema), picked up by the Lingua plugin. */
const strings: Strings = {
    // option titles (generated from the option keys) and descriptions
    "Hold Discord Updates": "Aggiornamenti di Discord solo dopo conferma",
    "Keep Discord's desktop app and its native modules at the version you have until you confirm an update, and tell you when one is waiting (Windows only, starts at the next restart). The web interface, which Discord loads from its servers at every start, is not held": "Tiene l'app desktop di Discord e i suoi moduli nativi alla versione che hai finché non confermi un aggiornamento, e ti avvisa quando ce n'è uno in attesa (solo Windows, parte dal prossimo riavvio). L'interfaccia web, che Discord scarica dai suoi server a ogni avvio, non viene trattenuta",
    "Hold Max Days": "Giorni massimi di attesa",
    "Days an update can be kept waiting before the hold ends by itself. An old version misses security fixes and drifts away from what Discord's servers expect, so the wait always has an end": "Giorni per cui un aggiornamento può restare in attesa prima che il blocco finisca da solo. Una versione vecchia non ha le correzioni di sicurezza e si allontana da ciò che i server di Discord si aspettano, quindi l'attesa ha sempre una fine",
    "Warn Web Build Change": "Avvisa quando cambia la build web",
    "Tell you at start when Discord has loaded a new build of its web interface, the part that cannot be held and that interface hooks depend on (expect it about once a day)": "Ti avvisa all'avvio quando Discord ha caricato una nuova build della sua interfaccia web, la parte che non si può trattenere e da cui dipendono gli agganci dell'interfaccia (succede circa una volta al giorno)",

    // status panel in the plugin's settings
    "Not available here: the hold was written and checked only for Discord on Windows x64.": "Qui non disponibile: il blocco è stato scritto e verificato solo per Discord su Windows x64.",
    "The hold is off: Discord updates by itself.": "Il blocco è spento: Discord si aggiorna da solo.",
    "Turned on. Restart Discord to start holding.": "Acceso. Riavvia Discord per iniziare a trattenere gli aggiornamenti.",
    "Not holding: Discord's updater did not load the way the hold expects, so Discord updates by itself.": "Blocco non attivo: l'updater di Discord non si è caricato nel modo che il blocco si aspetta, quindi Discord si aggiorna da solo.",
    "Update allowed: Discord installs it at its next start.": "Aggiornamento consentito: Discord lo installa al prossimo avvio.",
    "The hold has ended by itself after the maximum number of days: Discord updates by itself.": "Il blocco è finito da solo dopo il numero massimo di giorni: Discord si aggiorna da solo.",
    "Not holding: this install is in the middle of an update, so Discord's updater is left alone.": "Blocco non attivo: questa installazione è a metà di un aggiornamento, quindi l'updater di Discord viene lasciato fare.",
    "No update waiting that is known of: Discord's update server has not been asked yet.": "Nessun aggiornamento in attesa che si sappia: il server degli aggiornamenti di Discord non è ancora stato interrogato.",
    "Web interface: not held, every start or reload of Discord loads the newest one.": "Interfaccia web: non trattenuta, ogni avvio o ricaricamento di Discord carica la più recente.",
    "The newest web build is the one you are running.": "La build web più recente è quella che stai usando.",
    "A newer web build is out: the next start or reload of Discord loads it.": "È uscita una build web più recente: il prossimo avvio o ricaricamento di Discord la carica.",
    "Reading the state of the hold": "Lettura dello stato del blocco",
    "Check now": "Controlla ora",
    "Update now": "Aggiorna ora",

    // the two choices
    "Update Discord now?": "Aggiornare Discord adesso?",
    "Newer native modules will replace the ones you have.": "Moduli nativi più recenti sostituiranno quelli che hai.",
    "Discord restarts and installs the update. An update can change the code this mod hooks into: layouts made with the interface builder may break until they are adjusted.": "Discord si riavvia e installa l'aggiornamento. Un aggiornamento può cambiare il codice a cui questa mod si aggancia: i layout fatti con il costruttore di interfaccia possono rompersi finché non vengono sistemati.",
    "The restart also loads the newest web interface, as every start of Discord does.": "Il riavvio carica anche l'interfaccia web più recente, come ogni avvio di Discord.",
    "Later": "Più tardi",
    "The hold could not be lifted. Turn the option off to update.": "Non è stato possibile togliere il blocco. Spegni l'opzione per aggiornare.",

    // notifications
    "Discord update waiting": "Aggiornamento di Discord in attesa",
    "Newer native modules for Discord are held back. Click to choose: update now or later.": "Moduli nativi più recenti per Discord sono trattenuti. Clicca per scegliere: aggiorna ora o più tardi.",
    "New Discord web build": "Nuova build web di Discord",
};

/** Texts with versions, dates or build numbers in them. The longer "Waiting" sentences come first. */
const rules: Rule[] = [
    [/^Holding Discord (\S+)\.$/, "Discord $1 trattenuto."],
    [/^Waiting: Discord (\S+), first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "In attesa: Discord $1, visto la prima volta il $2. Il blocco finisce da solo il $3."],
    [/^Waiting: Discord (\S+), first seen on (.+)\.$/, "In attesa: Discord $1, visto la prima volta il $2."],
    [/^Waiting: newer native modules, first seen on (.+?)\. The hold ends by itself on (.+)\.$/, "In attesa: moduli nativi più recenti, visti la prima volta il $1. Il blocco finisce da solo il $2."],
    [/^Waiting: newer native modules, first seen on (.+)\.$/, "In attesa: moduli nativi più recenti, visti la prima volta il $1."],
    [/^No update waiting, checked on (.+)\.$/, "Nessun aggiornamento in attesa, controllato il $1."],
    [/^Discord's update server could not be asked: (.+)$/, "Non è stato possibile interrogare il server degli aggiornamenti di Discord: $1"],
    [/^Web interface: build (\S+), loaded here since (.+?)\. It is not held: every start or reload of Discord loads the newest one\.$/, "Interfaccia web: build $1, caricata qui dal $2. Non è trattenuta: ogni avvio o ricaricamento di Discord carica la più recente."],
    [/^Discord (\S+) will replace (\S+)\.$/, "Discord $1 sostituirà $2."],
    [/^Discord (\S+) is held back, you have (\S+)\. Click to choose: update now or later\.$/, "Discord $1 è trattenuto, tu hai $2. Clicca per scegliere: aggiorna ora o più tardi."],
    [/^Discord loaded web build (\S+), it was (\S+)\. If part of the interface looks off, this is the likely cause\.$/, "Discord ha caricato la build web $1, prima era la $2. Se qualcosa dell'interfaccia sembra fuori posto, la causa probabile è questa."],
];

export default { strings, rules } satisfies PluginStrings;
