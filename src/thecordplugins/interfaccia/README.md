# Interfaccia

Rearranges Discord's interface as an app made of pieces. Each piece docks to a side, is resized, hidden, shown
only when the pointer reaches the edge, or floats.

Right after installation nothing changes: the "Discord" layout stays active until you choose another one.

## The pieces

| id         | piece                  | where it can go                          |
|------------|------------------------|------------------------------------------|
| `titleBar` | title bar              | `top`, `bottom`                          |
| `servers`  | server bar             | `left`, `right`, `top`, `bottom`, `float`|
| `channels` | channel list           | `left`, `right`, `top`, `bottom`, `float`|
| `user`     | user panel             | `left`, `right`, `top`, `bottom`, `float`|
| `chat`     | the chat (the center)  | `center`                                 |
| `header`   | top bar of the chat    | `top`, `bottom` (inside the chat)        |
| `members`  | member list            | `right`, `left`, `float` (inside the chat)|

`servers`, `channels` and `user` dock to the window. `header` and `members` live inside the chat:
"left" for the members means left of the messages, not of the window.

## How to use it

- **Plugin settings**: list of the layouts with Apply, Open in builder, Code, Duplicate, Export,
  Rename, Delete and a shortcut for each. At the top: Open the builder, Import a layout, Back to Discord's
  layout, the two general shortcuts and the state of the anchors.
- **Builder** (default shortcut `Ctrl+Alt+Shift+B`): the pieces are outlined and you grab them with
  the mouse, anywhere on the piece or by its label. While you move one the zones appear: edge of the window,
  next to the chat, above/below (or before/after) another piece; dropped elsewhere it becomes a floating
  window right where you leave it, on an 8 px grid and attached to the edge if you get closer than 12 px
  (and it stays attached to that edge when the window changes size). The colored handles resize: the
  thickness of the pieces at the sides, the length of a piece in a shared strip (light handle), all the
  edges and corners of a floating window. 4 px steps, snapping to the piece's natural size,
  minimums per piece (servers 48, channels 56, windows 160x120). Esc cancels the drag in progress. With
  "Click through to Discord" the pieces move only by their label and the rest answers to Discord. `⋯` opens the
  piece's menu; the side panel has the look, Undo, Reset, Save as, Done.
- **Code**: the JSON of the layout and a box for your own CSS. The JSON is checked at every key press: while
  there is an error (shown with its line) you can neither save nor apply.
- **Safety**: a layout just applied is on trial: "Keep this layout?" appears with a countdown
  and, if you do not answer, the one in use comes back. If the trial had overwritten a layout of yours (Done in
  the builder, Apply in the code), the previously saved version comes back too. Opening the builder ends the
  trial in progress. The panic shortcut (default `Ctrl+Alt+Shift+0`) brings Discord's layout back at
  once, even inside the builder and during a drag.
- The built-in layouts cannot be modified: every change becomes a copy of your own.

## Built-in layouts

- **Discord**: no rules.
- **THE HUB**: black, red `#ff1f1f`, 1px white hairline, each piece a
  rounded window, radii 6/7/10/14, red uppercase labels, "sheet" easing.
  Inter is not distributed: it is used if it is installed, otherwise Discord's
  font stays. It is the only layout with colors of its own.
- **Focus**: only the conversation in a reading column; servers and channels come out together from the left
  edge, the user panel from the bottom, the members from the right.
- **Wide**: servers as a strip at the top, as tall as the bar; user panel under the channels (in a call
  it grows tall and used to stretch the strip at the top).
- **Compact**: small icons, narrow channel list, members as avatars only, thin bars.
- **Mirror**: everything mirrored.
- **Islands**: separate cards with air in between, full-height side columns. The members no longer float
  over the chat (they covered the scroll bar and the end of the lines): they are a card on the right.

## Writing a layout by hand

A layout is a JSON object with three fields: `version` (2; a document with 1 is still read and becomes 2),
`pieces`, `look`. Everything that is missing
takes the default value, so you only write what changes. An unknown field is an error.

Fields of a piece:

- `dock`: where it is (see the table).
- `track`: which strip on that side; `0` touches the edge of the window, `1` is the next one. Two pieces with
  the same `dock` and the same `track` share the strip.
- `order`: position inside a shared strip (small numbers first).
- `size`: thickness in pixels (width on the left/right, height at the top/bottom), or `"auto"`.
- `length`: how much it takes along a shared strip: pixels, `"auto"` (what it needs) or `"fill"` (the
  rest). Only one fills: the first that asks for it, or the last if none does.
- `show`: `"shown"`, `"edge"` (comes out of the edge when the pointer gets there) or `"hidden"`.
- `variant`: `servers`: `vertical`, `strip`, `small`; `channels`: `normal`, `compact`, `icons`;
  `user`: `normal`, `minimal`; `chat`: `full`, `column`; `header`: `normal`, `compact`;
  `members`: `normal`, `avatars`; `titleBar`: `normal`, `slim`. The server bar lies down by itself when
  it is docked at the top or bottom.
- `float`: `{ "x", "y", "w", "h", "ax", "ay" }` in pixels, used when `dock` is `"float"`. `ax`/`ay`
  (`"start"` or `"end"`, since version 2) say from which edge `x` and `y` are measured: `"end"` = from the
  right / from the bottom.
- `label`: title of the piece (for `channels`, `user`, `chat`, `members`), visible if `look.labels` is `true`.

Fields of `look`: `gap` (space between pieces), `radius`, `cards` (each piece a card), `corners`
(`"rows"`: the top/bottom strips take the whole width; `"columns"`: the side ones take the whole
height), `background`, `surface` (color of the cards), `raised` (menus and pop-ups), `border`,
`accent` (CSS colors; `""` keeps Discord's), `font`, `chatWidth` (width of the reading
column), `labels`, `easing`, `duration` (ms).

Example. The `//` comments are there to help reading: JSON does not allow them, remove them before pasting.

```jsonc
{
    "version": 2,
    "pieces": {
        // servers as a strip at the top, on the first strip
        "servers": { "dock": "top", "track": 0, "variant": "strip" },
        // channels on the left, 260 pixels wide
        "channels": { "dock": "left", "track": 0, "size": 260 },
        // user panel under the channels, in the same strip, as tall as it needs
        "user": { "dock": "left", "track": 0, "order": 1, "size": 260, "length": "auto" },
        // messages in a centered column
        "chat": { "variant": "column" },
        // the members appear only when the pointer reaches the right edge of the chat
        "members": { "dock": "right", "show": "edge" }
    },
    "look": {
        "gap": 8,
        "radius": 12,
        "cards": true,
        "chatWidth": 900
    }
}
```

A layout's custom CSS is loaded only while that layout is applied. It is best to start the
selectors with `html.tc-interfaccia-on`. Import only files you trust: the CSS of an imported layout is
applied as it is.

## How it works

- `anchors.ts`: **all** the selectors that point at Discord, a list of candidates per piece starting from the
  most reliable. The first one that finds a single element, in the expected parent, wins.
- `model.ts`: the document, the defaults, the check with the line number, the 1 -> 2 migration.
- `engine.ts`: layout -> CSS, all under the class `tc-interfaccia-on` on `<html>`. No node is
  moved: the window is Discord's grid with new tracks, and the two intermediate containers are
  dissolved with `display: contents`. No webpack patches.
- The stylesheet **does not depend on what the page shows** when it is written: it recognizes by itself the
  views that want Discord's arrangement, with selectors on the state Discord writes (full-screen
  call `data-fullscreen`, hidden sidebar `hidden_`, page without a channel list
  `channelListHidden_` or collapsed list `data-collapsed`). THE HUB's cards in a text channel, a call and
  the friends page are all in the same stylesheet. Below a width computed per layout (THE HUB: 1052 px) the
  docked members move to the edge of the chat, with a media query.
- `runtime.ts`: why the layout stays on. Discord draws `<html>` with a head manager (React)
  that rewrites the `class` and `style` attributes in full at each of its updates (title, theme,
  navigation): it removed the class and the measured lengths. A MutationObserver puts the class back before the
  next frame; the lengths are in a `<style>` of our own. Selectors found once stay
  while their element is missing for a moment. Before writing anything it waits for Discord's window
  to be there, so the layout arrives in a single step.
- `drag.ts`: the geometry of the builder (zones, handles, sizes), without React. `builder.tsx`: the drawing.
- Only these change in the page: the class on `<html>`, three `<style>` in `<head>` (layout, your CSS,
  measured lengths), a `<div id="tc-interfaccia-root">` on `<body>`. `stop()` and the panic shortcut remove
  everything.

From the console: `Vencord.Plugins.plugins.Interfaccia.check()` (for each anchor: winning selector and
box), `.history()` (last 200 events: applied, cleared, reverted, kept, anchor lost,
anchor back, class restored, style restored; with time, reason and how many times in a row), `.openBuilder()`,
`.panic()`.

## Where the data is

DataStore: `interfaccia-layouts` (your layouts) and `interfaccia-state` (layout in use, shortcuts of the
built-in layouts, versions you chose to keep). The two general shortcuts and the trial seconds are in the
plugin settings.

## Where it comes from

No code copied from other mods. The structure of the window comes from Discord's stylesheet
(`795186.bf85594ccdaa4020.css`, the one named by discord.com/app on 2026-11-21), read from the public copy
in the `Wumpus-Central/discrapper-canary` repository.

## Not verified live

Verified outside Discord (2026-11-22): 95 checks on documents, CSS and migration; 47 checks of the
real runtime in headless Chrome on a mock page with the real rules of Discord's window
(class put back after `<html>` is rewritten, no overlap in any built-in layout at 1400x900 and
960x700, full-screen / no sidebar / no channel list / call / friends views, chat missing for
3.6 s, trial and return, panic, stop, two copies of the THE HUB layout saved in version 1); 16 checks of
dragging and resizing on the same page. To be checked in the app:

- that `history()` shows "class restored" while navigating: it confirms the cause of the layout turning off
  by itself;
- the anchors, with `check()`, also in a voice call, on the friends page, in a forum and with a thread
  open;
- that in full screen (stream or call) and with the channel list collapsed the layout leaves things to Discord;
- the horizontal server strip (the inside of the list is a guess), the `icons` and `avatars` variants,
  the reading column (`ol[data-list-id="chat-messages"]`);
- the closing of the settings when a layout is applied (events `USER_SETTINGS_MODAL_CLOSE` and
  `LAYER_POP_ALL`): if they do not close, the "Keep this layout?" bar still stays on top;
- the accent color (list of Discord variables overridden) and the variable `--custom-app-panels-height`;
- the builder: the React part was not run outside Discord (only the geometry).
