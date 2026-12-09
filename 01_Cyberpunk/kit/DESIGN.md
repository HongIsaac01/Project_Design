---
name: 'CyberPunk: Developer'
version: '1.0'
author: hongisaac
description: Neon HUD for developers in a night city — near-black surfaces, dimmed neon edges that glow, cut corners, and pixel type, tuned for long use.
colors:
  # Roles
  primary: '#5ee6c0'
  primary-pressed: '#7cefd0'
  canvas: '#051412'
  surface: '#0a201d'
  surface-raised: '#112d29'
  border: '#1f4741'
  foreground: '#e6f2ee'
  muted: '#8db2aa'
  on-primary: '#051412'
  on-danger: '#051412'
  success: '#c4ff4a'
  attention: '#ffe02e'
  accent: '#e9a2f2'
  danger: '#e63553'
  focus: '#5ee6c0'
  # Tuning: change these two numbers, then regenerate every neon value below (and the CSS) with the formula.
  #   brightness: 90%   saturation: 100%
  #   source neon (100%): cyan #22f0ff, green #39ff9c, yellow #f6ff3c, magenta #ff2bd6, red #ff3b5c
  #   500 = (grey + (source - grey) × saturation) × brightness, grey = 0.299R + 0.587G + 0.114B
  #   400/300/200/100/50 = mix 500 toward canvas #051412 by 20/42/61/78/88%
  #   600/700/800/900   = mix 500 toward white by 15/30/48/66%
  #   Neutrals, foreground and muted are not tuned.
  # Scales: 500 is the base; 50–400 sink toward canvas, 600–900 lift toward white
  neutral50: '#051412'
  neutral100: '#0a201d'
  neutral200: '#112d29'
  neutral300: '#1f4741'
  neutral400: '#2c4f4a'
  neutral500: '#4f6f69'
  neutral600: '#8db2aa'
  neutral700: '#b7cfc9'
  neutral800: '#e6f2ee'
  neutral900: '#f2faf7'
  cyan50: '#08201c'
  cyan100: '#0b332c'
  cyan200: '#0f5546'
  cyan300: '#1f8a72'
  cyan400: '#2fbf98'
  cyan500: '#5ee6c0'
  cyan600: '#7cefd0'
  cyan700: '#b8ffe8'
  cyan800: '#d0fff0'
  cyan900: '#e8fff8'
  green50: '#0c231e'
  green100: '#113a2b'
  green200: '#3d5a1a'
  green300: '#6a9a2a'
  green400: '#9bd23a'
  green500: '#c4ff4a'
  green600: '#d4ff73'
  green700: '#e0ffa0'
  green800: '#ebffbf'
  green900: '#f5ffe0'
  yellow50: '#212314'
  yellow100: '#363a18'
  yellow200: '#5b5f1e'
  yellow300: '#838926'
  yellow400: '#b3b92e'
  yellow500: '#ffe02e'
  yellow600: '#ffe95c'
  yellow700: '#fff08c'
  yellow800: '#fff6b8'
  yellow900: '#fffbe0'
  magenta50: '#220d24'
  magenta100: '#381036'
  magenta200: '#5e1554'
  magenta300: '#8a4f93'
  magenta400: '#c17ccb'
  magenta500: '#e9a2f2'
  magenta600: '#efb8f5'
  magenta700: '#f4cdf8'
  magenta800: '#f9e1fb'
  magenta900: '#fcf0fd'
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
    textColor: '#5ee6c0'
    border: 2px #5ee6c0 ring that follows the cut
    rounded: cut 14px (12px in a button pair); stripes in the cut corners
    height: 52px
    padding: 0 20px
    typography: label (Silver, uppercase)
    glow: breathes 22% → 38% every 3.5s; hover 40%
    pressed: glow 55%, 12% edge tint fill, scale(0.98)
    variants: worn (.scratch, scratched outline)
    focus: 2px #5ee6c0 outline, 2px offset, cyan glow
    states: default, pressed, focus, disabled (35% opacity)
    use: The one main action on a screen (connect, send, allow)
  button-weak:
    type: button
    backgroundColor: transparent
    textColor: '#5ee6c0'
    border: 2px #5ee6c0 ring that follows the cut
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
    textColor: '#8db2aa'
    border: 2px #1f4741 ring that follows the cut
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
    backgroundColor: '#0a201d'
    border: 1px #1f4741
    rounded: cut 14px
    padding: 18px 16px 16px
    states: default, error, success, loading
    use: Every grouped block of content
  card-confirm:
    type: card
    backgroundColor: '#0a201d'
    border: 1px #ffe02e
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
    border: bottom 1px #1f4741
    padding: 14px 4px
    typography: title in body 16px/600, sub in body-small muted
    pressed: background #112d29
    states: default, pressed, focus
    use: Lists of items (records, entries, history)
  input:
    type: input
    backgroundColor: '#112d29'
    textColor: '#e6f2ee'
    border: 1px #1f4741
    rounded: 0px
    height: 44px
    focus: border #5ee6c0 + cyan glow
    states: default, focus, disabled
    use: Text fields and multi-line text areas
  switch:
    type: toggle
    backgroundColor: '#1f4741 (off) / #c4ff4a (on, glowing)'
    rounded: 0px
    size: 50px x 28px, square knob 20px
    states: off, on, focus
    behavior: tap toggles; knob slides 22px over 200ms; role="switch" + aria-checked; 66×44 hit area around a 50×28 track
    use: On/off settings
  sheet:
    type: sheet
    backgroundColor: '#0a201d'
    border: top 1px #e9a2f2
    padding: 22px 20px 32px
    states: open
    use: Guide and setup sheets from the bottom
  log:
    type: list
    backgroundColor: '#0a201d'
    border: 1px #1f4741
    rounded: cut 14px
    typography: monospace 13px / 19px, muted, '> ' prefix in cyan
    use: Activity and console lines
  notice:
    type: text
    textColor: '#ffe02e'
    border: left 2px #ffe02e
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
  scrollbar: { type: navigation, class: .sv-track > .sv-thumb, thumb: 'cut-corner slab, pink neon interrobang', afterimages: 'speed-paced, yellow → cyan → lime, fade oldest first on stop', snap: 'html.sv-snap, mandatory snap to [data-snap] blocks, on by default, toggled by [data-sv-snap] switch, saved' }
  gallery: { type: media, class: .gal > .gal-strip, view: 'one photo, snap strip, equal box (contain)', bar: '전체 보기 left, ◀ n/N ▶ right', keys: '← →, Enter = zoom', zoom: dialog.gal-zoom }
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
- Near-black canvas (`#051412`) with a faint scanline texture and a teal glow at the top.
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

Palette (v2): green-teal night city — neon mint primary `#5ee6c0`, lime `#c4ff4a`, jacket yellow `#ffe02e`, pink-lilac accent `#e9a2f2`, lavender `#a99af0`, on a deep teal canvas `#051412`. Derived 400–50 steps are mixes toward the canvas; recompute them if a base changes.

### Roles

| Role | Value | Use |
|---|---|---|
| primary | `#5ee6c0` | Main buttons, links, focus, "connected" |
| canvas | `#051412` | Page background |
| surface | `#0a201d` | Cards, sheets |
| surface-raised | `#112d29` | Inputs, pressed rows |
| border | `#1f4741` | Borders, dividers |
| foreground | `#e6f2ee` | Body text |
| muted | `#8db2aa` | Secondary text |
| on-primary / on-danger | `#051412` | Text on filled buttons |
| success | `#c4ff4a` | Working, online |
| attention | `#ffe02e` | Confirmations, "needs you" |
| accent | `#e9a2f2` | Titles, section markers, sheet edges |
| danger | `#e63553` | Deny, cancel, errors |

### Scales

500 is the base color. 50–400 sink toward the canvas (use for tinted backgrounds and quiet borders); 600–900 lift toward white (use for pressed states and text on dark tints).

| Scale | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|---|
| neutral | `#051412` | `#0a201d` | `#112d29` | `#1f4741` | `#2c4f4a` | `#4f6f69` | `#8db2aa` | `#b7cfc9` | `#e6f2ee` | `#f2faf7` |
| cyan | `#08201c` | `#0b332c` | `#0f5546` | `#1f8a72` | `#2fbf98` | `#5ee6c0` | `#7cefd0` | `#b8ffe8` | `#d0fff0` | `#e8fff8` |
| green | `#0c231e` | `#113a2b` | `#3d5a1a` | `#6a9a2a` | `#9bd23a` | `#c4ff4a` | `#d4ff73` | `#e0ffa0` | `#ebffbf` | `#f5ffe0` |
| yellow | `#212314` | `#363a18` | `#5b5f1e` | `#838926` | `#b3b92e` | `#ffe02e` | `#ffe95c` | `#fff08c` | `#fff6b8` | `#fffbe0` |
| magenta | `#220d24` | `#381036` | `#5e1554` | `#8a4f93` | `#c17ccb` | `#e9a2f2` | `#efb8f5` | `#f4cdf8` | `#f9e1fb` | `#fcf0fd` |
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
| Step indicator | `.steps-ind` (`.vertical` = stacked timeline: square + label + body per row, number wrapped in `<i>`) | numbered 26px squares joined by 1px lines; vertical keeps the same squares and line, never redraw a custom timeline | done (green), now (cyan glow), next (line color) |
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
| Slider | `.slider` > `input[type=range]` | 4px plasma band drawn in pixels: white core, cyan halo, it writhes (two travelling waves) with brightness pulses running toward the thumb, neon glow; thumb = a cut-corner magenta pixel emitter (top-right / bottom-left cut, like the rest of the system) with a flickering white slit and two prongs pointing right ending in yellow hooked tips joined by a solid 2px green vertical bar; the track is an energy cell: dark housing 17px tall (plasma arcs are clamped inside it), solid pixel walls with rounded caps, ribs every 16px that light up where the energy has reached, the lit part tinted from inside, and short glints sliding along the lower wall; the band starts inside the housing and always stops at the thumb's left edge; at 100% the band fills the cell and the thumb sits just past its end; plasma: short jagged 1px pixel arcs spring out of the fill, swing around it in 3D (front bright, back dim) while sliding a little toward the thumb, then sink back in; re-jittered every frame so they crackle; always on, more / longer / taller arcs on hover or drag (script) ; sliders added after load: `window.slider(box)` (script) | hover, dragging, focus, disabled |
| Chip (filter) | `.chip` in `.chips` | small tag you can toggle, several on at once; ✓ + label are centered as one group; when turned on the ✓ grows in and nudges the label right; off = muted outline, on = neon outline, 12% tint, glow | pressed (`aria-pressed`), focus |
| Tooltip | `.tip-wrap[data-pos]` > `.tip-target` + `.tip-lead` + `.tip.frame-double` | holo call-window: yellow double-bracket frame (no extra outline), a header (title + `● LIVE`) and a lead: one bracket on the target word's corner facing the tooltip, arms 1/3 of the word's width / height, 2px outside the text. Placement `data-pos` = tr (default) · tl · br · bl. Floats over other content; final size locked before opening, so typing never resizes it. Opens on hover/focus, click pins it: both lead arms grow out of the corner point touching the tooltip (160ms); the window opens like the boot terminal (line stretches wide, then unfolds down, 420ms); brackets fade in; one scan bar sweeps the text area (180ms); then the body types at 18ms per char. Closing: the window breaks like the more menu (purple lightning round the frame, cracks, glass shards), then the lead's arms retract into the corner point (160ms). It only closes once fully open; hovering it while it breaks does nothing. The lead is a bracket: solid at the corner, scratched toward the ends. Reduced motion: no animation. |
| Pagination | `nav.pager[data-total][data-page]` (script builds it) | groups of 10 (`data-group` changes it; tables use 5). Selected page = pixel number over an underline in the slider colors (white core, cyan halo); other pages = middle dots. Each group is closed by an end bar on both sides; past 10 pages a skip arrow (solid pixel triangle against its own bar, |◀ ▶|) steps to the previous / next group (lands on its first page): the selected number folds back into a dot, the dots roll out toward the pressed side, the next group rolls in, then its first page appears. Number + underline are centered on the same line as dots and bars. Selecting: the dot glides down to the underline row and spreads into the underline (260ms), then the number crackles in — flicker, 1px jitter, plasma arcs across the glyph (160ms). Deselecting is the exact reverse (energy drains top-down, underline gathers into a dot, dot rises) and runs first (faster, 130ms + 130ms); the new select starts when it ends; a group change runs it before the dots roll. Arrows slide out of the end bar and charge with energy sideways from it (prev grows left, next grows right); leaving, they break up into background pixels with a faint cyan crackle, then the row pulls in. Buttons 44px tall, `aria-current="page"`. Reduced motion: no animation. |
| Menu | `.more-btn` / right click → `ul.menu.frame-single[role=menu]` | context / more menu. Bracket frame, rows 33px (like the dropdown list), icon slot, shortcut in `<kbd>` right-aligned. Hover / focus row: surface-2, cyan text, 2px cyan bar at the left. Danger = red (bar and glow red). Disabled = mute 50%, skipped by arrow keys. Separator = 1px line. Opens like the boot terminal (320ms). Closing: the more-menu breaks like the other popups (purple lightning round the frame, cracks, glass shards); the right-click menu just folds into a line (180ms). Arrow keys / Enter / Esc / outside click. |
| Hamburger + drawer | `.burger` + `nav.drawer.frame-single` | three 2px pixel bars (44px target) fold into ✕ (240ms). Drawer slides in from `data-side` = left (default) or right over a dim layer (280ms); section labels in pixel font; current page = cyan text + 2px cyan bar + glow (`aria-current`). Item icons are 12×12 pixel SVGs drawn from 1px rects (play ▶, terminal `>_`, check ✓, gear, interrobang ‽ with a full-height stem), `image-rendering: pixelated`, one kind per drawer. Esc / dim click / picking an item closes, focus returns to the burger. Closing: purple lightning runs round the frame (660ms); from 420ms the drawer and its lightning judder sideways (no color fringes); then it shatters into glass while the dim fades (600ms). |
| Scrollbar | `.sv-track` > `.sv-thumb` (script `scrollbar.js`, page scroll) | native bar hidden; real scrolling stays native (wheel, keys, touch), the thumb mirrors it and can be dragged. Rail: faint 1px cyan line with pixel ticks every 48px. Thumb: 14 × 44px slab, top-right + bottom-left cut 4px, 1px cyan edge, surface inside, a pink neon pixel interrobang ‽ (7 × 11) in the middle, still. **Afterimages** while scrolling: outline copies of the thumb left behind at a rate that follows the speed (every 80ms when slow, down to 35ms when fast; no fixed count); each turns yellow → neon cyan → lime as it ages (700ms) and dims along an ease-in curve; when scrolling stops (160ms) they fade one by one, oldest first (60ms apart, 260ms each). Reduced motion: no afterimages. **Section snap** (`html.sv-snap`): `scroll-snap-type: y mandatory` on the blocks marked `data-snap` (`scroll-snap-align: start`; opt-in so nested cards don't snap), so wherever scrolling stops the page settles smoothly onto the nearest block top and never rests half-way across two; inside a block taller than the screen scrolling stays free. On by default; any `.switch[data-sv-snap]` (role=switch) toggles it, the choice is saved in `localStorage['sv-snap']`. Snap is lifted while the thumb is dragged. **Inner boxes** (dialogs, sheets): `scrollbar(box, host)` gives a scrolling box the same bar; the track sits in a non-scrolling `host` with the same edges, so the host's cut-corner outline never scrolls with the content (never let a `.card` itself scroll: its `::before` ring moves with the content). It returns a refresh function to call after the content changes. | hover / drag = stronger glow |
| Gallery | `.gal` > `.gal-strip` of `<img>` (script `gallery.js`, auto on `.gal:not([data-manual])`, `window.gallery(el)` for later ones) | One photo per view in a horizontal snap strip; every photo sits in the same box (height min(420px, 55dvh), `object-fit: contain`, surface-2 behind, 1px line edge) so mixed sizes look even. Bar under it (2+ photos): **[전체 보기]** on the left, **◀ n / N ▶** on the right. Swipe, ◀ ▶ or ← → (strip focused) step one photo. 전체 보기 = equal-cell grid (200px high cells), button turns into 한 장씩, ◀ ▶ hide. Tap / Enter on a photo = **zoom**: one page-wide `dialog.gal-zoom` (top layer, above other dialogs), photo fitted (scaled up or down, `object-fit: contain`) into a 94vw × 84dvh box with cyan edge and glow, ◀ n / N ▶ + ← → inside, Esc / backdrop / 닫기 closes. Toggling the grid fires `galresize` (bubbles) so a host can refresh its scrollbar. Reduced motion: steps jump instead of glide. | hover / focus = cyan edge |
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

## Page patterns

Rules for whole pages built with this kit (learned from the portfolio build). Components stay as specified above; these say how to put a page together.

| Pattern | Rule |
|---|---|
| One section = one screen | Every section is exactly one viewport tall (`height: 100dvh` minus page margins, `overflow: hidden`), marked `data-snap` with section snap on. No section ever peeks into the next screen, and the first screen shows no border of the second. Content that does not fit is **paged with the pager** (◀ ▶ under the section), never scrolled inside the section. Page breaks fall between whole units (a card, a timeline row), computed from the real screen size and recomputed on resize. |
| Grid limits from the screen | When the user picks rows × columns (cards per page), offer only combinations that fit one screen; disable the rest and clamp the current choice down. On phones force one column and hide the column choice. |
| HUD navigation | Navigation is a fixed HUD panel at the bottom-left (`.frame-double` 겹낫표, bottom-left + top-right), not a top bar: system label (`NAV // HUD`), one vertical list of section links (current = cyan + glow + ▸), settings (e.g. SNAP switch) under a hairline. Content always clears it (left padding = panel width + gap). Narrow screens (≤ 720px): it becomes a bottom bar and sections shrink by its height. While the window is being resized scrolling is locked and **the panels on screen shut down one after another in random order** (start times staggered 90–250ms, so they overlap; off-screen panels simply hide). Each: the kit purple lightning (`zapBorder`, no glass break; on the large main panels drawn **bold** (3px drawn on the canvas, slower loop ~520ms) with stronger glow, on top of the frame so it reads over the 겹낫표) wraps the panel's **own outline** (only panels that have a visible outline; never trace an invisible box); while it runs the panel and the bolt shake 1px left/right (the kit exit shake, `steps(9)`); the **plasma frame** grows round the outline (see Purple plasma; frame only, no fill or tint); **only after the lightning** the content fades (~0.14s), then the panel itself (border, corner ticks or 겹낫표; never an added frame) squeezes to a 2px center line (`scaleY`, ~0.4s) and the line fades. The outline must outlive the content, or it does not read as shutting down. The screen then stays **completely empty for at least 0.5s** after the last close, and longer while the size keeps changing. Once settled, the layout is recomputed and the panels open in reverse, faster than they closed (~0.3s), again one after another in random order (line appears, outline expands, content fades in), then scrolling is unlocked. |
| Boot → panel | Optional first-visit boot log ends on `Complete.`, flickers twice, then one full-screen `.frame-double` panel opens from a center line (clip-path) with a system title, and fades into the page. Once per session; skipped with reduced motion. |
| HUD section panels | Content sections may sit in a panel: 1px cyan hairline (≈18% mix), 14px corner ticks at top-left and bottom-right, a small system label top-right in Silver chip size (`SYS.PROFILE // ONLINE`). Same look on every panel of the page. |
| Background depth | Never a flat fill: a soft vignette (transparent center → ~65% black edges) plus a faint 48px cyan grid (~3.5% alpha) with dots every 96px (~10%), fixed behind everything. It must stay below notice. |
| Media cards | Photos rest desaturated and dim (grayscale, ~55% brightness); on hover / focus colour returns and the card edge turns cyan with a soft outer glow. |
| Popups (dialog / sheet) | The outline never scrolls: the dialog stays still and an inner box scrolls (`scrollbar(box, host)`), with `overscroll-behavior: contain` and the page locked while open, so a scroll never leaks to the page behind. Keep the scrollbar inside the cut corners (inset top and bottom by the cut size). Photos inside use the Gallery. |
| Motion budget | Ambient effects (scanline sweep, title flicker) play **once** on load, not on a loop. Motion belongs to entering a section and to selection. Remove decoration that carries no meaning (e.g. a random signal trace). |
| Pixel text next to boxes | Pixel faces (Silver, Terrarum) draw their capitals **low in the line box**, so anything centred on the line box looks off by 1–3px. Fixed numbers (measured): text centred on a box (a step square, a 26px row) → put it in a box of that height, centre it, then lift the glyphs `position: relative; top: -.15em`. A marker beside pixel capitals (▸ arrow, bullet, small icon) → drop the marker `position: relative; top: .13em` so it sits on the caps' centre. Never use `text-box-trim` for this (not reliable on grid/flex items). |
| Pixel digits in boxes | Centre a digit by its **ink**, not its advance width: offset = advance/2 − (inkRight − inkLeft)/2, measured with `measureText` once the fonts load, rounded to 0.5px. Then apply the visual correction measured on screen: Silver digits −0.5px, the same for every digit including 1. Recheck on a 3× capture whenever the face or size changes. |
| Checking alignment | Alignment is checked on a **3× capture**, not by eye at 1×: render the element scaled (`transform: scale(3)` or device scale 3), compare the marker / box centre with the caps' centre (top of cap to baseline), adjust in `em` so it holds at every size. Any new pairing of pixel text with a box or marker is checked this way before it ships. |
| Long frame arms | `.frame-double` / `.frame-single` arms are solid up to the scratched tip, and the tip is **at most 24px** (1/4 of the arm on small tags). On large panels a 1/4 tip read as a broken line. |
| Long tags | `.tag` is one fixed-height line. In lists where items can be long (skills), let tags grow (`height: auto; min-height: 26px; line-height: 1.25`) so text wraps inside the box instead of spilling out. |
| Title text | A title may be **plain**: text color, no glow, no glitch, set larger and bold (e.g. the person's name on a hero). This is allowed for one display title per page and overrides the "no fake bold on pixel fonts" rule for that title only. |
| Text effects need a reason | Glow and glitch are not default text styles. Glow marks **state** (hover, current item, selected, live system text such as boot logs); glitch is for a live alert or one deliberate moment. Static titles, roles and headings stay plain colored text. |
| Purple plasma (one effect, two uses) | The kit has **one** plasma model: a glowing energy line plus short jagged 1px arcs that spring out of it, swing to either side (front = white `#f4eaff`, behind = purple `rgba(170,90,255,.7)`), drift along a little and sink back in, re-jittered every frame. The **slider** uses it in cyan along its fill. **zapBorder** (the exit / shut-down lightning) uses it in purple: the glowing run travels round the element's outline and the arcs crackle off it. A **plasma frame** (panel shut-down) lays the divider's energy line itself round the outline: from the top-left corner, clockwise, the writhing 2px core with its purple halo and pulses grows until the loop is closed, arcs crackling off the lit part, then the panel closes with it (this, not a bolt sliding along the border, is the shut-down effect for main panels). A **divider** may use it in purple standing still: a vertical writhing 2px line with arcs swinging left / right, live while its screen is shown (e.g. a two-column timeline split, centred). Never use the zig-zag "random bolt" look; always this plasma. |
| Typing text | Text revealed by typing holds its final height from the start, so wrapping mid-typing never pushes the content below. |
| Duration rail (second timeline) | A period that runs beside a numbered timeline (education next to career) gets its **own rail with its own year marks**, never merged into the main trunk. The rail is dim; only the stretch the period covers lights, in one flat colour (no gradient on the bar). Year marks are short years (`’24`) on a tick off the rail. Three bar styles, all fine — pick the one that matches the main trunk: **Line** — 1px dim line, the stretch a 3px lit core with 3px end caps (a measuring bar). **LED meter** — 8px stack of 4px cells with 2px gaps, dim off the stretch, lit (with glow) on it. **Gauge** — a hollow 10px outlined track, the stretch a 4px glowing fill inset in it. No light beam between the bar and its text: the readout itself is the hologram (light text, glow, 1px red/cyan split, scans in bottom-up once). |
| Holographic glass | Every HUD box (navigation, terminal bar, side panels, info boxes) gets `.glass`: see-through tinted glass (mint → lavender), `blur(10px) saturate(1.4)`, a white sheen across the top-left (10% → 0 by 40%), faint 3px scanlines, a bright 1px inner top rim, a lilac glow from below and a soft drop shadow. Background + box-shadow only, so it stacks with the frame classes. Main content panels stay solid. Falls back to `--surface` with reduced transparency. |
| Reading size | Long-form panels set body text at **×1.4** of the kit tokens (body 20–21px, small 17–18px, fluid like the tokens). Popup sheets scale their whole body ×1.2 (`zoom`) so every child scales together. |
| Korean line breaks | Korean body text uses `word-break: keep-all` (breaks between words, never inside one) and `text-wrap: pretty`; titles use `text-wrap: balance`. Widen a sheet (up to ~1120px) before letting lines break badly. |
| No fallback glyphs as markers | Symbols the pixel fonts lack (▸ ✓ ✕ ▶ ㈜ …) are drawn by a fallback font and sit off the text's vertical center. List markers, check marks and the close ✕ are CSS mask icons sized in `em` and centred on the first line (`height: 1lh`); write `(주)` with plain parentheses. |
| Section label | Each section panel carries a tiny top-right label `SYS.<AREA> // <STATE>` (e.g. `SYS.LOG // RECORD`), a magenta `// 0N` number and a pixel title. |
| Terminal bar | Fixed glass bar under the main panel: green prompt `user@host:~$`, a blinking caret. A deliberate move (menu click) types `open ./<section>` then a `[####......] 90%` bar and `ok`. A forced move (wheel / swipe) types nothing: a red `ERROR: invalid input — forced exec` sits on the command line while the bar runs, and the old panel breaks with the purple plasma. On phones the prompt stays, one step smaller. |
| Numbered track | A career / history track numbers its nodes oldest → newest and tints them yellow → lime → mint → purple. |
| Wire orb | A wireframe icosphere (icosahedron, one subdivision) in a small HUD: cyan edges faded by depth, slow spin; one vertex per section, labels only on the front half. The current section's point glows lime. A move sends a signal along the great-circle arc between the two points (lifted slightly off the surface); a forced move makes it a purple crackling arc and the sphere shudders briefly. Hidden on phones. Not interactive. |
| Step HUDs | A process is a row of equal step HUDs (`Step 0N. Name`, a one-line text, a small magenta tag). States: standby (content dimmed, box unchanged), in progress (yellow ring, breathing label), complete (lime). Content that is earned by a step is locked (lock icon + one line) and fades in when the step completes; the box height never changes. |
| Status panel instead of toasts | Progress and completion messages go into a fixed-size side status panel (big state word, step checklist, one message line, a disabled-until-done action). Never pop a toast over the work area or insert a line that pushes layout. |
| Signals on circuits | Data / control signals follow the drawn traces exactly (never cut across a chip). A command is one thick beam with a fading tail; PWM is a stream of lime dashes whose duty breathes; feedback is a finer mint stream running back. Every leg grows out at the same speed from where the previous one ended. A fault is the purple plasma arcing between the broken ends, with sparks. |
| Print / PDF version | A strict document with no motion or gimmicks: A4 landscape, near-black `#0b0e12`, panels `#141920`, hairlines `#2a323c`, one blue accent `#5ea9e6`, a clean sans for text and a monospace for labels, a header rule (`NN · SECTION` / name) and a footer rule (role / `NN / total`) on every page; cover = name, role, chips and a static wire sphere. Built from the same data as the site. |

## Page shell (site preset)

The reference look for a whole site built with this kit. Code: `css/page-shell.css` (opt-in, load after `cyberpunk.css`), demo: `examples/page.html`. Asking for "a site in this kit" means this shell unless the brief says otherwise.

**Screen layout (desktop, > 720px)**

| Part | Position and size | Look |
|---|---|---|
| Orb HUD | fixed, left 16, top 16, 158 × 176, label `NODE // MAP` | `.glass` + `.frame-double`, 1px cyan @30% border, wire orb (`orb.js`) |
| File HUD | fixed, left 16, top 204, width 158 | `.glass` + `.frame-double`; label, document chip, kit `.ld-line`, status line. hidden when height ≤ 820px; icon = 3.5" floppy (shutter, label with the file type) |
| NAV HUD | fixed, left 16, bottom 16, width 158, natural height | `.glass` + `.frame-double` (`--edge: cyan`); label `NAV // HUD`, vertical links |
| Main panel | left edge 190 (`--main-l`), right 20; height `100dvh − 32 − term − 12` | `.frame-double` in **yellow**, translucent surface (35%) + a 4% cyan wash on the top 40% |
| Terminal bar | fixed, left 190, right 20, bottom 12, height 52 | `.glass`, 1px cyan @35% border, Silver 22px, green prompt, 2px cyan caret |

All left HUDs share one width (158) and one left edge (16); main panel and terminal share one left and right edge. Never let two fixed HUDs overlap: hide the lower-priority one (file HUD) first.

**Phone (≤ 720px)**: orb and file HUDs hidden; NAV becomes a wrapped bar at the top (left/right 14, links 40px tall, Silver 15px, no ▸); main pads down by the NAV's height; terminal at the bottom (left/right 14, bottom 6), prompt one step smaller. Main panel padding 36/16/14.

**Type sizes used by the shell** (desktop ≥ 1024px raises the kit tokens one step): label 19, chip 15, subtitle 19, title 26, display 36. Panel body ×1.4 (20–21, small 17–18). Section number Silver magenta `clamp(24px, 3vw, 32px)`; section title Silver `clamp(36px, 5.5vw, 64px)`, `.04em`; hero name Silver bold `clamp(44px, 9vw, 120px)`, line-height 1 (the one plain bold title); hero kicker Silver 32 lime; hero role display magenta; HUD labels (`NAV // HUD`, `FILE // DOWNLOAD`) Silver **15px** cyan (14 on phones); system label top-right chip size, muted.

**Colour roles in the shell**: main panel frame yellow; HUD frames and links cyan (mint); current link cyan + glow + ▸; section numbers and role magenta (lilac); prompt, status OK, progress trace lime/green; forced / error red. Photos rest grayscale at 55% brightness.

**Glass layers** (three depths, never mixed up): HUD boxes = kit `.glass` (blur 10, saturate 1.4, sheen, scanlines, top rim, lilac under-glow). Main panel = **not** glass: translucent surface 35% + cyan wash. Cards inside the panel = light glass: surface 55%, `blur(6px) saturate(1.2)`, inset top rim cyan 22%, inset glow cyan 6%.

**Background**: vignette + 48px cyan grid at 3.5% + dots every 96px at 10%, fixed (see Page patterns › Background depth).

**Buttons in the hero**: min-height 44, min-width 180, padding 0 28; one `.btn-primary`, the rest `.btn-weak`.

**Floppy download** (file HUD): the file is a 3.5" floppy (cut top-right corner, metal shutter with window, ruled white label with the type, write-protect notch). Its 1px outline carries the brand gradient yellow → lime → mint → violet at 55% opacity, rotating round the outline every 3s (conic-gradient on an animated `@property` angle); no outer glow. At rest the disk nudges up 3px every 1.6s ("push me in"). Above it sits a slim drive bar (66px, slot on its bottom edge, 4px activity LED). The disk sits in a bay clipped exactly at the slot edge. Click: INSERTING (disk slides up into the slot, .7s) → WRITING (LED blinks green, `.ld-line` fills) → SAVED // OK → the disk ejects → one-shot lock. Code: `page-shell.css` (`.dl-drive`, `.dl-bay`, `.dl-disk`, `.dl-doc`), demo: `examples/page.html`.

**One-shot actions** (download, submit): after the first use the control is disabled until reload (`aria-disabled="true"`, `href` removed, `tabindex=-1`, 40% opacity, grayscale). Each control is disabled independently (the hero button and the file HUD are separate). A file HUD shows its progress with the kit `.ld-line`, driven like `upload.js`: raise `--p` in steps and refresh `lastMove` each step (a single jump to 100 reads as a stall and the trace spikes); at 100 show `SAVED // OK` and hide the trace within 0.5s. Inside a frame set `--edge: var(--green)` on the trace, or it inherits the dim frame colour and disappears.

## Vertical centering

Pixel fonts (Silver, Terrarum) do not sit in the middle of their line box: capitals ride **low**, Silver digits ride **high**. Centering the box is not centering the ink. Follow these rules everywhere; any new pairing is checked on a 3× capture before it ships (Page patterns › Checking alignment).

1. **Rows are boxes with a fixed height, centred with flex/grid** (`display: flex; align-items: center; min-height: N`). Never centre with padding or line-height guesses. Use one height per row type: menu link 32 (40 on phones), step square / timeline node 26, button 44, terminal 52, sec-pager 56.
2. **Text centred on a box** (a node number, a period beside a 26px square, the first line of a timeline item): give the text a box of the same height, centre it, then lift the glyphs `position: relative; top: -.15em`.
3. **Marker beside pixel capitals** (▸, bullets, small icons): drop the marker `position: relative; top: calc(.13em − 1px)`.
4. **List markers and icons are CSS masks**, not glyphs: a grid `.9em 1fr` with a `::before` of `height: 1lh` and the mask centred in it, so the marker is centred on the **first line** whatever the font size.
5. **Silver digits beside Korean/Latin text** (dates, codes, GPA in a table or row): middle-align the cells (`vertical-align: middle` / `align-items: center`), then push the digit span down: 19px digits next to 17px text → `top: 3px` (measured at 1280×800). Re-measure if either size changes.
6. **Digits inside a small box**: centre by ink, not advance (offset = advance/2 − ink width/2 via `measureText`, rounded to .5px), then Silver −0.5px.
7. **Badges inline with text** (`.ct-deg`, status pills): `display: inline-block; vertical-align: 1px`; inside a flex row use `align-items: center` and drop the vertical-align.
8. **Mixed rows (title left, meta right)**: `display: flex; justify-content: space-between; align-items: center`. Use `baseline` only when both sides are the same face and size.
9. **Columns side by side share top and bottom edges**: put them in one grid row (`grid-template-rows: auto 1fr`, items `display: flex; flex-direction: column`) and let the last block grow; spread a list over the height with `justify-content: space-between` instead of fixed gaps.
10. **Panels fill the screen exactly**: section height = `100dvh − page margins − terminal`, `overflow: hidden`, content in a flex column, the pager pushed down with `margin-top: auto`. The hero centres its content vertically (`justify-content: center`).
11. **Never** use `text-box-trim`, negative margins on text, or `line-height: 1` on body text to fake centering. Fix it with the em offsets above, so it holds at every size.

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
| Use Silver for titles, Terrarum for body, DosStory as fallback | Add a third font, or fake bold on pixel fonts (exception: one plain display title, see Page patterns) |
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
  - 1.2 — Page patterns (one section = one screen with paging, screen-fitted grid limits, HUD navigation with stepped power-off/on, boot → panel, HUD section panels, background depth, media cards, popups, motion budget, pixel-text centering, long tags, typing height); `.steps-ind.vertical`.
  - 1.1 — scrollbar: section snap (`html.sv-snap`, `[data-snap]` blocks, mandatory, `[data-sv-snap]` switch, saved), inner boxes (`scrollbar(box, host)`), drag ignores page smooth scroll, denser afterimages (80 → 35ms); new Gallery (`.gal`: one photo per view, ◀ ▶ / keys, 전체 보기 grid, zoom dialog).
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
