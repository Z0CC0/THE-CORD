# Modify it

```text
src/
  thecordplugins/   THE CORD's plugins: start here
  shared/brand.ts   the visible name, to change in your own fork
  userplugins/      your private experiments, ignored by git (create it)
  everything else   the engine, from Vencord
windows/            scripts to double-click
docs/               how plugins and patches work, how to inspect Discord
scripts/            build tools
packages/           type definitions
browser/            web build, from Vencord
patches/            fix for a lint dependency
AGENTS.md           project rules, components and translations
```

To add a plugin, create `src/thecordplugins/<name>/index.ts` (or `index.tsx`):

```ts
import definePlugin from "@utils/types";

export default definePlugin({
    name: "MyPlugin",
    description: "What it does",
    authors: [{ name: "You", id: 0n }],
    start() {
        console.log("Hello from MyPlugin");
    }
});
```

Run `pnpm build`, restart Discord and turn it on in Settings > THE CORD > Plugins.

Check your changes with:

```bash
pnpm build
pnpm testTsc
pnpm lint
```

The updater inside Discord follows the `origin` remote of the clone it was built from, so a fork updates from the fork.

## Updating the engine

When a Discord update breaks the client, the fix usually comes from Vencord. On Windows run `windows/update-engine.cmd`. By hand:

```bash
git remote add upstream https://github.com/Vendicated/Vencord.git
git fetch upstream main
git replace --graft $(git rev-list --max-parents=0 main) a846785482f96c50f1160a04217e1e90283d2ec1
git merge upstream/main
```

The first and third lines are needed only once per clone. This repository starts from a single commit, so the third line tells git which Vencord commit the engine comes from. Expect conflicts, mostly on Vencord plugins that THE CORD does not include. The merge brings Vencord's whole history with it: squash it into one commit if you do not want that in your repository.
