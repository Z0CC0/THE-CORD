# Scudo (scam shield)

Part of the Chat plugin. Chat removes Discord's two generic popups ("untrusted domain", "potentially dangerous download"), which trigger on everything and so nobody reads them. Scudo puts the warning back only where it is needed: it speaks when a link, a file or a message really looks like a scam, and stays silent on the rest.

## What it does

- **Line under the message**: level ("Careful", "Looks like a scam", "Likely a scam"), at most two reasons in simple words ("This domain imitates discord.com"), and two ways out: "Trust this domain" (silence forever on that domain) and "Dismiss" (closes that message's line until the restart).
- **Confirmation on click**: for links and files flagged at warning or danger level Discord's popup comes back. For everything else the popup stays off as before.
- It does not delete, hide or block anything.
- Your own messages are not judged (the line does not appear; the confirmation on click still applies).
- Everything is local: no link, file name or text leaves the PC. No downloaded lists: what Scudo knows is written in `data.ts`.

## What it looks at

- **Links**: a domain that imitates a known one (typo, swapped or doubled letters, digits in place of letters, `rn` for `m`, letters from other alphabets, punycode, mixed alphabets); a real domain put in front of a fake one (`discord.com.something.ru`); the @ trick (`https://discord.com@site.tld`); a masked link whose text shows one domain and opens another; a bare IP address or one hidden behind a number; a brand name plus bait words (nitro, gift, free, verify...) on an unofficial domain; a link that downloads a program.
- **Files**: double extension (`photo.jpg.exe`), a name written to hide the type (reversal character, invisible characters, a row of spaces before the extension), types that run when opened and almost never have a good reason to be in a chat (`.scr`, `.lnk`, `.hta`, `.vbs`...), ordinary programs (`.exe`, `.msi`, `.bat`, `.jar`...: only a note).
- **Text**, in Italian and English: free Nitro, "I reported you by mistake", "try my game", gift cards, crypto giveaways and casino promo codes, login with a QR code, fake notice about the account, free skins and "vote for my team", adult spam, "is this you in this video?". For bots and webhooks links and files are read, not the text.
- The real domains are listed and never trigger anything (discord.com, discord.gg, discord.gift, discordapp.com, steamcommunity.com, steampowered.com, and so on), and so are third-party sites that carry a brand in their name (discord.js.org, steamdb.info...).

## Levels

Every signal has a weight; the message is its heaviest link or file, plus the text, plus how they go together (script + link to an unknown site, script + program, mention of everyone). "Script" here means a known scam wording. Thresholds: note 30, warning 55, danger 85. A weak signal alone stays below the note. Text alone does not go above the note, except for the scripts that begin with words (the complete "I reported you by mistake", QR with an image, fake staff with three typical phrases). If the message talks about a scam ("watch out", "scam", "do not click", and the Italian equivalents) the text weighs half and is not added to the link.

## Options (Settings > THE CORD > Plugins > Chat)

- `scamShield` (on): the shield. The line follows the switch at once; the confirmation on click is a patch, so it needs a restart.
- `scamShieldFiles` (on): also reads file names.
- `scamShieldTrusted`: the trusted domains, separated by commas. "Trust this domain" adds here; ticking "trust this domain" in Discord's popup on a flagged link counts too.

With `trustDomains` or `trustFiles` off Discord shows its popups on everything, as it does out of the box.

## Where the data is

Only in the plugin settings (`scamShieldTrusted`). In memory, until the restart: the verdict on the last 500 messages (recomputed only if the message or the options change), the flagged links and files (2000 at most), the lines closed with "Dismiss".

## Files

- `detect.ts`, `data.ts`: the judgment, pure functions with no Discord imports.
- `state.ts`: cache of the verdicts, flagged links and files, trusted domains.
- `Accessory.tsx`, `style.css`: the line under the message.
- `index.ts`: the patch on the click handler and the two hooks called by the patches of `../trust.ts`.
- `lang/`: 11 languages.

## Where it comes from

Code written here, nothing copied. The two patches in `../trust.ts` are those of Vencord's AlwaysTrust (GPL-3.0-or-later) with the answer changed: instead of "always trusted" they ask Scudo.

## Test outside Discord

Throwaway script, outside the repository, on a hand-made sample (2026-11-21):

- 60 scams: 56 caught at warning or danger level, 4 missed.
- 109 normal messages: 0 false alarms at warning or danger level, 8 notes (programs between friends, a public IP, "I reported you by mistake" said as a joke, an article about a scam).
- 314 real, well-known domains checked one by one: no warning, no note.

## What it does not see

- A new, neutral domain, with no brands or bait words, in a message with no script.
- Where a shortened link leads (it does not open it): it only counts next to a script.
- Images: a QR code without text, a screenshot with the scam written in it.
- Scripts in languages other than Italian and English, or rewritten with new words.
- Brands that are not in `data.ts`.
- The content of files and archives: it only judges the name.
- "Is this you in this video?" with a shortened link only reaches a note.
- A real friend who sends "try my game" with a program or an archive gets the same warning as the scammer: from the message alone they cannot be told apart.

## Not verified live

Nothing was tested inside Discord. The three patches were only checked on a cached copy of Discord's bundle (2026-11-20): they match once each and the modified module stays syntactically valid. Still to be seen on screen: the line under the message, the popup coming back on flagged links (including those written out in full, which Discord otherwise opens without asking), the popup on flagged files (the download button of attachments may not go through the check that the patch touches), and the `MASKED_LINK_ADD_TRUSTED_DOMAIN` event that brings the domain ticked in the popup into the trusted ones.
