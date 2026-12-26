# Lingua

Shows THE CORD's interface in your language. The engine and the plugins keep their English source texts; this plugin replaces the text on screen using dictionaries, so engine updates never conflict with the translations. Turn it off for English. On by default.

## Options

- `language` ("Language"): "Same as Discord" (default), "English", or one of the available languages. A change applies at once.

With "Same as Discord" the plugin takes Discord's locale (the browser's if Discord's cannot be read) and looks for an exact match, then for the base language, then for any pack with the same base language. If there is none it stays in English.

Languages: Italian, Spanish, French, German, Brazilian Portuguese, Russian, Polish, Simplified Chinese, Japanese, Korean, Turkish.

## What gets translated

- THE CORD's settings pages, plugin windows, context menus, alerts, notifications and toasts: the containers in `SCOPE` in `index.ts`.
- Never chat content, text fields, editors or code: the selectors in `NEVER`. Any element whose class contains `markup` is skipped, so a plugin can use such a class for names and texts written by people.

## How it works

A `MutationObserver` on the page looks at every text node added or changed. The trimmed text is looked up in the dictionary; if it is not there, the `rules` (regular expressions) are tried in order and the first match wins. Turning the plugin off puts the English texts back. With English active there is no observer.

The dictionary is built from the engine's pack first, then from the `translations` of every plugin. On the same key the last one read wins, for the whole interface: the same English text cannot have two translations in two plugins.

## Files

- `index.ts`: language detection, dictionary, replacement of the text.
- `dizionari/<code>.ts`: the engine's interface, one file per language (`LanguagePack`: `code`, `name`, `strings`, optional `rules`).
- `dizionari/index.ts`: the list of the packs, in the order of the language menu.
- `../<plugin>/lang/<code>.ts`: the texts of one plugin (`PluginStrings`: `strings`, optional `rules`); `../<plugin>/lang/index.ts` gathers them in `translations`, which the plugin exposes on its own object.
- `merge.ts`: `mergeTranslations`, for a plugin made of several parts, each with its own `lang/` folder (see `../sistema/lang/index.ts`). Later parts win on the same key.
- `types.ts`: the types.

## Fixing or adding a text

Add a line to `strings` in the file of each language: the key is the exact English text as it appears on screen, the value is the translation.

```ts
"Restart now": "Jetzt neu starten",
```

Text that contains a number or a name needs a rule, with `$1`, `$2`... for the captured parts:

```ts
[/^There are (\d+) Updates$/, "Es gibt $1 Updates"],
```

Option titles in the plugin settings are made from the option's key unless it sets a `displayName`: `hoverControls` appears as "Hover Controls", and that is the key to translate.

To find what is missing, open the pages to check and run this in the console: `Vencord.Plugins.plugins.Lingua.missing()`. It lists the English texts on screen that have no translation.

## Adding a language

1. Copy `dizionari/de.ts` to `dizionari/<code>.ts`, translate the values and set `code` and `name` in the last line. The code is Discord's (`nl`, `sv-SE`...); `name` is the language's name in the language itself, shown in the menu.
2. In `dizionari/index.ts` import the file and add it to `packs`.
3. For every plugin, copy `lang/de.ts` to `lang/<code>.ts`, translate it, then import it in that plugin's `lang/index.ts` and add it to the exported object under the same code. The parts with their own folder are `chat/scudo`, `chat/comprimi`, `sistema/aggiornamenti` and `sistema/backup`.
4. Build and choose the language in the plugin's settings.

A plugin without the new language simply stays in English.

## Adding translations to a new plugin

Create `<plugin>/lang/` with one file per language and an `index.ts` like the one in `../musica/lang/`, then put `translations` on the object passed to `definePlugin`.

## Where it comes from

Written for THE CORD (GPL-3.0-or-later). The source names no code taken from other mods.

## Limits

- Only text nodes are translated, not attributes: placeholders of text fields and `aria-label`s stay in English.
- The match is on the exact text: if the English changes in the source, its translation stops applying until the key is updated.
- A sentence split over several elements is several texts, each with its own key.
