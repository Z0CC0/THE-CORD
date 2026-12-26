# Guide for contributors and coding agents

THE CORD is a Discord client mod whose engine derives from Vencord (GPL-3.0-or-later). Do not touch the copyright headers of the engine files.

The project is closed: see the top of `README.md`.

## Rules

- Plugins live in `src/thecordplugins/<name>/index.ts(x)`. Never in `src/plugins/`, which holds the engine only (`_api`, `_core`).
- Change the engine as little as possible: every line changed in `src/` outside `thecordplugins` is one more conflict when `upstream/main` is merged. Exceptions already made: `src/shared/brand.ts`, titles in `src/plugins/_core/settings.tsx`, the data folder in `src/main/utils/constants.ts` and `src/main/patcher.ts`, `pluginDirs` in `scripts/build/common.mjs` and `scripts/build/build.mjs`, the version check in `src/main/updater/http.ts`.
- Dependencies added on top of Vencord (each one is a possible conflict in `package.json` and the lockfile): `mediabunny` (video compression in `chat/comprimi`, MPL-2.0), with the `@types/dom-webcodecs` override in `pnpm-workspace.yaml` that makes it work with TypeScript 6.
- A plugin made of several parts keeps each part's languages in that part's folder and joins them with `mergeTranslations` (`src/thecordplugins/lingua/merge.ts`); see `sistema/lang/index.ts`.
- The visible name comes only from `BRAND` in `src/shared/brand.ts`.
- Code copied from other client mods (Vencord, Equicord, ...): only the piece that is needed, with a comment saying where it comes from.
- After every change `pnpm build` must pass, then `pnpm testTsc` and `pnpm lint`. Restart Discord to see the result.
- Discord must be closed before `pnpm inject`.
- Do not open issues or pull requests on Vendicated/Vencord about this project.

## Commands

- `pnpm build` compiles into `dist/` (local build, not standalone: the updater inside Discord uses git).
- `pnpm build --standalone` compiles the version used for releases.
- `pnpm inject` / `pnpm uninject` install the client into Discord or remove it.
- `pnpm testTsc` checks the types.
- `pnpm lint` checks the style with oxlint (`.oxlintrc.json`); `pnpm lint --fix` sorts the imports by itself.
- `pnpm fmt` formats CSS, JSON and YAML with oxfmt; `pnpm fmt:check` only checks.

## Releases

Bump `version` in `package.json`, write the notes in `.github/releases/v<version>.md`, then push the tag `v<version>`: `.github/workflows/release.yml` builds and publishes it. The updater of standalone builds (`src/main/updater/http.ts`) compares that tag with its own version.

## Components

Since engine 1.15.18, `Forms`, `Button` and `Text` are no longer in `@webpack/common`. Use `Button` from `@components/Button` (`variant`, `size`), `Text` from `@components/Text` (`size`, `weight`), and `Heading` and `Paragraph` from the files of the same name in `@components`.

## Languages

- The interface stays in English in the code. The `lingua` plugin translates it on screen with dictionaries: engine texts in `src/thecordplugins/lingua/dizionari/<code>.ts`, plugin texts in `<plugin>/lang/<code>.ts`, exposed as `translations` on the plugin object (see `gifs/lang/index.ts`).
- Codes: it, es, fr, de, pt-BR, ru, pl, zh-CN, ja, ko, tr. Every new plugin brings all eleven files. The keys are the exact English text shown on screen, including titles generated from option keys (for example `keepPickerOpen` becomes "Keep Picker Open").
- Texts with numbers: regular expressions in `rules`, with `$1`.
- What is still missing on screen: `Vencord.Plugins.plugins.Lingua.missing()` in the console.
