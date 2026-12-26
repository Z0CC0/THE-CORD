/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The lists the scam shield reasons on. Plain data, no Discord imports: detect.ts runs outside Discord too.
// Nothing here is downloaded or updated at runtime: what the shield knows is what is written in this file.

export interface Brand {
    /** How the reasons name it. */
    display: string;
    /** Distinctive names: a domain that contains one, or a near miss of one, is about this brand. */
    keys: string[];
    /** Short or everyday names: only counted when they stand alone ("steam-gift", not "upstream"). No typo search. */
    exactOnly?: string[];
    /** Registrable domains that really belong to the brand. */
    official: string[];
    /** The bare name on any country ending is theirs too (google.it, amazon.de). */
    anyCountry?: boolean;
}

export const BRANDS: Brand[] = [
    {
        display: "discord.com",
        keys: ["discord", "discordapp"],
        official: [
            "discord.com", "discord.gg", "discord.gift", "discord.gifts", "discord.media", "discord.new", "discord.dev",
            "discord.co", "discord.app", "discord.store", "discord.tools", "discord.design", "discordapp.com",
            "discordapp.net", "discordapp.io", "discordcdn.com", "discordstatus.com", "discordmerch.com",
            "discordpartygames.com", "discord-activities.com", "discordactivities.com", "discordsays.com",
            "discordsez.com", "discordquests.com", "dis.gd", "airhorn.solutions", "airhornbot.com",
            "bigbeans.solutions", "watchanimeattheoffice.com"
        ]
    },
    {
        display: "steamcommunity.com",
        keys: ["steamcommunity", "steampowered"],
        exactOnly: ["steam"],
        official: [
            "steamcommunity.com", "steampowered.com", "steamstatic.com", "steamusercontent.com", "steamcontent.com",
            "steamgames.com", "steam-chat.com", "steamdeck.com", "steamserver.net", "valvesoftware.com", "s.team"
        ]
    },
    { display: "epicgames.com", keys: ["epicgames"], official: ["epicgames.com", "epicgames.dev", "unrealengine.com", "fortnite.com"] },
    { display: "roblox.com", keys: ["roblox"], official: ["roblox.com", "rbxcdn.com", "rblx.co", "robloxlabs.com", "roblox.cn"] },
    { display: "twitch.tv", keys: ["twitch"], official: ["twitch.tv", "twitch.com", "ttvnw.net", "jtvnw.net", "twitchcdn.net", "twitchsvc.net"] },
    { display: "riotgames.com", keys: ["riotgames"], official: ["riotgames.com", "leagueoflegends.com", "playvalorant.com", "pvp.net"] },
    { display: "faceit.com", keys: ["faceit"], official: ["faceit.com", "faceit-cdn.net"] },
    { display: "minecraft.net", keys: [], exactOnly: ["minecraft"], official: ["minecraft.net", "mojang.com"] },
    { display: "playstation.com", keys: ["playstation"], official: ["playstation.com", "playstation.net", "sonyentertainmentnetwork.com"] },
    { display: "nintendo.com", keys: ["nintendo"], official: ["nintendo.com", "nintendo.net"], anyCountry: true },
    { display: "ubisoft.com", keys: ["ubisoft"], official: ["ubisoft.com", "ubi.com"] },

    { display: "paypal.com", keys: ["paypal"], official: ["paypal.com", "paypal.me", "paypalobjects.com"], anyCountry: true },
    { display: "revolut.com", keys: ["revolut"], official: ["revolut.com", "revolut.me"] },
    { display: "satispay.com", keys: ["satispay"], official: ["satispay.com"] },
    { display: "poste.it", keys: ["posteitaliane", "postepay"], exactOnly: ["poste"], official: ["poste.it", "postepay.it", "posteitaliane.it"] },
    { display: "intesasanpaolo.com", keys: ["intesasanpaolo"], official: ["intesasanpaolo.com"] },
    { display: "unicredit.it", keys: ["unicredit"], official: ["unicredit.it", "unicredit.eu", "unicreditgroup.eu"] },

    { display: "metamask.io", keys: ["metamask"], official: ["metamask.io"] },
    { display: "coinbase.com", keys: ["coinbase"], official: ["coinbase.com"] },
    { display: "binance.com", keys: ["binance"], official: ["binance.com", "binance.us", "binance.org", "binance.info", "bnbchain.org"] },
    { display: "opensea.io", keys: ["opensea"], official: ["opensea.io"] },
    { display: "trustwallet.com", keys: ["trustwallet"], official: ["trustwallet.com"] },
    { display: "uniswap.org", keys: ["uniswap"], official: ["uniswap.org"] },
    { display: "pancakeswap.finance", keys: ["pancakeswap"], official: ["pancakeswap.finance"] },
    { display: "walletconnect.com", keys: ["walletconnect"], official: ["walletconnect.com", "walletconnect.org", "walletconnect.network"] },
    { display: "etherscan.io", keys: ["etherscan"], official: ["etherscan.io"] },
    { display: "kucoin.com", keys: ["kucoin"], official: ["kucoin.com"] },
    { display: "ledger.com", keys: [], exactOnly: ["ledger"], official: ["ledger.com"] },
    { display: "kraken.com", keys: [], exactOnly: ["kraken"], official: ["kraken.com"] },
    { display: "bybit.com", keys: [], exactOnly: ["bybit"], official: ["bybit.com"] },

    {
        display: "google.com",
        keys: ["google"],
        official: [
            "google.com", "goo.gl", "g.co", "google.dev", "googleusercontent.com", "googleapis.com", "gstatic.com",
            "withgoogle.com", "googleblog.com", "googlevideo.com", "gmail.com", "android.com", "chromium.org"
        ],
        anyCountry: true
    },
    { display: "youtube.com", keys: ["youtube"], official: ["youtube.com", "youtu.be", "ytimg.com", "youtube-nocookie.com", "youtubekids.com"], anyCountry: true },
    {
        display: "microsoft.com",
        keys: ["microsoft"],
        exactOnly: ["xbox"],
        official: [
            "microsoft.com", "live.com", "office.com", "microsoftonline.com", "windows.com", "xbox.com", "outlook.com",
            "sharepoint.com", "onedrive.com", "1drv.ms", "aka.ms", "msn.com", "bing.com", "azure.com",
            "visualstudio.com", "office365.com", "microsoft365.com", "skype.com", "linkedin.com", "asp.net"
        ],
        anyCountry: true
    },
    { display: "apple.com", keys: ["appleid", "icloud"], exactOnly: ["apple"], official: ["apple.com", "icloud.com", "apple.co", "me.com", "mzstatic.com"], anyCountry: true },
    {
        display: "amazon.com",
        keys: ["amazon"],
        official: ["amazon.com", "amzn.to", "amzn.eu", "amzn.com", "a.co", "media-amazon.com", "primevideo.com", "amazon.dev"],
        anyCountry: true
    },
    { display: "netflix.com", keys: ["netflix"], official: ["netflix.com", "nflxvideo.net", "nflximg.net", "nflxext.com"], anyCountry: true },
    { display: "instagram.com", keys: ["instagram"], official: ["instagram.com", "instagr.am", "cdninstagram.com", "ig.me"], anyCountry: true },
    { display: "facebook.com", keys: ["facebook"], official: ["facebook.com", "fb.com", "fb.me", "fbcdn.net", "fb.watch", "fb.gg", "messenger.com", "m.me", "meta.com"], anyCountry: true },
    { display: "whatsapp.com", keys: ["whatsapp"], official: ["whatsapp.com", "whatsapp.net", "wa.me"] },
    { display: "telegram.org", keys: ["telegram"], official: ["telegram.org", "telegram.me", "telegram.dog", "t.me", "telegra.ph"] },
    { display: "tiktok.com", keys: ["tiktok"], official: ["tiktok.com", "tiktokcdn.com", "tiktokv.com"] },
    { display: "twitter.com", keys: ["twitter"], official: ["twitter.com", "x.com", "t.co", "twimg.com"], anyCountry: true },
    { display: "spotify.com", keys: ["spotify"], official: ["spotify.com", "spotify.link", "spoti.fi", "scdn.co", "spotifycdn.com"], anyCountry: true },
    {
        display: "github.com",
        keys: ["github"],
        official: ["github.com", "github.io", "githubusercontent.com", "githubassets.com", "github.dev", "github.blog", "githubstatus.com", "ghcr.io", "git.io"]
    }
];

/** Only these are so distinctive that a foreign domain containing them is a warning by itself. */
export const STRICT_KEYS = new Set(["steamcommunity", "steampowered", "discordapp"]);

/**
 * Real words and real names one typo away from a brand name: never read as an imitation
 * (discard, finance, the revolt.chat app, PayPay in Japan, the telegraf tool...).
 */
export const NOT_TYPOS = new Set([
    "discard", "discords", "goggle", "googol", "finance", "finances", "switch", "witch", "twister", "titter",
    "telegraph", "telegraf", "telegrama", "paypay", "papal", "revolt", "revolute", "facet", "faucet", "cloud",
    "amazons", "amazone", "youtuber", "twitcher"
]);

/**
 * Third-party sites that carry a brand name or a bait word in their own name and are what they say they are.
 * Matched on the registrable domain, or on the whole host when the entry has more labels.
 */
export const KNOWN_SAFE = new Set([
    // around Discord
    "discord.js.org", "discordjs.guide", "discordpy.readthedocs.io", "discord.me", "discords.com", "discord.id",
    "discordbotlist.com", "discordservers.com", "discord.bots.gg", "discordlookup.com", "discordhome.com",
    "discordtemplates.me", "discordstatus.com", "betterdiscord.app", "vencord.dev", "top.gg", "disboard.org",
    "discohook.org", "emoji.gg", "discord.band", "discordbots.org", "discordemoji.com", "discord.fish",
    "discord-api-types.dev", "discord.wiki",
    // around Steam and games
    "steamdb.info", "steamcharts.com", "steamgriddb.com", "steamspy.com", "steamladder.com", "steamid.io",
    "steamidfinder.com", "steamrep.com", "steam.tools", "steamgifts.com", "steamtrades.com", "steamcardexchange.net",
    "steamanalyst.com", "steam-tracker.com", "steamhunters.com", "steamdeckhq.com", "steamunlocked.net",
    "robloxscripts.com", "rolimons.com", "twitchtracker.com", "twitchmetrics.net", "minecraftforum.net",
    "minecraft.wiki", "planetminecraft.com", "minecraftskins.com", "curseforge.com", "modrinth.com",
    "instant-gaming.com", "gog.com", "itch.io", "humblebundle.com", "nexusmods.com", "isthereanydeal.com",
    // media, social, reference
    "tenor.com", "giphy.com", "imgur.com", "reddit.com", "redd.it", "redditmedia.com", "wikipedia.org",
    "wikimedia.org", "fandom.com", "twitch.tv", "vimeo.com", "dailymotion.com", "soundcloud.com", "bandcamp.com",
    "fxtwitter.com", "vxtwitter.com", "fixupx.com", "fixvx.com", "nitter.net", "bsky.app", "mastodon.social",
    "threads.net", "pinterest.com", "tumblr.com", "medium.com", "substack.com", "archive.org", "stackoverflow.com",
    "stackexchange.com", "superuser.com", "npmjs.com", "pypi.org", "gitlab.com", "bitbucket.org", "codeberg.org",
    "mozilla.org", "developer.mozilla.org", "cloudflare.com", "notion.so", "trello.com", "figma.com", "canva.com",
    "openai.com", "chatgpt.com", "claude.ai", "anthropic.com", "deepl.com", "speedtest.net",
    "nitropdf.com", "gonitro.com", "nitrotype.com", "nitrado.net", "nitro.build",
    // shops and travel
    "ebay.com", "ebay.it", "subito.it", "vinted.it", "aliexpress.com", "booking.com", "airbnb.com", "airbnb.it",
    "trenitalia.com", "italotreno.it", "ryanair.com", "zalando.it", "ikea.com", "mediaworld.it", "unieuro.it",
    "giftcards.com", "mygiftcardsupply.com", "eneba.com", "g2a.com", "kinguin.net",
    // Italian news and services
    "repubblica.it", "corriere.it", "ansa.it", "ilpost.it", "gazzetta.it", "lastampa.it", "ilsole24ore.com",
    "fanpage.it", "mediaset.it", "rainews.it", "rai.it", "raiplay.it", "ilfattoquotidiano.it", "sky.it",
    "ilmessaggero.it", "ilgiornale.it", "open.online", "wired.it", "hdblog.it", "tomshw.it", "multiplayer.it",
    "everyeye.it", "spaziogames.it", "punto-informatico.it", "dday.it", "tuttosport.com", "corrieredellosport.it",
    "ilmeteo.it", "3bmeteo.com", "gov.it", "inps.it", "agenziaentrate.gov.it", "pagopa.gov.it",
    // international news and tech
    "bbc.com", "bbc.co.uk", "cnn.com", "nytimes.com", "theguardian.com", "reuters.com", "theverge.com",
    "arstechnica.com", "techcrunch.com", "wired.com", "engadget.com", "pcgamer.com", "ign.com", "kotaku.com",
    "eurogamer.net", "polygon.com", "bleepingcomputer.com", "howtogeek.com", "tomshardware.com"
]);

/** Short links: fine alone, but they hide where they go, which counts next to a scam script. */
export const SHORTENERS = new Set([
    "bit.ly", "tinyurl.com", "is.gd", "v.gd", "cutt.ly", "rb.gy", "shorturl.at", "tiny.cc", "ow.ly", "rebrand.ly",
    "s.id", "t.ly", "lnkd.in", "buff.ly", "shorturl.asia", "u.to", "clck.ru", "urlz.fr", "kutt.it", "short.io",
    "bitly.com", "linktr.ee", "tr.ee", "surl.li", "goo.su", "qr.ae", "dub.sh", "bl.ink"
]);

/** Places anyone can upload a file to: fine alone, but a "try my game" script next to one is the scam. */
export const FILE_HOSTS = new Set([
    "mediafire.com", "mega.nz", "mega.io", "dropbox.com", "dropboxusercontent.com", "gofile.io", "anonfiles.com",
    "catbox.moe", "files.catbox.moe", "litterbox.catbox.moe", "pixeldrain.com", "wetransfer.com", "we.tl",
    "drive.google.com", "docs.google.com", "sendspace.com", "zippyshare.com", "krakenfiles.com", "workupload.com",
    "file.io", "transfer.sh", "1fichier.com", "bayfiles.com", "onedrive.live.com", "box.com", "terabox.com",
    "filebin.net", "send.cm", "buzzheavier.com", "ufile.io", "uploadhaven.com", "pastebin.com", "rentry.co"
]);

/**
 * Suffixes under which the next label is chosen by whoever signs up: for these the "domain" is that label,
 * and the suffix says nothing about who runs the page.
 */
export const HOSTING_SUFFIXES = [
    "github.io", "gitlab.io", "pages.dev", "workers.dev", "r2.dev", "vercel.app", "netlify.app", "web.app",
    "firebaseapp.com", "herokuapp.com", "blogspot.com", "weebly.com", "wixsite.com", "wordpress.com", "glitch.me",
    "repl.co", "replit.app", "replit.dev", "onrender.com", "surge.sh", "ngrok.io", "ngrok-free.app", "ngrok.app",
    "trycloudflare.com", "azurewebsites.net", "cloudfront.net", "appspot.com", "web.core.windows.net",
    "blob.core.windows.net", "godaddysites.com", "square.site", "webflow.io", "framer.app", "framer.website",
    "carrd.co", "notion.site", "neocities.org", "000webhostapp.com", "duckdns.org", "ddns.net", "no-ip.org",
    "hopto.org", "zapto.org", "sytes.net", "js.org", "readthedocs.io", "fly.dev", "deno.dev", "railway.app",
    "pythonanywhere.com", "infinityfreeapp.com", "rf.gd", "epizy.com", "altervista.org", "my.canva.site",
    "start.page", "translate.goog", "amplifyapp.com", "codesandbox.io", "stackblitz.io", "playit.gg"
];

/** Endings that cost next to nothing and show up in scam domains far more than anywhere else. Only adds to another sign. */
export const CHEAP_ENDINGS = new Set([
    "xyz", "top", "click", "site", "online", "icu", "cf", "tk", "ml", "ga", "gq", "cyou", "rest", "fun", "buzz",
    "monster", "quest", "sbs", "cfd", "bond", "lol", "gift", "gifts", "ru", "su", "pw", "ws", "cc", "vip", "live",
    "store", "shop", "club", "work", "link", "website", "space", "host", "press", "win", "bid", "loan", "men",
    "stream", "download", "racing", "date", "review", "party", "trade", "science", "cam", "skin", "hair"
]);

/** Words scam domains are built from, with their weight. Counted only on domains that are not official or known. */
export const BAIT_WORDS: Record<string, number> = {
    nitro: 25, robux: 25, vbucks: 25, airdrop: 25,
    gift: 15, gifts: 15, free: 15, claim: 15, giveaway: 15, giveaways: 15, verify: 15, verification: 15,
    generator: 15, gratis: 15, regalo: 15, omaggio: 15, verifica: 15, premio: 15, rimborso: 15,
    reward: 10, rewards: 10, bonus: 10, promo: 10, login: 10, signin: 10, secure: 10, security: 10, wallet: 10,
    skins: 10, drop: 10, drops: 10, premium: 10, hack: 10, accesso: 10, accedi: 10, sicurezza: 10, bloccato: 10,
    account: 5, boost: 5, trade: 5, tradeoffer: 10, support: 5, supporto: 5, assistenza: 5, pagamento: 5, conto: 5
};

/** Bait words with no honest use next to another bait word on a domain nobody knows. */
export const HARD_BAIT = new Set(["nitro", "robux", "vbucks"]);

/** Filler words scam domains glue to a name; they carry no weight, they only help read "getdiscordapp" as words. */
export const GLUE_WORDS = [
    "app", "apps", "event", "events", "store", "shop", "get", "official", "help", "community", "online", "web",
    "site", "auth", "pay", "hub", "club", "pro", "vip", "now", "new", "my", "the", "com", "net", "org", "id",
    "team", "center", "service", "services", "portal", "page", "info", "news", "play", "game", "games", "client",
    "card", "cards", "code", "codes", "offer", "offers", "open", "live", "best", "top", "win", "for", "you", "your"
];

/** What a double extension hides behind: the "harmless" half of photo.jpg.exe. */
export const DECOY_EXTENSIONS = new Set([
    "jpg", "jpeg", "png", "gif", "webp", "bmp", "heic", "mp4", "mov", "mkv", "avi", "webm", "mp3", "wav", "ogg",
    "flac", "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "rtf", "odt", "csv", "zip", "rar", "7z"
]);

/** Almost never sent in a chat for a good reason: shortcuts, screensavers and script hosts that run on double click. */
export const RARE_EXECUTABLES = new Set([
    "scr", "pif", "hta", "lnk", "vbs", "vbe", "jse", "wsf", "wsh", "cpl", "com", "msc", "scf", "url", "gadget",
    "application", "jnlp", "sct", "shb", "shs", "chm", "inf", "msp", "mst", "ws", "appref-ms", "library-ms"
]);

/** Programs and installers: normal between friends, so a note and nothing more unless something else is off. */
export const PROGRAMS = new Set([
    "exe", "msi", "msix", "msixbundle", "appx", "appxbundle", "bat", "cmd", "ps1", "jar", "apk", "xapk", "dll",
    "dmg", "pkg", "app", "deb", "rpm", "appimage", "run", "reg", "docm", "xlsm", "pptm", "dotm", "xlam", "xll",
    "iso", "img", "vhd", "vhdx"
]);

/** Run when opened but shared as source all the time: silent alone, counted behind a decoy extension. */
export const SCRIPTS = new Set(["js", "mjs", "py", "pyw", "sh", "php", "pl", "rb", "lua", "ahk", "html", "htm", "svg"]);

export const ARCHIVES = new Set(["zip", "rar", "7z", "tar", "gz", "tgz", "xz", "bz2", "cab", "ace", "arj"]);

/** File names that announce what the program is for. */
export const FILE_BAIT = /nitro|free.?gift|gift.?card|giveaway|generator|token.?(grab|log|steal)|grabber|stealer|checker|robux|vbucks|steam.?(gift|wallet|key)/i;

/**
 * Endings accepted when the visible text of a masked link is read as a domain. Deliberately short of
 * file-like ones (md, js, py, sh, rs, zip, mov): "README.md" is a file name, not Moldova.
 */
export const TEXT_ENDINGS = new Set([
    "com", "net", "org", "gg", "gift", "io", "co", "tv", "me", "it", "ru", "uk", "de", "fr", "es", "xyz", "app",
    "dev", "info", "biz", "us", "eu", "ly", "to", "be", "link", "store", "shop", "online", "site", "top", "club",
    "pro", "cc", "ws", "tk", "ai", "gl", "media", "games", "live", "nl", "pl", "br", "jp", "kr", "cn", "ch", "at",
    "ca", "au", "in", "se", "no", "fi", "pt", "tr", "ua", "edu", "gov", "finance", "team", "page", "cloud", "tech"
]);

/** Look-alike letters from other alphabets, folded to the Latin letter they pass for. */
export const CONFUSABLES: Record<string, string> = {
    // Cyrillic
    "а": "a", "в": "b", "с": "c", "ԁ": "d", "е": "e", "ё": "e", "є": "e", "һ": "h", "н": "h", "і": "i", "ї": "i",
    "ј": "j", "к": "k", "ӏ": "l", "м": "m", "п": "n", "о": "o", "р": "p", "ԛ": "q", "г": "r", "ѕ": "s", "т": "t",
    "у": "y", "ү": "y", "ѵ": "v", "ԝ": "w", "ш": "w", "х": "x", "з": "3", "ь": "b", "ц": "u",
    // Greek
    "α": "a", "β": "b", "γ": "y", "ε": "e", "η": "n", "ι": "i", "κ": "k", "μ": "u", "ν": "v", "ο": "o", "ρ": "p",
    "σ": "o", "τ": "t", "υ": "u", "χ": "x", "ω": "w",
    // Latin look-alikes that NFD does not split
    "ı": "i", "ł": "l", "ø": "o", "đ": "d", "ɡ": "g", "ɑ": "a", "ƅ": "b", "ɩ": "i", "ʀ": "r", "ѡ": "w", "ꜱ": "s",
    "ᴅ": "d", "ɪ": "i", "ᴏ": "o", "ᴄ": "c", "ᴇ": "e", "ᴛ": "t", "ᴍ": "m", "ᴀ": "a", "ʟ": "l", "ɴ": "n"
};
