# CyberPunk: Developer — UI kit v1.1.0

Author: hongisaac

This is a dark neon HUD design system for developer tools. Surfaces are near-black, edges are dimmed neon that glows, corners are cut, and type is pixel. `DESIGN.md` holds the rules. The code here implements them.

```
kit/
├─ DESIGN.md              rules: tokens, components, motion, writing, do's and don'ts
├─ README.md              this file
├─ css/
│  ├─ cyberpunk.css       one link that imports everything, in cascade order
│  ├─ page-shell.css      opt-in whole-site preset (HUD column, one-screen panels, terminal), load after cyberpunk.css
│  ├─ base/               fonts, tokens, type, states, a11y, motion
│  └─ components/         one file per component (button.css, table.css, ...)
├─ js/
│  ├─ core/motion.js      shared effects: exit registry, purple border lightning, glass break
│  └─ components/         one file per component (menu.js, table.js, ...)
├─ fonts/Silver-VD.ttf    Silver, with Hangul shifted to center (self-hosted)

../examples/              gallery (sibling of kit/, not part of the kit)
   ├─ index.html          gallery of every component, in component order
   ├─ boot.html           page-loading terminal (used by the gallery)
   ├─ page.html           whole-site shell: orb / file / nav HUDs, main panel, terminal (DESIGN.md › Page shell)
   ├─ patterns.html       wire orb, step HUDs, terminal bar
   └─ gallery.css / .js   gallery page only, not part of the kit
```

## Opening the gallery

Open `../examples/index.html` through a local server. `file://` works, but the copy button needs a secure context.

```bash
cd 01_Cyberpunk && python3 -m http.server 5500
# http://localhost:5500/examples/index.html
```

The control bar at the top changes brightness, saturation, device width (360 / 1024 / 1920) and type sizes. Every component on the page is live.

## Using it in a page

### Everything

```html
<link rel="stylesheet" href="css/cyberpunk.css">
...
<script src="js/core/motion.js"></script>
<script src="js/components/menu.js"></script>
<!-- other components: same pattern -->
```

### Only what you need

- **CSS:** always load `base/*.css` first (fonts → tokens → type → states → a11y). Then load the component files, keeping the order of `cyberpunk.css`. Later files override earlier ones where they overlap, for example `bracket.css` and `sheet.css`.
- **JS:** the files are plain scripts that share one global scope. They are not ES modules.
  - Load `core/motion.js` first.
  - Then load the components you use. Each file's `@note` lists what it needs.
  - Each component script wires up every matching element when it loads, so put the scripts at the end of `<body>`.
- **Markup:** copy the component's markup from `../examples/index.html`. Class names and `data-*` attributes are the API, for example:
  - `.tbl-box[data-pick="radio"][data-move="off"]`
  - `.tip-wrap[data-pos="bl"]`
  - `.panel-fold[data-ride-left="up"]`

### Notes

- `prefers-reduced-motion: reduce` turns every effect off and keeps the state changes.
- Every tappable control has a 44px target. Keep that if you restyle.
- Gallery-only ids are just demo hooks, not part of the API:
  - `#up`, `#fb`, `#ft` (upload demo)
  - `#tbl-main` (table demo)
- The DosStory and Terrarum fonts load from a CDN. Silver loads from `fonts/`. License credits are listed in `DESIGN.md`, under Fonts and licenses.

## Writing prompts so an AI keeps this design

The AI only keeps the look and behaviour if it reads the rules and reuses the code. It will not if it reimagines them. Give it three things: the rules file, the code, and the exact component names.

### 1. Starting prompt (paste once per session)

> Build UI with the CyberPunk: Developer kit v1.
> - Rules: `UIUX/output/DESIGN.md`. Read it fully before writing code, and follow its tokens, motion, exit rules and writing rules.
> - Code: reuse `UIUX/output/css` and `UIUX/output/js` as they are. Load `css/cyberpunk.css`, or the needed files in its order. Load `js/core/motion.js` first, then the component scripts.
> - Page: start from `01_Cyberpunk/examples/page.html` + `kit/css/page-shell.css` (DESIGN.md › Page shell, › Vertical centering).
> - Markup: copy each component's markup from `01_Cyberpunk/examples/index.html`. Do not invent new classes, colors, radii, shadows or animations.
> - Keep every effect (lightning, glass break, terminal open, typing, graffiti, pager energy), the 44px targets and the reduced-motion behaviour.
> - If something is not in DESIGN.md, ask me before you design it.

### 2. Asking for a screen

Name the components and their options by class or attribute. Name the states as well. For example:

> Settings screen:
> - `.hdr` with a `.tag.double` status.
> - One `.card` per group; each row is `.row` with a `.switch` on the right.
> - A `.dd` for the theme.
> - A `.dialog` with `.frame-double` (yellow) to confirm a reset.

> Device list:
> - `.tbl-frame.frame-double` table with columns name, address, status (tag), jobs (number, sortable).
> - `data-pick="check"`, row move on, 10 rows per page.
> - Search over every column.

> Log view at 1920px:
> - Three columns: `.list.star` sessions · detail `.card` · `.log`.
> - A `.load-card` with the signal trace while data arrives.

### 3. Changing or adding something

> Change the table so `data-rowpick` is off by default. Update `js/components/table.js`, the `table` row in DESIGN.md and the example in `../examples/index.html` together.

> Add a new component, "progress ring":
> - Follow DESIGN.md (neon edge, no fill, motion durations, exit rule).
> - Put the CSS in `css/components/progress-ring.css` and import it in `cyberpunk.css`.
> - Put the JS in `js/components/progress-ring.js` with a Doxygen `@file` / `@brief` header.
> - Add a gallery block, and add a row to DESIGN.md.

### Tips

- Point to the file, not to memory: "as in `../examples/index.html` → 표" works better than "like the table we made".
- Ask for a check at the end: "Check the result against DESIGN.md's Do's and Don'ts and list any differences."
- For motion, name the effect and its numbers. For example: "exit = shatter, as in the Exit table".

## Fonts and licenses

| Font | Use | License | Shipped here? |
|---|---|---|---|
| [Silver](https://poppyworks.itch.io/silver) by Poppy Works | titles, labels | CC BY 4.0 | Yes, `fonts/Silver-VD.ttf` (modified: Hangul moved 100 units down) |
| [Terrarum Sans Bitmap](https://noonnu.cc/font_page/1842) | body | SIL OFL 1.1 | No, loaded from CDN |
| [도스이야기 (DosStory)](https://noonnu.cc/font_page/1140) by leedheo | fallback | MIT | No, loaded from CDN |

If you use the kit in an app, show the credits somewhere visible, such as an about screen or a footer. The gallery footer shows an example. Silver's license asks for a separate license from Poppy Works when a project earns over USD 100,000. Details are in `fonts/README.md`.

## Changelog

- **v1.1.0**: whole-site preset `css/page-shell.css` + `examples/page.html` (HUD column with wire orb, floppy download, NAV, one-screen panels, terminal bar), page patterns and vertical-centering rules in DESIGN.md, glass / cursor / gallery components, wire orb and loading-signal fixes.
- **v1.0.0**: first release: tokens, components, gallery.
