/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { PluginStrings, Rule, Strings } from "../../../lingua/types";

/** French strings of the scam shield, merged into the Chat plugin's. Domain names stay as they are. */
const strings: Strings = {
    "Scam Shield": "Bouclier anti-arnaque",
    "Scam Shield Files": "Bouclier anti-arnaque : fichiers",
    "Scam Shield Trusted": "Bouclier anti-arnaque : domaines de confiance",
    "Say under a message when a link, a file or the wording looks like a scam, and ask again before opening it. Checked on this PC only: nothing is sent anywhere": "Indique sous un message quand un lien, un fichier ou le texte ressemble à une arnaque, et redemande confirmation avant de l'ouvrir. Vérifié sur ce PC uniquement : rien n'est envoyé",
    "Scam shield: also read file names (programs, double extensions like photo.jpg.exe, names written to hide the real type)": "Bouclier anti-arnaque : lit aussi les noms de fichiers (programmes, doubles extensions comme photo.jpg.exe, noms écrits pour cacher le vrai type)",
    "Scam shield: domains it stays silent about, comma separated ('Trust this domain' under a warning adds here)": "Bouclier anti-arnaque : domaines sur lesquels il reste silencieux, séparés par des virgules (« Faire confiance à ce domaine » sous un avertissement ajoute ici)",
    "Careful": "Attention",
    "Looks like a scam": "Ressemble à une arnaque",
    "Likely a scam": "Arnaque probable",
    "Trust this domain": "Faire confiance à ce domaine",
    "This link hides an IP address behind a number": "Ce lien cache une adresse IP derrière un nombre",
    "This link goes to a bare IP address instead of a site name": "Ce lien mène à une adresse IP brute au lieu d'un nom de site",
    "This domain mixes alphabets to look like another one": "Ce domaine mélange des alphabets pour ressembler à un autre",
    "This domain is made of bait words": "Ce domaine est fait de mots appâts",
    "This link downloads a program": "Ce lien télécharge un programme",
    "This file name is written to hide its real type": "Le nom de ce fichier est écrit pour cacher son vrai type",
    "This file pretends to be a picture or a document, but it is a program": "Ce fichier se fait passer pour une image ou un document, mais c'est un programme",
    "This file type runs when opened and is rarely sent for a good reason": "Ce type de fichier s'exécute à l'ouverture et est rarement envoyé pour une bonne raison",
    "This file is a program: open it only if you trust who sent it": "Ce fichier est un programme : ne l'ouvre que si tu fais confiance à l'expéditeur",
    "This file is named like a scam tool": "Ce fichier porte le nom d'un outil d'arnaque",
    "Reads like the free Nitro scam": "Ressemble à l'arnaque du Nitro gratuit",
    "Reads like the \"I accidentally reported you\" scam": "Ressemble à l'arnaque « je t'ai signalé par erreur »",
    "Reads like the \"try my game\" scam": "Ressemble à l'arnaque « essaie mon jeu »",
    "Reads like a gift card scam": "Ressemble à une arnaque aux cartes cadeaux",
    "Reads like a crypto giveaway scam": "Ressemble à une arnaque au cadeau de cryptomonnaies",
    "Reads like the QR code login scam": "Ressemble à l'arnaque de la connexion par code QR",
    "Reads like a fake account warning": "Ressemble à un faux avertissement sur le compte",
    "Reads like a skin giveaway scam": "Ressemble à une arnaque au don de skins",
    "Reads like adult spam": "Ressemble à du spam pour adultes",
    "Reads like the \"is this you?\" bait": "Ressemble à l'appât « c'est toi ? »",
    "Pings everyone": "Mentionne tout le monde",
};

const rules: Rule[] = [
    [/^This domain imitates (\S+) with look-alike letters$/, "Ce domaine imite $1 avec des lettres qui se ressemblent"],
    [/^This domain imitates (\S+)$/, "Ce domaine imite $1"],
    [/^This address starts like (\S+) but belongs to (\S+)$/, "Cette adresse commence comme $1 mais appartient à $2"],
    [/^The real address is the part after the @: (\S+)$/, "La vraie adresse est la partie après le @ : $1"],
    [/^The link text shows (\S+) but it opens (\S+)$/, "Le texte du lien affiche $1 mais ouvre $2"],
    [/^This domain uses the name of (\S+) but is not the real one$/, "Ce domaine utilise le nom de $1 mais n'est pas le vrai"],
    [/^This link shows (\S+) in its path but belongs to (\S+)$/, "Ce lien affiche $1 dans son chemin mais appartient à $2"],
    [/^Sends you to (\S+)$/, "T'envoie vers $1"],
    [/^Trust (\S+)$/, "Faire confiance à $1"],
];

export default { strings, rules } satisfies PluginStrings;
