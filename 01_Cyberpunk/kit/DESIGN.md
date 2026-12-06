---
name: 'CyberPunk: Developer'
version: '1.0'
author: hongisaac
description: Neon HUD for developers in a night city — near-black surfaces, dimmed neon edges that glow, cut corners, and pixel type, tuned for long use.
colors:
  # Roles
  primary: '#1fd8e6'
  primary-pressed: '#40dee9'
  canvas: '#07090f'
  surface: '#0f1420'
  surface-raised: '#161d2e'
  border: '#243049'
  foreground: '#cdd6e6'
  muted: '#8a9bb8'
  on-primary: '#07090f'
  on-danger: '#07090f'
  success: '#33e68c'
  attention: '#dde636'
  accent: '#e627c1'
  danger: '#e63553'
  focus: '#1fd8e6'
  # Tuning: change these two numbers, then regenerate every neon value below (and the CSS) with the formula.
  #   brightness: 90%   saturation: 100%
  #   source neon (100%): cyan #22f0ff, green #39ff9c, yellow #f6ff3c, magenta #ff2bd6, red #ff3b5c
  #   500 = (grey + (source - grey) × saturation) × brightness, grey = 0.299R + 0.587G + 0.114B
  #   400/300/200/100/50 = mix 500 toward canvas #07090f by 20/42/61/78/88%
  #   600/700/800/900   = mix 500 toward white by 15/30/48/66%
  #   Neutrals, foreground and muted are not tuned.
  # Scales: 500 is the base; 50–400 sink toward canvas, 600–900 lift toward white
  neutral50: '#07090f'
  neutral100: '#0f1420'
  neutral200: '#161d2e'
  neutral300: '#243049'
  neutral400: '#34425f'
  neutral500: '#55678a'
  neutral600: '#8a9bb8'
  neutral700: '#adbacf'
  neutral800: '#cdd6e6'
  neutral900: '#eef3fa'
  cyan50: '#0a2229'
  cyan100: '#0c373e'
  cyan200: '#105a63'
  cyan300: '#15818b'
  cyan400: '#1aafbb'
  cyan500: '#1fd8e6'
  cyan600: '#40dee9'
  cyan700: '#62e4ed'
  cyan800: '#8aebf2'
  cyan900: '#b3f2f6'
  green50: '#0c231e'
  green100: '#113a2b'
  green200: '#185f40'
  green300: '#218958'
  green400: '#2ab973'
  green500: '#33e68c'
  green600: '#52e99e'
  green700: '#70edaf'
  green800: '#95f2c3'
  green900: '#baf6d8'
  yellow50: '#212314'
  yellow100: '#363a18'
  yellow200: '#5b5f1e'
  yellow300: '#838926'
  yellow400: '#b3b92e'
  yellow500: '#dde636'
  yellow600: '#e2e954'
  yellow700: '#e7ed72'
  yellow800: '#eef296'
  yellow900: '#f4f6bb'
  magenta50: '#220d24'
  magenta100: '#381036'
  magenta200: '#5e1554'
  magenta300: '#881a76'
  magenta400: '#b9219d'
  magenta500: '#e627c1'
  magenta600: '#e947ca'
  magenta700: '#ed68d3'
  magenta800: '#f28fdf'
  magenta900: '#f6b5ea'
  red50: '#220e17'
  red100: '#38131e'
  red200: '#5e1a29'
  red300: '#882336'
  red400: '#b92c45'
  red500: '#e63553'
  red600: '#e9536d'
  red700: '#ed7286'
  red800: '#f296a5'
  red900: '#f6bac4'
typography:
  # fontSize = px at FHD 1920; fontSizeFluid = CSS that scales from the phone size (360px wide) up to it
  display:
    fontSize: 32px
    fontSizeMobile: 26px
    fontSizeFluid: 'clamp(26px, calc(26px + 6 * (100vw - 360px) / 1560), 32px)'
    fontSizeVw: 1.667vw
    fontWeight: 400
    lineHeight: 1.125
    letterSpacing: 0.02em
    fontFamily: Silver, DosStory, sans-serif
  title:
    fontSize: 24px
    fontSizeMobile: 20px
    fontSizeFluid: 'clamp(20px, calc(20px + 4 * (100vw - 360px) / 1560), 24px)'
    fontSizeVw: 1.250vw
    fontWeight: 400
    lineHeight: 1.17
    letterSpacing: 0.02em
    fontFamily: Silver, DosStory, sans-serif
  subtitle:
    fontSize: 16px
    fontSizeMobile: 15px
    fontSizeFluid: 'clamp(15px, calc(15px + 1 * (100vw - 360px) / 1560), 16px)'
    fontSizeVw: 0.833vw
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0.04em
    fontFamily: Silver, DosStory, sans-serif
  label:
    fontSize: 16px
    fontSizeMobile: 15px
    fontSizeFluid: 'clamp(15px, calc(15px + 1 * (100vw - 360px) / 1560), 16px)'
    fontSizeVw: 0.833vw
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0.06em
    fontFamily: Silver, DosStory, sans-serif
  chip:
    fontSize: 12px
    fontSizeMobile: 12px
    fontSizeFluid: 'clamp(12px, calc(12px + 0 * (100vw - 360px) / 1560), 12px)'
    fontSizeVw: 0.625vw
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0.06em
    fontFamily: Silver, DosStory, sans-serif
  body:
    fontSize: 15px
    fontSizeMobile: 14px
    fontSizeFluid: 'clamp(14px, calc(14px + 1 * (100vw - 360px) / 1560), 15px)'
    fontSizeVw: 0.781vw
    fontWeight: 400
    lineHeight: 1.53
    letterSpacing: 0
    fontFamily: TerrarumSansBitmap, DosStory, sans-serif
  body-small:
    fontSize: 13px
    fontSizeMobile: 12px
    fontSizeFluid: 'clamp(12px, calc(12px + 1 * (100vw - 360px) / 1560), 13px)'
    fontSizeVw: 0.677vw
    fontWeight: 400
    lineHeight: 1.46
    letterSpacing: 0
    fontFamily: TerrarumSansBitmap, DosStory, sans-serif
rounded:
  # One shape for everything: square corners, top-right and bottom-left cut off.
  cut: 14px   # buttons and cards alike; 12px for side-by-side button pairs
  radius: 0px
spacing:
  xs: 4
  sm: 8
  md: 12
  lg: 16
  xl: 20
  xxl: 28
components:
  button-primary:
    type: button
    backgroundColor: transparent
    textColor: '#1fd8e6'
    border: 2px #1fd8e6 ring that follows the cut
    rounded: cut 14px (12px in a button pair); stripes in the cut corners
    height: 52px
    padding: 0 20px
    typography: label (Silver, uppercase)
    glow: breathes 22% → 38% every 3.5s; hover 40%
    pressed: glow 55%, 12% edge tint fill, scale(0.98)
    variants: worn (.scratch, scratched outline)
    focus: 2px #1fd8e6 outline, 2px offset, cyan glow
    states: default, pressed, focus, disabled (35% opacity)
    use: The one main action on a screen (connect, send, allow)
  button-weak:
    type: button
    backgroundColor: transparent
    textColor: '#1fd8e6'
    border: 2px #1fd8e6 ring that follows the cut
    rounded: cut 14px
    height: 52px
    padding: 0 20px
    typography: label
    glow: soft 22%, no breathing
    pressed: same as primary
    focus: same as primary
    states: default, pressed, focus, disabled
    use: Secondary action (disconnect, speak)
  button-quiet:
    type: button
    backgroundColor: transparent
    textColor: '#8a9bb8'
    border: 2px #243049 ring that follows the cut
    rounded: cut 14px
    height: 52px
    typography: label
    states: default, pressed, focus, disabled
    use: Negative choice next to a primary (deny)
  button-danger:
    type: button
    backgroundColor: transparent
    textColor: '#e63553'
    border: 2px #e63553 ring that follows the cut
    rounded: cut 14px
    height: 52px
    typography: label
    states: default, pressed, focus, disabled
    use: Destructive actions (delete, cancel, disconnect)
  tag:
    type: decoration
    variants: plain (.tag, 1px edge outline), double (.tag.double, 겹낫표), single (.tag.single, 낫표)
    backgroundColor: surface
    textColor: edge color (green default; cyan, yellow, magenta variants)
    rounded: none (square)
    height: 26px
    typography: subtitle size (uppercase)
    use: Status tags and header labels; never an action
  card:
    type: card
    backgroundColor: '#0f1420'
    border: 1px #243049
    rounded: cut 14px
    padding: 18px 16px 16px
    states: default, error, success, loading
    use: Every grouped block of content
  card-confirm:
    type: card
    backgroundColor: '#0f1420'
    border: 1px #dde636
    rounded: cut 14px
    states: default
    use: Confirmation card (yellow edge, double-bracket frame, a pair of buttons)
  badge:
    type: badge
    backgroundColor: transparent
    textColor: status color
    border: 1px status color
    rounded: 0px
    padding: 1px 8px
    typography: chip (uppercase)
    states: cyan (info/done), green (working/online), yellow (needs you), muted (idle/closed)
    use: Status labels; never clickable
    note: superseded by tag (plain / double / single); kept for old screens
  list-row:
    type: row
    backgroundColor: transparent
    border: bottom 1px #243049
    padding: 14px 4px
    typography: title in body 16px/600, sub in body-small muted
    pressed: background #161d2e
    states: default, pressed, focus
    use: Lists of items (records, entries, history)
  input:
    type: input
    backgroundColor: '#161d2e'
    textColor: '#cdd6e6'
    border: 1px #243049
    rounded: 0px
    height: 44px
    focus: border #1fd8e6 + cyan glow
    states: default, focus, disabled
    use: Text fields and multi-line text areas
  switch:
    type: toggle
    backgroundColor: '#243049 (off) / #33e68c (on, glowing)'
    rounded: 0px
    size: 50px x 28px, square knob 20px
    states: off, on, focus
    behavior: tap toggles; knob slides 22px over 200ms; role="switch" + aria-checked; 66×44 hit area around a 50×28 track
    use: On/off settings
  sheet:
    type: sheet
    backgroundColor: '#0f1420'
    border: top 1px #e627c1
    padding: 22px 20px 32px
    states: open
    use: Guide and setup sheets from the bottom
  log:
    type: list
    backgroundColor: '#0f1420'
    border: 1px #243049
    rounded: cut 14px
    typography: monospace 13px / 19px, muted, '> ' prefix in cyan
    use: Activity and console lines
  notice:
    type: text
    textColor: '#dde636'
    border: left 2px #dde636
    typography: body-small
    use: Warnings and problems that need attention
  # Newer components: full specs live in the "Additional components" table.
  checkbox: { type: toggle, class: .check, size: 20px, states: 'off, on, focus, disabled', motion: fade 150ms or .graffiti spray }
  radio: { type: toggle, class: .check.radio, look: stepped pixel circle + pixel dot, states: 'off, on, focus' }
  dropdown: { type: select, class: .dd, rows: 33px, open: bracket ride → underline 220ms → list drops 240ms, close: list folds 100ms + underline plays back }
  slider: { type: range, class: .slider, look: pixel plasma band + magenta cut-corner thumb }
  segmented: { type: group, class: .seg, states: 'pressed, focus' }
  chip: { type: toggle, class: .chip, states: 'off, on, focus' }
  tooltip: { type: overlay, class: .tip-wrap[data-pos], frame: double, exit: shatter }
  pagination: { type: nav, class: nav.pager, group: 10, look: pixel number + plasma underline, dots elsewhere }
  menu: { type: overlay, class: ul.menu.frame-single, rows: 33px, exit: 'more = shatter, right click = fold 180ms' }
  drawer: { type: overlay, class: nav.drawer[data-side], trigger: .burger, exit: lightning → judder → shatter }
  upload: { type: input, class: .upload, progress: .ld-line, file list exit: terminal fold 240ms + height collapse 300ms }
  scrollbar: { type: navigation, class: .sv-track > .sv-thumb, thumb: 'cut-corner slab, pink neon interrobang', afterimages: 'speed-paced, yellow → cyan → lime, fade oldest first on stop' }
  table: { type: data, class: .tbl-frame > .card.tbl-box, frame: 'double (default) / single / none', rows: 44px (33px dense), widths: locked after first render, move: hold 700ms (purple border lightning) then drag, switches: 'data-search, data-move, data-pager, data-size (all on by default)', states: 'hover, selected, sorted, empty, loading' }
fonts:
  roles:
    display: Silver
    subtitle: Silver
    body: TerrarumSansBitmap
    fallback: DosStory
  faces:
    Silver:
      scripts: [latin, hangul, cjk, cyrillic]
      source: https://poppyworks.itch.io/silver (Silver.ttf, self-hosted)
      license: CC BY 4.0 — free for personal and commercial use with attribution to Poppy Works; productions over USD 100,000 need a separate license (hello@poppy.works)
      attribution: '"Silver font by Poppy Works (modified: Hangul shifted 100 units down)" must appear in the app (guide or about screen)'
    TerrarumSansBitmap:
      scripts: [latin, hangul (to be confirmed in preview)]
      source: https://noonnu.cc/font_page/1842 (CDN cdn.jsdelivr.net/gh/projectnoonnu/2606-1@1.1/TerrarumSansBitmap.woff2)
      license: SIL Open Font License 1.1
    DosStory:
      scripts: [hangul, latin]
      source: https://noonnu.cc/font_page/1140 (CDN cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2304-2@1.0/DOSIyagiMedium.woff2)
      license: MIT (commercial use allowed). Credit in the app, e.g. '글꼴: 도스이야기 (leedheo 제작)'
      origin: https://github.com/hurss/fonts
      use: fallback for both display and body
---

# CyberPunk: Developer

## Overview

A night city seen through a visor. The interface should feel like a HUD: dark, dense, precise, and lit by neon edges rather than filled with color.

**Key characteristics**
- Near-black canvas (`#07090f`) with a faint scanline texture and a teal glow at the top.
- Neon at 90% brightness, 100% saturation (tunable: see the Tuning note in colors); one neon per element.
- Square corners everywhere, with the top-right and bottom-left corners cut off by 14px.
- Pixel type: Silver for titles and subtitles, Terrarum Sans Bitmap for body text.

Dark mode only. Neon edges and glow need a near-black canvas; there is no light theme.

**Mood references** (atmosphere only — never copy their characters, logos, UI or artwork):
- Cyberpunk 2077 (game): neon signage, yellow/cyan contrast, worn tech.
- Cyberpunk: Edgerunners, season 1 (anime): saturated magenta and cyan glow, high energy.
- Ghost in the Shell (anime): calm, dense information overlays, green terminal light.
- Psycho-Pass, season 1 (anime): clean holographic panels, cool blue surveillance tone.

## Brand Narrative

Tech that has been used hard. Panels and brackets look like equipment in a city that never sleeps: lit edges, worn corners, a glitch here and there. Nothing is glossy or new; everything is functional and a little scratched.

## Principles

1. **Easy on the eyes for long use.** Near-black canvas, neon dimmed to 90%, glow kept soft. Neon draws edges and short labels, never large filled areas.
2. **Always cyberpunk.** Every screen keeps neon color, cut corners and pixel type. Quiet screens still use at least one neon edge.
3. **Composable.** Effects are separate building blocks (cut corners, stripes, scratches, bracket frames, tags, glow) that combine freely on boxes, cards and buttons to make many looks from one system.

## Primary tasks (screen types this system fits)

Status monitoring, logs and consoles, dashboards, developer tools, approve/deny flows, settings with switches, item lists.

## Personas (use environments)

- Someone in a dark room looking at the screen for hours.
- Dense screens with many small pieces of status at once.
- Quick glances: a status must read in one look, by color and icon.

## Text size setting

The system does not follow the phone's large-text setting. Pixel fonts are sharpest at their own sizes and the dense layouts break when text grows. To compensate, body text never goes below 14px. Known trade-off: users who rely on large text get no scaling.

## Colors

### Roles

| Role | Value | Use |
|---|---|---|
| primary | `#1fd8e6` | Main buttons, links, focus, "connected" |
| canvas | `#07090f` | Page background |
| surface | `#0f1420` | Cards, sheets |
| surface-raised | `#161d2e` | Inputs, pressed rows |
| border | `#243049` | Borders, dividers |
| foreground | `#cdd6e6` | Body text |
| muted | `#8a9bb8` | Secondary text |
| on-primary / on-danger | `#07090f` | Text on filled buttons |
| success | `#33e68c` | Working, online |
| attention | `#dde636` | Confirmations, "needs you" |
| accent | `#e627c1` | Titles, section markers, sheet edges |
| danger | `#e63553` | Deny, cancel, errors |

### Scales

500 is the base color. 50–400 sink toward the canvas (use for tinted backgrounds and quiet borders); 600–900 lift toward white (use for pressed states and text on dark tints).

| Scale | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|---|
| neutral | `#07090f` | `#0f1420` | `#161d2e` | `#243049` | `#34425f` | `#55678a` | `#8a9bb8` | `#adbacf` | `#cdd6e6` | `#eef3fa` |
| cyan | `#0a2229` | `#0c373e` | `#105a63` | `#15818b` | `#1aafbb` | `#1fd8e6` | `#40dee9` | `#62e4ed` | `#8aebf2` | `#b3f2f6` |
| green | `#0c231e` | `#113a2b` | `#185f40` | `#218958` | `#2ab973` | `#33e68c` | `#52e99e` | `#70edaf` | `#95f2c3` | `#baf6d8` |
| yellow | `#212314` | `#363a18` | `#5b5f1e` | `#838926` | `#b3b92e` | `#dde636` | `#e2e954` | `#e7ed72` | `#eef296` | `#f4f6bb` |
| magenta | `#220d24` | `#381036` | `#5e1554` | `#881a76` | `#b9219d` | `#e627c1` | `#e947ca` | `#ed68d3` | `#f28fdf` | `#f6b5ea` |
| red | `#220e17` | `#38131e` | `#5e1a29` | `#882336` | `#b92c45` | `#e63553` | `#e9536d` | `#ed7286` | `#f296a5` | `#f6bac4` |

### Status mapping

| Status | Icon | Color |
|---|---|---|
| idle | ○ | muted |
| working | ▶ | green500 |
| needs you | ! | yellow500 |
| done | ■ | cyan500 |
| closed | · | muted |

### Rules
- One neon per element: a card has a cyan border or a yellow border, never both.
- Neon is for edges, text and glow. Only primary and danger buttons are filled.
- Glow: `0 0 12px` of the element's color at 45% (elements), `0 0 8px` at 60% (titles only).

## Typography

Fonts are limited to two: **Silver** (titles and subtitles) and **Terrarum Sans Bitmap** (body). **DosStory** is the fallback for both.

| Role | Font | FHD 1920 (px) | Phone 360 (px) | vw @1920 | Fluid CSS | Line height | Tracking | Use |
|---|---|---|---|---|---|---|---|---|
| display | Silver | 32 | 26 | 1.667vw | `clamp(26px, calc(26px + 6 * (100vw - 360px) / 1560), 32px)` | ×1.125 | 0.02em | App title |
| title | Silver | 24 | 20 | 1.250vw | `clamp(20px, calc(20px + 4 * (100vw - 360px) / 1560), 24px)` | ×1.17 | 0.02em | Screen title |
| subtitle | Silver | 16 | 15 | 0.833vw | `clamp(15px, calc(15px + 1 * (100vw - 360px) / 1560), 16px)` | ×1.25 | 0.04em | Section titles |
| label | Silver | 16 | 15 | 0.833vw | `clamp(15px, calc(15px + 1 * (100vw - 360px) / 1560), 16px)` | ×1.25 | 0.06em | Buttons (uppercase) |
| chip | Silver | 12 | 12 | 0.625vw | `clamp(12px, calc(12px + 0 * (100vw - 360px) / 1560), 12px)` | ×1.33 | 0.06em | Badges (uppercase) |
| body | Terrarum | 15 | 14 | 0.781vw | `clamp(14px, calc(14px + 1 * (100vw - 360px) / 1560), 15px)` | ×1.53 | 0 | Text |
| body-small | Terrarum | 13 | 12 | 0.677vw | `clamp(12px, calc(12px + 1 * (100vw - 360px) / 1560), 13px)` | ×1.46 | 0 | Secondary text |

- **Responsive rule**: FHD (1920×1080) is the reference. Sizes scale linearly with the screen width from the phone value (360px wide) up to the FHD value, and never go outside that range. `vw @1920` is the same size as a pure viewport unit, for reference only (pure vw is too small on phones, so the app uses the fluid clamp).
- Line height is a ratio of the font size, so it scales with it.
- **Vertical centering**: Silver ships an uneven line box (ascent 1200 / descent 900, upm 1900) and its Hangul (0–1100, weight sitting high) is taller than its Latin caps (0–900). We use `Silver-VD.ttf`, a modified copy with every Hangul glyph moved down 100 units so both scripts share one visual center (450), and set `ascent-override: 78.9%; descent-override: 31.6%` to center the line box there. Korean, English and mixed labels all center. Pixel glyphs snap to whole pixels, so a label can still look up to ~0.5px off depending on where its box lands.
- **Horizontal centering**: letter-spaced labels and Silver's side bearings (right side 100 units wider than left) leave extra space after the last letter; centered labels add `text-indent: calc(<tracking> + .053em)`.
- Pixel fonts render without smoothing (`-webkit-font-smoothing: none`).
- Pixel fonts have one weight, so emphasis uses color or uppercase, not bold.
- Sizes can be tuned live in the gallery (`../examples/index.html`, control bar → 글자).

### Emphasis

Pixel fonts have a single weight, so emphasis uses light instead of bold.

| Level | Class | Look | Use |
|---|---|---|---|
| Weak | `.em-color` | text turns neon (cyan) | key words in body text |
| Medium | `.em-glow` | neon text with a soft same-color glow | important values, status words |
| Strong | `.em-invert` | neon background, canvas-colored text, 4px side padding | the one thing that must not be missed |
| Reference | `.em-under` | neon text, 1px underline, 3px offset | links, references, file paths |
| Event only | `.em-glitch` | broken graffiti look: strokes cut by thin uneven horizontal and vertical gaps so no stroke stays joined; the word splits into horizontal slices knocked 2px sideways, cyan and magenta ghosts; static, needs `data-text` | special moments (first launch, alerts, milestones); never for everyday text |
| Event, animated | `.em-glitch.glitch-jitter` | same, but the ghost slices twitch left/right and re-slice in steps; the word stays still | as above, for a live alert |
| Event, animated | `.em-glitch.glitch-pixel` | same, but the ghosts show through a flickering coarse pixel mask (mosaic noise); the word stays still | as above, for corrupted / intercepted data |

**Fullwidth characters (전각 문자)**: titles and decorative headings may use fullwidth letters (`ＳＹＳＴＥＭ　ＯＮＬＩＮＥ`) for a wide retro look. Decoration only: never in body text, buttons or anything users must read quickly or search, and keep it to one line.

No gradient text: it smears on pixel fonts.

## CJK Typesetting

- **Korean wraps by word, never inside a word**: `word-break: keep-all` on the page. `overflow-wrap: anywhere` lets only a token longer than the line (a URL, a hash) break.
- **Exception — code, URLs, paths, hashes**: monospace blocks may use `word-break: break-all`.
- **Mixed scripts spacing**: Korean + Latin uses a normal space where Korean grammar puts one; particles attach directly (`Claude Code를`). Chinese/Japanese + Latin: `text-autospace: normal` (about 1/8 em, applied only where the browser supports it; no manual spaces). Right-to-left scripts (Arabic, Hebrew) are not supported.
- **Chinese and Japanese**: break between characters as usual (`keep-all` does not apply to them, which is correct); do not start a line with closing punctuation.

## Imagery and icons

- **Images are allowed**: photos, illustrations, screenshots and backgrounds. Keep them dark and low-contrast so neon stays the brightest thing on screen; put them inside a box, card or frame, never behind body text without a dark overlay.
- **Icons: all three kinds are allowed** — pixel icons, Unicode symbols and emoji, mixed freely. Every icon sits in the same `.icon` box (1.25em square, centered, `line-height: 1`), so different kinds still line up. Pixel images use `image-rendering: pixelated`.

## Additional components

| Component | Class | Look | States / behavior |
|---|---|---|---|
| Header | `.hdr` | title (Silver, title size, magenta glow) left; tag + text buttons right; 56px min, 1px line below | — |
| Tabs | `.tabs` | pixel labels; active = cyan text + 2px cyan underline with glow | hover, focus, selected (`aria-selected`) |
| Step indicator | `.steps-ind` | numbered 26px squares joined by 1px lines | done (green), now (cyan glow), next (line color) |
| Chat bubble | `.bubble`, `.bubble.mine` | cut-corner box (10px), max 80% width; mine right + cyan edge, theirs left + neutral edge; speaker label in Silver | — |
| Link | `.link` | cyan + 1px underline (reference emphasis); external adds ↗ | hover glow, focus |
| Code / address | `.code` | monospace green on surface-2, breaks anywhere, copy text button right | copy → the button reads `복사 완료` (green) or `복사 실패` for 1.5s, also announced through a status span |
| Toast | `.toast`, `.toast.err` | one line, edge = status color, pixel ✓ / ✕ icon in an `.icon` box (never a font glyph — it falls back to another font and changes size), slides up 8px in 200ms, hides after 3s | success, error (`role="alert"`) |
| Empty screen | `.empty-screen` | centered dim icon, one terse noun-ending line, optional primary button | — |
| Dialog | `.dialog` in `.dialog-dim` | 60% black backdrop, yellow card with `.frame-double`, button pair (quiet cancel, danger/primary confirm) | focus trapped, Esc and backdrop close |
| Checkbox | `.check` + `.cyan/.green/.yellow/.magenta/.red` | 20px square outline; checked = 10px inner square that fades in/out (150ms), glowing. With `.graffiti` the mark is sprayed pixel by pixel on a 16×16 canvas (script `sprayMark`): rough slanted strokes of uneven width and length plus speckle, each pixel landing at its own random time (dense burst first, stragglers to ~180ms), from the top-left (`.spray-rl`: top-right) — no clean square first — and every check makes a new shape; and paint runs down slowly from it with random positions, lengths and speed (script); nothing outside the box except the runs; unchecking clears at once | `.graffiti`; hover, focus, disabled |
| Radio | `.check.radio` | stepped pixel circle (not smooth); checked = pixel dot in the chosen neon, glowing | `.graffiti`: the dot is sprayed pixel by pixel the same way (paint kept inside the dot circle) + runs; one per group |
| Progress bar | `.ld-line` | the loading signal trace, filled to `--p` (straight with a faint hiss while moving, spikes when stalled) | used for uploads and other measurable progress |
| File upload | `.upload.frame-single` > `.drop.frame-single` | outer: inner-bracket frame in `--edge`, surface-2 fill; drop zone: inner-bracket frame in `--edge2` (must differ), line-color fill, guide text left, percent right; signal trace below the drop zone while uploading; `Complete.` on real completion | idle, dragging, uploading, done, error |
| File list button | `.files-btn` | box button; opens the file list like the page-loading terminal (line stretches, then unfolds). Closing: the list breaks (lightning → cracks → glass shards) while its space shrinks smoothly (900ms) so the content below slides up | open (`aria-expanded`) |
| List | `.list`, `.list.star` | default marker = zero-padded number (01, 02) in Silver; `.star` = pixel `*` mask centered on the row; rows 44px with 1px dividers; an item may end in a delete ✕ (44px hit area, turns red on hover) | hover, focus |
| Segmented buttons | `.seg` | equal-width cells sharing the row; pressed = brighter outline; long labels wrap centered and step down to 11px (script `fitSeg`) | pressed (`aria-pressed`), focus |
| Dropdown | `.dd` > `.dd-btn.frame-single` + `.dd-list` | trigger uses only the default bracket pair (bottom-left + top-right). Open (script `dropdown`): the top-right bracket rides down the right edge; once it passes the left bracket's top, the left bracket folds down; both run along the bottom into one underline — one continuous 220ms ease-in-out, no pause between ride and merge — that stays, 2px in from the sides with scratched ends; no other line. Then the list drops at exactly the underline's width, rows 33px (3/4 of the 44px trigger). While travelling, the strokes hiss like the fold panel (tip breaks reshuffle every frame), so the ends never turn solid. List rows fade in one after another. Close: the list just folds up (height to 0, 100ms, ease-in) and the underline plays back into the two brackets. No lightning | open, selected (`aria-selected`), focus |
| Slider | `.slider` > `input[type=range]` | 4px plasma band drawn in pixels: white core, cyan halo, it writhes (two travelling waves) with brightness pulses running toward the thumb, neon glow; thumb = a cut-corner magenta pixel emitter (top-right / bottom-left cut, like the rest of the system) with a flickering white slit and two prongs pointing right ending in yellow hooked tips joined by a solid 2px green vertical bar; the track is an energy cell: dark housing 17px tall (plasma arcs are clamped inside it), solid pixel walls with rounded caps, ribs every 16px that light up where the energy has reached, the lit part tinted from inside, and short glints sliding along the lower wall; the band starts inside the housing and always stops at the thumb's left edge; at 100% the band fills the cell and the thumb sits just past its end; plasma: short jagged 1px pixel arcs spring out of the fill, swing around it in 3D (front bright, back dim) while sliding a little toward the thumb, then sink back in; re-jittered every frame so they crackle; always on, more / longer / taller arcs on hover or drag (script) | hover, dragging, focus, disabled |
| Chip (filter) | `.chip` in `.chips` | small tag you can toggle, several on at once; ✓ + label are centered as one group; when turned on the ✓ grows in and nudges the label right; off = muted outline, on = neon outline, 12% tint, glow | pressed (`aria-pressed`), focus |
| Tooltip | `.tip-wrap[data-pos]` > `.tip-target` + `.tip-lead` + `.tip.frame-double` | holo call-window: yellow double-bracket frame (no extra outline), a header (title + `● LIVE`) and a lead: one bracket on the target word's corner facing the tooltip, arms 1/3 of the word's width / height, 2px outside the text. Placement `data-pos` = tr (default) · tl · br · bl. Floats over other content; final size locked before opening, so typing never resizes it. Opens on hover/focus, click pins it: both lead arms grow out of the corner point touching the tooltip (160ms); the window opens like the boot terminal (line stretches wide, then unfolds down, 420ms); brackets fade in; one scan bar sweeps the text area (180ms); then the body types at 18ms per char. Closing: the window breaks like the more menu (purple lightning round the frame, cracks, glass shards), then the lead's arms retract into the corner point (160ms). It only closes once fully open; hovering it while it breaks does nothing. The lead is a bracket: solid at the corner, scratched toward the ends. Reduced motion: no animation. |
| Pagination | `nav.pager[data-total][data-page]` (script builds it) | groups of 10 (`data-group` changes it; tables use 5). Selected page = pixel number over an underline in the slider colors (white core, cyan halo); other pages = middle dots. Each group is closed by an end bar on both sides; past 10 pages a skip arrow (solid pixel triangle against its own bar, |◀ ▶|) steps to the previous / next group (lands on its first page): the selected number folds back into a dot, the dots roll out toward the pressed side, the next group rolls in, then its first page appears. Number + underline are centered on the same line as dots and bars. Selecting: the dot glides down to the underline row and spreads into the underline (260ms), then the number crackles in — flicker, 1px jitter, plasma arcs across the glyph (160ms). Deselecting is the exact reverse (energy drains top-down, underline gathers into a dot, dot rises) and runs first (faster, 130ms + 130ms); the new select starts when it ends; a group change runs it before the dots roll. Arrows slide out of the end bar and charge with energy sideways from it (prev grows left, next grows right); leaving, they break up into background pixels with a faint cyan crackle, then the row pulls in. Buttons 44px tall, `aria-current="page"`. Reduced motion: no animation. |
| Menu | `.more-btn` / right click → `ul.menu.frame-single[role=menu]` | context / more menu. Bracket frame, rows 33px (like the dropdown list), icon slot, shortcut in `<kbd>` right-aligned. Hover / focus row: surface-2, cyan text, 2px cyan bar at the left. Danger = red (bar and glow red). Disabled = mute 50%, skipped by arrow keys. Separator = 1px line. Opens like the boot terminal (320ms). Closing: the more-menu breaks like the other popups (purple lightning round the frame, cracks, glass shards); the right-click menu just folds into a line (180ms). Arrow keys / Enter / Esc / outside click. |
| Hamburger + drawer | `.burger` + `nav.drawer.frame-single` | three 2px pixel bars (44px target) fold into ✕ (240ms). Drawer slides in from `data-side` = left (default) or right over a dim layer (280ms); section labels in pixel font; current page = cyan text + 2px cyan bar + glow (`aria-current`). Item icons are 12×12 pixel SVGs drawn from 1px rects (play ▶, terminal `>_`, check ✓, gear, interrobang ‽ with a full-height stem), `image-rendering: pixelated`, one kind per drawer. Esc / dim click / picking an item closes, focus returns to the burger. Closing: purple lightning runs round the frame (660ms); from 420ms the drawer and its lightning judder sideways (no color fringes); then it shatters into glass while the dim fades (600ms). |
| Scrollbar | `.sv-track` > `.sv-thumb` (script `scrollbar.js`, page scroll) | native bar hidden; real scrolling stays native (wheel, keys, touch), the thumb mirrors it and can be dragged. Rail: faint 1px cyan line with pixel ticks every 48px. Thumb: 14 × 44px slab, top-right + bottom-left cut 4px, 1px cyan edge, surface inside, a pink neon pixel interrobang ‽ (7 × 11) in the middle, still. **Afterimages** while scrolling: outline copies of the thumb left behind at a rate that follows the speed (every 110ms when slow, down to 50ms when fast; no fixed count); each turns yellow → neon cyan → lime as it ages (700ms) and dims along an ease-in curve; when scrolling stops (160ms) they fade one by one, oldest first (60ms apart, 260ms each). Reduced motion: no afterimages. | hover / drag = stronger glow |
| Table | `.tbl-frame` > `.card.tbl-box` > head + `.tbl` + foot | frame: cut-corner card (1px ring) inside a bracket frame, 6px apart; `.tbl-frame.frame-double` (default) / `.frame-single` / none. **Head**: title top-left with a pixel refresh button right beside it; search top-right = column picker (dropdown, `전체` default, then each column title; always present while search is on) + search box. **Header row**: Silver, cyan text over a 2px cyan line; a sort arrow is optional per column and always sits right of the label (muted ▲ unsorted, cyan ▲/▼ sorted, `aria-sort`). **Rows** 44px (`.dense` 33px), 1px dividers, numbers right-aligned monospace, status = tag; hover = surface-2 + 2px cyan bar left; selected = cyan + glow (`aria-selected`). **Column widths** are measured on the first full render and then locked (`table-layout: fixed`, ratios), so search, paging and typing never change them; long text ends in …. **Row move** (on by default): press and hold a row → the purple lightning (shared zap, hold mode) runs once from the top-left corner clockwise round its border, its trail staying lit (700ms); once the loop closes it keeps crackling round the whole row while it is held and drags up/down, release drops it; letting go earlier just rewinds the lightning. **Selection** lives in the pick column (a row press works it only through `data-rowpick`): first column, 44px tap target, switched by `data-pick` on `.tbl-box`: `check` (checkbox, several rows, default), `radio` (one row), `button` (a small toggle button `선택` ↔ `선택됨`, `aria-pressed`, several rows) or `off` (no column); a picked row gets `aria-selected`. With row move off and `data-rowpick` on, a click anywhere in the row works its pick control (select / unselect). Pressing any control inside a row (checkbox, radio, button, link) never starts the row-move lightning, even with row move on; a long press anywhere else in the row does — with the pick column on, pressing an unpicked row picks it at once, and if it is still pressed after 250ms the hold lightning starts (then all picked rows move); pressing a picked row waits for the same 250ms: let go before = unpick on release (no lightning); still held = no unpick, the lightning starts and all picked rows move (radio never unpicks). `data-rowpick` (default on) only decides where picking works: anywhere in the row (on) or only on the pick control (off; then a press on an unpicked row does nothing and a picked row can still be held to move); with `data-pick="off"` any row can be held. **Group move**: long-press a picked row while several rows are picked → every picked row on the page gets the lightning; adjacent picked rows share one ring (the lightning runs their outer edge, never the lines between them); once armed the rows glide (260ms) into one block round the pressed row (the others stack above/below it in their order), each run's ring glides in with its rows (runs that were apart keep their own rings, so the line between them stays lit), and they move together; the rest slide aside. Keyboard: Alt+↑/↓. A manual move drops the sort. **Foot**: pager left (5 pages per group, the rest via the ◀|/|▶ arrows), then page jump (number box + ↵) and rows-per-page dropdown on the right. **Loading**: all text (header + cells) appears left → right, DOS-style: glyphs appear one by one behind a thin blinking underscore cursor (22ms/char, rows 50ms apart); glyphs hold their place from the start, so right-aligned cells also fill left → right and nothing shifts; tags are wiped in left → right as a whole. **Search hits** get the medium emphasis: cyan + soft glow on the matched text (`mark.hit`), a glow on the whole tag for status cells (no extra element, so nothing shifts) on load, refresh, page and size change. **Switches** (data attributes on `.tbl-box`, `off` disables, all on by default): `data-search`, `data-move`, `data-pager`, `data-size`, `data-jump` (both need the pager), `data-rowpick`. Empty: `기록 없음.` / `검색 결과 없음.` | hover, selected, sorted, focus, empty, loading |
| Sheet | `.sheet` | rises from the bottom, surface, full width up to 480px | open, closed |

## States

Every interactive component lists the states it supports. Preview classes `.is-hover`, `.is-pressed`, `.is-focus`, `.is-loading`, `.is-error`, `.is-success` force a state for review.

| State | Look | Applies to |
|---|---|---|
| Default | edge color, soft glow | all |
| Hover (mouse only, `@media (hover: hover)`) | glow up to 40% | buttons, rows, text buttons |
| Pressed | glow 55%, 12% edge tint fill, scale .98 | buttons, rows |
| Focus (`:focus-visible`) | 2px cyan outline, 2px offset, cyan glow | everything focusable |
| Disabled | 35% opacity, no pointer | buttons, inputs, switch |
| Loading (`aria-busy="true"`) | loading card: a live signal trace under the content, drawn only up to the progress % (no background track); a faint ~1px hiss while progress keeps moving; when it stalls, spikes up and down at random times and grow stronger the longer it stalls (full after ~3s; when progress resumes it eases back to the hiss over ~1s; script, 60–220ms); percent in the header. No blinking. Static under reduced motion | cards |
| Error | edge turns red; inputs show a red message below | cards, inputs, tags |
| Success | edge turns green | cards, tags |
| Empty | centered muted line saying what is missing | lists, logs |

### Loading

- **Section loading (SPA, content loads inside one box)**: the loading card — signal trace under the content, percent in the header.
- **Page loading (CSR, the screen itself changes)**: on a black screen a terminal window opens like an app (a thin line stretches wide, then unfolds down, ~0.5s). Command lines type in and scroll upward like a movie terminal; a 1px edge-color line separates them from the signal trace and percent below.
- **Completion**: finish on a real "done" signal, not on 100%. Show `Complete.`, wait 0.5s, then switch (the window folds back into a line). Same rule for section loading.


## Accessibility

Follows WCAG 2.2 AA.
- **Contrast**: body text 4.5:1, large text (24px+ or 18.7px+ bold) and UI edges 3:1 against the surface. Neon on near-black passes; check muted text and dimmed (40%) segments, which are decoration only and must never carry meaning alone.
- **Touch targets**: 44×44px minimum (Apple HIG and WCAG 2.5.5; Android 48dp is also fine). Small visuals (tags, switches) get padding or a larger hit area.
- **Screen readers**: icon-only buttons need `aria-label`; decorations (brackets, stripes, scratches, glitch pieces) are pseudo-elements or `aria-hidden="true"`; status changes use `aria-live="polite"`.
- **Reduced motion**: under `prefers-reduced-motion: reduce`, every animation starts switched off (see Motion settings); each can also be turned off one by one in the app.
- **Color is never the only signal**: pair status color with an icon or a word.

## Writing (copy and comments)

**Voice: cyberpunk street-tech.** Terse, like a netrunner's HUD. Short fragments; never full sentences, never cute.
- Korean ends in nouns (명사형): `연결 끊김. 재접속 중.` / `업로드 완료.` / `삭제 후 복구 불가.` No `~다`, `~요`, `~니다`.
- Buttons are verbs as nouns, 1–2 words: `확인`, `취소`, `재접속`, `전송`.
- Errors: what broke + what is needed, both as nouns: `주소 형식 오류. https:// 필요.` No blame, no exclamation marks.
- Status words: `작업중`, `대기`, `오프라인`.
- English labels in caps for system tags: `LIVE`, `ALERT`, `SYNC`.

**Code comments: Doxygen style.**
```js
/**
 * @brief  Draw the double-bracket frame on a box.
 * @param  el    Target element.
 * @param  edge  Neon color token, e.g. "--cyan".
 * @return void
 * @note   Arms: outer 1/3 × 1/6, inner 1/6 × 1/3 of the box.
 */
```
CSS uses `/** @brief ... */` above each component block; `@note` for limits, `@todo` for open work.

### Glow levels

| Level | Use |
|---|---|
| Weak | resting edges and outlines |
| Medium | hover, tags, emphasis (`.em-glow`) |
| Strong | pressed, focus |

## Motion

Slow, rare and purposeful. Things charge in with energy and break when they leave.

### Durations and easing

| Use | Duration | Easing |
|---|---|---|
| Hover, focus, color change | 120ms | `ease-out` |
| Small state change (switch knob, check fade, burger ✕) | 150–240ms | `ease-out` |
| Opening (terminal open, dropdown, drawer, tooltip) | 280–520ms | `cubic-bezier(.2,.8,.2,1)` — fast start, soft landing |
| Closing by fold (right-click menu, dropdown list) | 180–200ms | `ease-in` — closing is quicker than opening |
| Continuous travel (bracket rides, group slide, plasma) | as needed | `ease-in-out` |
| Typing, scan bars, pixel effects | steps | `linear` / timers |
| Breathing glow | 3.5s loop | `ease-in-out` |

- **Opening pattern**: like the boot terminal: a thin line stretches wide, then unfolds down.
- **Page transitions**: none by default (page loading uses the boot terminal, see Loading).

### Exit (how each component disappears)

Two kinds of exit only:
- **Shatter**: purple plasma arcs run round the frame in two windows; cracks spread from a crack point; then it breaks like a pane hit by a fist: radial cracks from the impact point crossed by uneven rings, so pieces are tiny at the impact and large at the rim. Each piece tips inward on its outer edge (away from the viewer, with perspective), drifts, falls and fades, animating transform + opacity only (no filters) so it stays on the compositor; about 60–90 pieces; impact pieces go first, rim pieces last; nothing leaves the box's frame (pieces ~700–1150ms, done at ~1550ms). The effect layers live in the element's positioned parent, so they scroll with it. For popups the user explicitly dismisses.
- **Fold**: the box folds back into a line (`ease-in`, 180–200ms). For lightweight pickers that close on every choice.

| Component | Exit |
|---|---|
| More menu | shatter (very slight sideways shake while the lightning wraps) |
| Right-click menu | fold 180ms |
| Dropdown list | fold 100ms, then the underline rides back into the two brackets |
| Tooltip | shatter (same slight shake), then the lead arms retract into the corner (160ms) |
| Hamburger drawer | lightning 660ms → judder from 420ms (no color fringes) → shatter; dim fades 600ms |
| Upload file list | folds back like the terminal (240ms), then its space collapses (height, padding, border, margin; 300ms) |
| Toast | slides down 8px and fades (200ms) |
| Dialog, sheet | fold / slide down (200ms) |
| Pager arrow | purple gather → streak → electric bolts round the arrow → seeded pixel dissolve |
| Collapsible panel | brackets ride back, height folds |

Rules for every exit:
- **In-flow boxes give their space back smoothly**: when a box in the page flow leaves, its height collapses (900ms) so content below slides up, never jumps.
- **Overlays** (menus, tooltip, drawer) float; they leave no gap.
- **No input mid-effect**: while a component is opening or leaving, clicks on it are ignored, so a close always starts from the fully open box and an open never cuts an exit short (script `lockFor`, `busy`). Opening it again during an exit cancels the exit cleanly.

### Motion settings (every animation can be turned off)

- **Each animation can be switched off on its own** in the app settings, plus one master switch. Off means the component jumps to its end state with the same timing of events (opened, closed, selected) but no visual effect.
- Names for the switches: `breathe` (button glow), `signal` (loading trace, frozen when off), `typing` (tooltip / terminal text), `scan`, `open` (terminal opens), `fold`, `shatter` (lightning + cracks + shards), `judder`, `ride` (bracket rides), `plasma` (slider, pager underline), `energy` (pager charge / dissolve), `graffiti` (spray marks).
- **Implementation**: the root carries the off list, `<html data-motion-off="shatter typing">`; scripts check `motionOff('shatter')` before playing; CSS uses `[data-motion-off~="breathe"] .btn { animation: none }`. Saved in local storage.
- `prefers-reduced-motion: reduce` turns every switch off by default; the user can turn single ones back on.

## Shape

- **Outline rule (all cut shapes)**: the outline is drawn as one ring that follows the cut (outer shape minus inner shape), so the diagonal has a line and every side has the same thickness. Buttons 2px, cards/logs/sheets 1px. Never draw a border and then clip it.
- **Buttons**: square, top-right and bottom-left cut at 45° (14px; 12px for side-by-side pairs). Label centered both ways. Inside transparent.
- **Stripe rule (buttons)**: stripes fill only the cut-off corner area, run parallel to the cut, and are counted from each corner's tip: 1.5px line, 4.5px period, 3px gap from the outline. The pattern is fixed; the number of stripes follows the corner size.
- **Scratch rule (buttons, opt-in with `.worn`; plain buttons stay clean)**: the outline is worn near each cut corner — irregular breaks, dimmed segments (edge at 40%), a break on the top-right diagonal, a worn spot on the bottom-left diagonal, a lone scuff mid-bottom edge, and one 6px fragment knocked 1px inward (glitch). The corner stripes are scratched too: one line cut across them and one dimmed band per corner. Damage sits a fixed distance from the cuts, so it does not move with the box size.
- **Frames (`.frame-double` 겹낫표, `.frame-single` 낫표)**: put a bracket frame on any box, card or sheet; the frame replaces the component's own border (any border is removed); on sheets the backing stays full-bleed with no inset hairline and the brackets sit on the very edge; `.frame-single` uses the inner bracket only (2px inside, arms 1/3 × 1/3). The box becomes square (cut removed), with the same arm ratios, scratched tips, surface backing and 0.5px hairline as tags. Not for buttons. Example: a yellow confirmation card with `.frame-double`.
- **Corner placement**: effects sit on top-right + bottom-left by default. Move them with a class: `.corners-tl-br` (top-left + bottom-right) works on everything; `.corners-bl-br` (both bottom) and `.corners-tl-tr` (both top) work on tags and bracket frames only, because a cut shape must stay diagonal.
- **Collapsible panel (disclosure, `.panel-fold`)**: a panel that opens and closes (settings, control bars, filters) gets the inner-bracket frame (`.frame-single`). Closed: brackets on both bottom corners. Opening: the body drops down like the page-loading window (height grows, 420ms, ease-out) while the bottom-right bracket travels along the frame as one stroke (bottom edge → right edge → top edge): its corner straightens into a line on the right edge, slides up, and bends again around the top-right corner, scratched tips kept. Each side is configurable: `data-ride-right` / `data-ride-left` = `up` (default right), `down`, or `none` (default left; stays at the bottom). Needs the small `panelFold()` script; ending in the default top-right + bottom-left pair. Closing plays the reverse: the bracket rides back down to the bottom-right while the body folds up. The travelling stroke hisses (its tip breaks reshuffle every frame) and cross-fades with the real bracket for 120ms at both ends. The summary marker is a ▶ that turns to point down (and back) on the same 480ms curve. Backing color stays inside the frame. Built-in padding 10px 16px 14px so content never touches the frame.
- **Tag (`tag`, not clickable)**: three types — **plain (`.tag`)** = rectangle with a 1px edge-color outline and soft glow (e.g. 작업중); **double bracket (`.tag.double`, 겹낫표)** and **single bracket (`.tag.single`, 낫표)** = corner brackets at bottom-left and top-right (same corners as the cuts), all lines 1px. Double = outer bracket + inner bracket 2px inside; single = outer only. Arm lengths follow the box (fraction of width × height): single bracket 1/3 × 1/3; double bracket outer 1/3 × 1/6, inner 1/6 × 1/3; outer has the long horizontal arm, inner the long vertical arm. Each arm is solid for its first 3/4; the last 1/4 is the scratched tip, cut from one long irregular pattern of fixed-size pieces anchored at the tip, so longer arms show more scratches and more knocked-in fragments (not bigger ones): irregular breaks, dimmed worn segments (edge at 40%), and one 3–4px fragment knocked 1px inward (glitch); the two corners use different tip patterns. Label uses the subtitle size, box 26px tall; backing box in surface color with a 0.5px neutral400 hairline along the inside edge of the inner bracket line (2.5–3px from the outside); edge color, soft glow.
- **Glow**: soft `drop-shadow(0 0 5px edge @22%)`; primary breathes to 38% every 3.5s; hover 40%; pressed 55% with a 12% inside tint. No animation with reduced motion.
- **Cards, logs, sheets and other blocks**: square, with the top-right and bottom-left corners cut off by 14px:
  `clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))`.
- No rounded corners anywhere, including the switch knob.
- Small pieces (badges, inputs, switch) stay square without a cut, because a 14px cut would eat them.

## Layout

Responsive is required: every screen must work from a 360px phone to a 1920×1080 desktop.
- **Phone (base 360px wide)**: one column, content up to 480px wide, centered, 20px side padding.
- **Desktop (base FHD 1920×1080)**: type and spacing scale fluidly between the phone and FHD values (see Typography).

| Range | Width | Layout |
|---|---|---|
| Phone | up to 767px | one column, content max 480px, centered |
| Tablet | 768–1279px | two columns (list + content) |
| Desktop | 1280px and up | three columns (list · content · log/side panel) |

- **Max width**: the whole layout stops growing at 1600px and centers.
- **Above FHD (2K, 4K)**: type stops at its FHD size (the clamp() values already cap there).
- **Touch vs mouse**: touch targets at least 44px; hover effects only under `@media (hover: hover)`.

## Spacing

4px grid. Named steps: xs 4 · sm 8 · md 12 · lg 16 · xl 20 · xxl 28.

| Where | Step |
|---|---|
| Gap inside a badge, icon to text | xs / sm |
| Gap between cards | md (12) |
| Card padding | lg (16) |
| Page side padding | xl (20) |
| Gap between sections | xxl (28) |

Touch targets are at least 48px high.

## Fonts and licenses

| Font | Role | License | Source |
|---|---|---|---|
| Silver (Poppy Works) | Titles, subtitles, buttons, badges | CC BY 4.0. Commercial use allowed with credit "Silver font by Poppy Works"; over USD 100k needs a license | poppyworks.itch.io/silver (self-hosted `Silver.ttf`) |
| Terrarum Sans Bitmap | Body | SIL OFL 1.1 | noonnu.cc/font_page/1842 (jsDelivr CDN) |
| DosStory (도스이야기, leedheo) | Fallback for both | MIT. Credit in the app: "글꼴: 도스이야기 (leedheo 제작)" | github.com/hurss/fonts (original), noonnu.cc/font_page/1140 (jsDelivr CDN) |

## Do's and Don'ts

| Do | Don't |
|---|---|
| Keep the canvas near-black; let neon draw edges and short labels | Fill large areas with neon or use a light background |
| One neon color per element; status colors mean status | Mix several neon colors on one control, or use red/green as decoration |
| Cut the top-right and bottom-left corners (14px; 12px in button pairs) | Round corners, or cut other corners |
| Combine effects: frame + tag + worn button + glow | Stack every effect on one element; one or two per element is enough |
| Use Silver for titles, Terrarum for body, DosStory as fallback | Add a third font or fake bold on pixel fonts |
| Emphasize with light: color → glow → invert | Use bold, gradient text or italics for emphasis |
| Keep motion slow and rare: breathing primary button, loading signal | Blink, flash or shake anything; animate page transitions by default |
| Pair every status color with a word or icon | Rely on color alone |
| Write terse HUD copy ending in nouns, verb-noun buttons | Cute tone, exclamation marks, blame |
| Keep Korean words whole when wrapping | Break inside a Korean word |

## Agent Prompt Guide

Starting prompt for an AI building a screen in this system:

> Build this screen with the CyberPunk: Developer design system (DESIGN.md). Dark only: near-black canvas, surface panels, neon at 90% brightness. Cards and buttons are square with the top-right and bottom-left corners cut 14px. Titles in Silver, body in Terrarum Sans Bitmap, fallback DosStory. Emphasis by light (color, glow, invert), never bold. Copy is terse and ends in nouns (`연결 끊김.`), buttons are verbs. Korean wraps by word. Follow WCAG 2.2 AA, 44px touch targets, and stop motion under reduced motion.

Example requests:
- "Settings screen: a header with a plain tag for status, a card per group, switches on the right of each row."
- "Confirmation: a yellow card with `.frame-double`, a noun-ending line explaining what will happen, a button pair (quiet `취소`, primary worn `확인`)."
- "Dashboard at 1920px: three columns (list · detail · log); a loading card with the signal trace while data arrives."
- "Empty list: centered muted line saying what is missing and one primary button to fix it."

Check the result against Do's and Don'ts before handing it over.

## Governance

- **Version**: 1.0, 2026-12-06. Author: hongisaac.
- **Code**: `css/` (tokens + one file per component, `css/cyberpunk.css` imports all), `js/` (`core/motion.js` + one file per component), gallery `../examples/index.html`. How to use: `README.md`.
- **Change log**
  - 1.0 — first release: table (pick column `data-pick`, row press picking `data-rowpick`, group move with merged lightning, settle and rewind), copy feedback, upload list terminal close, afterimage scrollbar, graffiti drips, code split into component files.
  - 0.2 — motion section (durations, easing, exit rules per component, per-animation off switches), table component, frontmatter components updated to the outline buttons and newer components.
  - 0.1 — colors (90% brightness, 100% saturation, 50–900 scales), fonts, cut-corner shape, stripes, scratches, tags, frames, emphasis, glow levels, states, loading signal, layout and responsive rules, accessibility, writing.
- **Known gaps**
  - Motion off switches (`data-motion-off`) are specified here but not built into the kit yet; only `prefers-reduced-motion` is honored.
  - Contrast ratios are stated as rules; per-color measured values are not listed yet.
  - The loading signal and the `.em-glitch` ghosts need script / `data-text`; the bracket frame cannot go on buttons.
  - `text-autospace` (CJK spacing) works only in newer browsers; font-metric overrides are ignored by Safari.
- **Sources**
  - Fonts: Silver by Poppy Works (CC BY 4.0), Terrarum Sans Bitmap (SIL OFL 1.1), DosStory by leedheo (MIT) — see Fonts and licenses.
  - Standards: WCAG 2.2 AA, Apple Human Interface Guidelines (touch targets), Material Design (48dp).
  - Mood references: Cyberpunk 2077, Cyberpunk: Edgerunners S1, Ghost in the Shell, Psycho-Pass S1 (atmosphere only).
