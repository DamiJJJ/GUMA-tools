# STYLEGUIDE.md - GUMA-Tools

Generated from the code. Regenerate with `/styleguide`.

## Tech stack

- HTML5, one file per page, no templating.
- Tailwind CSS, vendored at `js/tailwind.js` (CDN build snapshot), `darkMode: "class"`.
- Vanilla JS - no modules, no imports. Every script is a global
  `<script src="js/...">`.
- HTML5 Canvas for card / document rendering, PNG export and clipboard copy.
- Web Components (`customElements`) for shared header, footer, history drawer,
  draft restore banner and export preview modal (`js/components.js`).
- Supabase REST for visit + download counters (`js/counters.js`).
- PWA: `manifest.json` + a service worker (`sw.js`) registered from
  `js/components.js`, so every page is installable and works offline.
- No build step. No package manager runtime. No CI build.

## File layout

```
/
├── index.html
├── about.html
├── officer_generator.html
├── firefighter_generator.html
├── business_card_generator.html
├── personnel_file_generator.html
├── bodycam_overlay.html
├── firearm_discharge.html
├── traffic_collision_report.html
├── arrest_report.html
├── prehospital_care_report.html
├── fire_code_inspection_report.html
├── investigative_report.html
├── probationary_evaluation.html
├── vehicle_pursuit_report.html
├── use_of_force_report.html
├── wanted_poster.html
├── bolo_status_board.html
├── readme.md
├── STYLEGUIDE.md
├── tailwind.config.js          # reference only (CDN reads js/tailwind-config.js)
├── manifest.json               # PWA manifest
├── sw.js                       # service worker (offline cache), must stay at root
├── assets/                     # logos, badges, favicons (192x192 PNG for factions),
│                               # apple-touch-icon.png (180x180, index/about)
│   ├── brand/                  # brand kit masters (SVG, PNG, icons) + usage rules
│   └── screenshots/            # showcase PNGs, one per generator page
└── js/
    ├── theme-init.js           # anti-FOUC + theme-aware favicon swap, runs first
    ├── tailwind.js             # Tailwind CDN snapshot
    ├── tailwind-config.js      # design tokens + animation component classes
    ├── guma-styles.js          # @layer base/components/utilities rules
    ├── components.js           # <guma-header>, <guma-footer>, <guma-search>,
    │                           # <guma-history-drawer>, <guma-draft-banner>,
    │                           # <guma-preview-modal>, <guma-logo>, <guma-about>;
    │                           # registers sw.js
    ├── search-index.js         # GUMA_SEARCH_INDEX - every tool, for the search palette
    │                           # and the "?" about hints
    ├── guma-glossary.js        # GUMA_TERMS / GUMA_TERM_FIELDS + GumaGlossary - one-line
    │                           # explanation under a jargon field while it is filled in
    ├── animations.js           # scroll reveal + tile stagger
    ├── counters.js             # Supabase visit/download counters + Hot/Popular flags
    ├── latest-video.js         # GumaLatestVideo - "Latest Video" tile on the index
    ├── guma-favorites.js       # starred tools - star on index tiles + Favorites row
    ├── factions.js             # FACTIONS dict (LSPD/LSSD/BCSO/SAHP/SADCR/...)
    ├── streets.js              # GTA V street-name pools (LS_STREETS, BLAINE_STREETS)
    ├── roll-call-quotes.js     # ROLL_CALL_QUOTES - closing quotes / sayings (BOLO board)
    ├── random-character.js     # shared "Randomize Character" form filler
    ├── history.js              # GumaHistory - localStorage saved cards/reports engine
    ├── history-wiring.js       # GumaHistoryWiring - shared save/serialize glue
    ├── guma-draft.js           # GumaDraft - autosaved form draft + restore offer
    ├── guma-clipboard.js       # GumaClipboard - canvas -> clipboard, one error copy
    ├── guma-upload.js          # GumaUpload - dropzone: click, drag & drop, paste
    ├── guma-fit.js             # GumaFit - shrink-to-fit text + input caps
    ├── guma-radio.js           # GumaRadio - radio groups that can be cleared again
    ├── photo-crop.js           # GumaPhotoCrop - drag/zoom photo inside the card frame
    │                           # (GumaPhotoCrop.create() for more than one photo)
    ├── canvas-edit.js          # GumaCanvasEdit - WYSIWYG editing on the document
    ├── body-diagram.js         # GumaBodyDiagram - front/back figure, marks + shaded zones
    ├── canvas-zoom.js          # GumaCanvasZoom - zoomable preview for tall sheets
    ├── mannequin-3d.js         # raw WebGL mannequin for the character description
    ├── ui-helpers.js           # buildFactionSwitcher() and small shared UI bits
    ├── guma-audio.js           # GumaAudio - shared Web Audio context + building blocks for egg sounds
    ├── guma-profile.js         # GumaProfile - shared user profile in localStorage
    ├── guma-locker.js          # GumaLocker - easter-egg registry, collect(), toast
    ├── guma-season.js          # GumaSeason - seasonal events by date, loads the season script
    ├── season-christmas.js     # GumaChristmas - header snow, Santa hat on the logo, present egg
    ├── tire-spin.js            # GumaTireSpin - rolling-tire SVG (about page)
    ├── easter-egg.js           # hidden burnout easter egg, opt-in via [data-guma-egg]
    ├── lightbar-egg.js         # hidden lightbar easter egg (theme toggle spam, every page)
    ├── donut-egg.js            # hidden donut rain easter egg ("donut" in the search palette)
    ├── logo-sound.js           # GumaLogoSound - sounds of the logo click eggs (rubber band, stamp)
    ├── internal-affairs-egg.js # GumaIaEgg - IA stamp when the arrestee is the arresting officer
    ├── reward-egg.js           # GumaRewardEgg - PUBLIC ENEMY / NOBODY stamp for a $10M+ or $0 reward
    ├── stamp-press.js          # GumaStampPress - hand + thud that press every rubber stamp on
    ├── evidence-locker.js      # Evidence Locker cabinet + dialog (about page)
    ├── bodycam-*.js            # bodycam overlay: cameras/layers/sound/render/stage/page
    └── <page>.js               # one JS file per generator/report
```

## Script load order

In `<head>`, in this exact order:

```html
<script src="js/theme-init.js"></script>
<script src="js/tailwind.js"></script>
<script src="js/tailwind-config.js"></script>
<script src="js/guma-styles.js"></script>
```

`theme-init.js` **must** run before paint to avoid a white flash in dark mode.

Cross-page utilities that pages call early (`js/guma-clipboard.js`,
`js/random-character.js`) also load in `<head>`, right after `js/guma-styles.js`.
Data files load before their consumers (e.g. `js/streets.js` before
`js/random-character.js`).

Everything else goes at the end of `<body>`, and order matters - each shared
module must precede the page JS that calls it. The two established tails:

```html
<!-- Card generators (officer_generator.html) -->
<script src="js/history.js"></script>
<script src="js/history-wiring.js"></script>
<script src="js/guma-draft.js"></script>
<script src="js/counters.js"></script>
<script src="js/search-index.js"></script>
<script src="js/components.js"></script>
<script src="js/factions.js"></script>
<script src="js/ui-helpers.js"></script>
<script src="js/guma-upload.js"></script>
<script src="js/guma-fit.js"></script>
<script src="js/photo-crop.js"></script>
<script src="js/app.js"></script>
<script src="js/animations.js"></script>
```

(Every page, cards and reports alike, also loads `js/guma-audio.js` +
`js/guma-profile.js` + `js/guma-locker.js` + `js/lightbar-egg.js` +
`js/donut-egg.js` right before `js/counters.js`, and `js/logo-sound.js` right
before `js/components.js` - see the notes below.)

```html
<!-- Report generators (prehospital_care_report.html) -->
<script src="js/history.js"></script>
<script src="js/history-wiring.js"></script>
<script src="js/guma-draft.js"></script>
<script src="js/guma-fit.js"></script>
<script src="js/canvas-edit.js"></script>
<script src="js/prehospital-care-report.js"></script>
<script src="js/counters.js"></script>
<script src="js/search-index.js"></script>
<script src="js/components.js"></script>
<script src="js/animations.js"></script>
```

- `guma-draft.js` sits right after `history-wiring.js`: it must be defined
  before the page JS calls `GumaHistoryWiring.register()`, which attaches it.
- Feature modules a report needs go after `guma-fit.js` and before the page JS
  (`use_of_force_report.html`: `guma-radio.js`, `canvas-edit.js`,
  `body-diagram.js`, then the page script).
- `search-index.js` loads on every page, right before `components.js` (the
  `<guma-search>` palette reads `GUMA_SEARCH_INDEX`), followed directly by
  `guma-glossary.js`, also on every page.
- `guma-favorites.js` loads on `index.html` only, right after `components.js`
  (it reuses `gumaAddTileAbout()` for the "?" on its tile copies) and before
  `animations.js` (so the first copies join the tile stagger). Starred keys
  live in `GumaProfile` (`profile.favorites`).
- `guma-profile.js`, `guma-locker.js`, `lightbar-egg.js` then `donut-egg.js`
  load on every page, right before `counters.js`: the header logo, theme
  toggle and search palette eggs collect evidence on any page, and the locker
  reads the profile.
- `guma-season.js` loads on every page, right after `guma-locker.js`. It
  loads the active season's script itself (see Seasonal events), so pages do
  not list season scripts - except `about.html`, which loads
  `season-christmas.js` right after it all year: the locker exhibit plays
  its jingle.
- `guma-audio.js` loads before every module that makes a sound: right before
  `guma-profile.js`, or right before `stamp-press.js` where that comes first
  (`arrest_report.html`). `logo-sound.js` loads on every page, right before
  `components.js`, which plays it on a logo click.
- A page-specific egg is a feature module like any other: on
  `arrest_report.html`, `internal-affairs-egg.js` sits right before
  `arrest-report.js`, whose first draw already asks it (likewise
  `reward-egg.js` right before `wanted-poster.js`). It collects through
  `window.GumaLocker?.collect()`, so loading before `guma-locker.js` is safe.
  An egg that lives inside a canvas pipeline may stay in that module
  instead: the bodycam outage (five taps on the battery) is part of
  `bodycam-render.js`, with `bodycam-stage.js` only forwarding the taps
  and `bodycam-sound.js` (loaded right before the render module) playing
  its soundtrack.
- `stamp-press.js` loads on every page that draws a rubber stamp
  (`arrest_report.html`, `wanted_poster.html`,
  `personnel_file_generator.html`), before the egg modules and the page
  script, whose first draw already asks it. `about.html` loads it too,
  before `guma-locker.js`: the Public Enemy / Nobody exhibits borrow its
  hand (`art()`). `about.html` also loads `bodycam-sound.js` (after
  `stamp-press.js`): the bodycam exhibit in the locker plays its track.
- Pages close with a small inline `<script>` bootstrap after `animations.js`
  (`DOMContentLoaded` -> page init + `GumaCounters?.initDownloadCounter(...)`).
  Keep it to wiring calls; logic belongs in the page JS.

## HTML conventions

- `<!doctype html>` lowercase.
- `<html lang="en" class="h-full">` - the UI is in English even though the team
  works in PL. Exceptions with Polish copy: `about.html`, the index tile
  descriptions (`<p class="guma-card-desc" lang="pl">`, mirrored by `summary`
  in `js/search-index.js`) and the "?" about hints (`about` in the same file,
  drawn by `<guma-about>` with `lang="pl"`). In those, write Polish sentences
  but keep tool, document, section and field names in English, as they appear
  on the generated output. The output itself is always English. The field
  glossary (`js/guma-glossary.js`) follows the same rule.
- File naming: `snake_case.html` at repo root.
- Body uses Tailwind utilities plus an optional `theme-*` accent class:
  `<body class="theme-navy-soft flex min-h-full flex-col">`.
- Every page includes `<guma-header></guma-header>` and `<guma-footer></guma-footer>`.
- Inline event handlers (`onclick="..."`, `oninput="..."`) **are** used here for
  form bindings - match the existing style rather than wiring `addEventListener`
  unless there is a reason.
- No inline `style="..."` except where JS toggles it (e.g. `style="display:none"`
  placeholders).
- No `<style>` blocks. All CSS goes through `js/guma-styles.js`.
- `<head>` links `manifest.json` and an `apple-touch-icon`: `index` / `about`
  use `assets/apple-touch-icon.png` (180x180); generator pages reuse their own
  192x192 icon, same as their favicon.
- **No emoji in UI.** Buttons and controls use inline SVG icons (lucide-style,
  16x16, `fill="none"`, `stroke="currentColor"`, stroke-width 2-2.5) so the icon
  inherits the button colour in both themes. Monochrome text glyphs (`✕`, `✓`)
  in small action links are fine.
- **Hot/Popular flags**: mark an element with `data-generator-key="<counter key>"`
  to make it eligible for a trend badge (`applyHotFlags()` decorates the top 2 by
  download count). Index tiles use the bare attribute (corner pill, moved to the
  front of their grid); nav links add `data-hot-flag="icon"` (small right-edge
  icon in the `guma-nav-flags` slot, out of the text flow).
- **New flags**: keys listed in `GUMA_NEW_GENERATORS` (`js/components.js`, next
  to `GUMA_VERSION`) get a "New" pill on their index tile and a star in their nav
  links' flag slot (`applyNewFlags()`), and move to the front of their group.
  It runs before `applyHotFlags()`, so the order is Hot, Popular, New, the rest.

## Tailwind & design tokens

Defined in `js/tailwind-config.js`. Two parallel palettes, dark and light:

| Concern    | Dark token    | Light token     |
| ---------- | ------------- | --------------- |
| Background | `guma-bg`     | `guma-l-bg`     |
| Panel      | `guma-panel`  | `guma-l-panel`  |
| Input bg   | `guma-input`  | `guma-l-input`  |
| Accent     | `guma-gold`   | `guma-l-gold`   |
| Border     | `guma-border` | `guma-l-border` |
| Text       | `guma-text`   | `guma-l-text`   |
| Muted text | `guma-muted`  | `guma-l-muted`  |

Usage in markup - always pair the light and dark variants:

```html
<div class="bg-guma-l-panel text-guma-l-text dark:bg-guma-panel dark:text-guma-text"></div>
```

Other tokens:

- Shadows: `panel`, `glow`, plus `panel-light` / `glow-light`.
- Max width: `max-w-8xl` = 2000px.
- Font stack: `font-sans` -> `Segoe UI, Arial, sans-serif`.
- Keyframes + `animation` entries: `guma-fade-up`, `guma-fade-up-dim`,
  `guma-fade-in`, `guma-slide-in-left` / `-right`, `guma-header-drop`,
  `guma-mobile-open`, `guma-slide-up-out`, `guma-dropdown-open`,
  `guma-logo-band` + `guma-logo-recoil` (header logo click), `guma-logo-stamp`,
  `guma-logo-star-spin`, `guma-logo-rule-sweep` (`<guma-logo>` click on About),
  the `guma-egg-*` set (easter egg), `guma-stamp-slam` (Evidence Locker
  CASE CLOSED stamp), `guma-reward-hand` + `guma-reward-ink` (Public Enemy /
  Nobody exhibit hover), `guma-donut-bite` (donut exhibit hover),
  `guma-ia-press` + `guma-ia-ink` (Internal Affairs exhibit hover),
  `guma-bcam-egg-dark` (bodycam outage exhibit hover) and `guma-gift-lid` +
  `guma-gift-box` (Christmas present: header catch and exhibit hover).

**A new colour or shadow goes into `js/tailwind-config.js`.** Never hard-code a
hex value in markup or an inline style.

`js/tailwind-config.js` also injects a second `<style type="text/tailwindcss">`
block holding the *animation* component classes (`guma-anim-header-drop`,
`guma-page-title`, `guma-panel-form`, `guma-panel-preview`, `guma-reveal`,
`guma-tile-stagger`, `guma-card`, `guma-card-disabled`, `guma-logo` +
`is-snapping` / `is-stamping`).
Structural and visual component classes live in `js/guma-styles.js`. Keep the
split: motion in the config file, everything else in the styles file.

## CSS layer rules (js/guma-styles.js)

One IIFE injecting one `<style type="text/tailwindcss">` with all three layers.
Sections are separated by `/* ─── Title ─── */` comments, in this order: Layout,
Panels, Upload dropzone, Themed scrollbar, Canvas preview, Photo cropping, Section
titles, Index tiles, Latest video widget, Form labels/inputs, Buttons, Form
section header, Faction switcher, Segmented control, Bodycam stage, Report
dynamic rows, Form grid helpers, Checkbox group, Rating scale rows, Multi-page
report (page strip + form tabs), WYSIWYG canvas editing, Easter egg (burnout),
Easter egg (lightbar), Easter egg (donut rain), Season: Christmas, Stamp press, Evidence Locker + evidence
toast (incl. the exhibit hover replays), Command palette.

Reuse before adding:

- `guma-page` - max-width page container with horizontal padding.
- `guma-panel` - themed panel surface with border + shadow.
- `guma-input`, `guma-label`, `guma-form-section` - form primitives.
- `guma-seg` + `guma-seg-btn` (with `.active`) - segmented control for a few
  mutually exclusive options (card layout picker, zoom control).
- `guma-tile-flag` (+ `-corner` / `-icon` position modifiers, `-hot` /
  `-popular` colour modifiers) - Hot/Popular badges, injected by `applyHotFlags()`.
- `guma-status` (+ `-new` / `-soon`) - pill under an index tile's description.
  `guma-status-soon` is static markup on disabled "Coming soon" tiles;
  `guma-status-new` (star + "New") is injected by `applyNewFlags()`. Released
  tiles carry no pill otherwise; an invisible placeholder reserves its line so
  all tiles keep the same height.
- `guma-nav-flags` - right-edge slot on a nav link holding its
  `guma-tile-flag-icon`s (Hot/Popular icon, New star). It sits in flow
  (`ml-auto`) and `[data-hot-flag="icon"]` links never wrap, so a long label
  widens the dropdown instead of running under the icons. Header dropdowns are
  `w-max min-w-[...]` for the same reason - do not give them a fixed width.
- `guma-cz-on` - set by `GumaCanvasZoom` on the preview box (from xl) to release
  the shared canvas caps and let the box scroll both ways.
- `guma-label-note` (quiet "(optional)" aside inside a label), `guma-field-hint`
  (one-line help under a field), `guma-link-remove` (small red "✕ Remove photo"
  action under a dropzone).
- `guma-zoom-*` - the shared zoom segmented control, used by both the WYSIWYG
  toolbar and `<guma-preview-modal>`.
- `guma-pages` + `guma-page-pill` (+ `.is-on`, `guma-page-pill-rm`) and
  `guma-page-add` - the "pages in this report" strip above the preview of a
  multi-page report with optional pages. A pill wraps a sr-only checkbox; `+` /
  check glyphs show the state. `guma-page-add` also styles a `<select>` used as
  an "add ..." menu.
- `guma-tabs` + `guma-tab` (+ `.active`, `.is-off`), `guma-tab-note`,
  `guma-sub-label` - one form tab per document page, for forms too long to
  scroll (vehicle pursuit report).

**Report form helpers (unprefixed - deliberate exception):** report pages share a
set of non-`guma-` layout classes, also under `@layer components`, reused across
`firearm_discharge`, `arrest_report`, `traffic_collision_report`,
`prehospital_care_report`, `investigative_report` and
`fire_code_inspection_report`:

- `.form-group` - label-over-input wrapper (`.form-group label` and
  `.form-group input/select` style the children, so a bare
  `<label>…</label><input>` inside gets the full themed treatment).
- `.two-col` / `.three-col` / `.four-col` - 2/3/4-column form grids.
- `.checkbox-group` / `.checkbox-item` - vertical checkbox list plus one row.

These predate the `guma-` prefix rule and are the established pattern for report
forms - **reuse them as-is on new reports; do not reinvent or rename them.**
The rendered document surface still uses `guma-*` tokens and classes.

Rules of thumb:

- A class reused in 2 or more places gets promoted to `guma-styles.js` as a
  `guma-*` class. Do not repeat the same `@apply` chain inline.
- `@layer base` (resets, body background, selection) and `@layer utilities`
  (one-off helpers) live in the same file - single source of truth.
- `guma-header { display: contents }` in `@layer base` is load-bearing: without
  it the custom-element host becomes the sticky `<header>`'s containing block and
  the sticky effect dies. Do not "clean it up".

## Shared JS modules

Each is an IIFE exposing one `window.*` object. Feature-detect and reuse instead
of forking a per-page variant.

| Module | Global | What it owns |
| ------ | ------ | ------------ |
| `guma-clipboard.js` | `GumaClipboard` | canvas -> PNG -> clipboard, plus the single insecure-context / unsupported error copy |
| `guma-upload.js` | `GumaUpload` | `init()` on a dropzone: click, keyboard, drag & drop and paste routing |
| `guma-fit.js` | `GumaFit` | `fitFont`, `fitBlock`, `wrapLines`, `colFonts`, `capFor`, `applyCaps`, `applyCapsBySelector` |
| `guma-radio.js` | `GumaRadio` | `makeClearable(root)` - clicking a selected radio clears it (paper "pick one" boxes may stay blank); idempotent, re-run on new rows |
| `photo-crop.js` | `GumaPhotoCrop` | `attach`, `setSource`, `paint`, `hasImage`, `getState`, `setState`, `reset`, `create` |
| `canvas-edit.js` | `GumaCanvasEdit` | `attach`, `begin`, `field`, `action`, `end`, `schedule`, `commitEdit`, `cancelEdit`, `isEditing`, `setZoom`, `fitZoom` |
| `history.js` | `GumaHistory` | localStorage store, thumbnails, quota recovery |
| `history-wiring.js` | `GumaHistoryWiring` | `register`, `save`, `buildFaction`, `setVal`, `setChecked` |
| `guma-draft.js` | `GumaDraft` | `attach` (called by `register`), `restore`, `discard` - autosaved form draft |
| `canvas-zoom.js` | `GumaCanvasZoom` | `create()` -> `attach({ canvas, wrap, control })`, `refresh()` |
| `search-index.js` | `GUMA_SEARCH_INDEX` | plain-JSON list of every tool, read by `<guma-search>`; its `about` field feeds the "?" hint on index tiles and page titles (`<guma-about>`, wired automatically by `components.js`) |
| `guma-glossary.js` | `GumaGlossary` | `textFor(el)`, `show(anchor, src)`, `hide()`, `reposition()` - Polish one-line explanation under a jargon field. Form inputs are wired automatically on focus; `canvas-edit.js` calls it for the WYSIWYG editor. Explanations live in `GUMA_TERMS`, fields map to them in `GUMA_TERM_FIELDS` by input id or id suffix after `_` (longest wins) |
| `counters.js` | `GumaCounters` | Supabase counters, `initDownloadCounter`, `applyHotFlags` |
| `random-character.js` | `randomizeCharacter(generatorKey)` | shared form filler |
| `tire-spin.js` | `GumaTireSpin` | side-view branded tire drawn in code, posed per frame by `draw(angle, rps)` |
| `stamp-press.js` | `GumaStampPress` | `gate(slot, id, place)` on every draw - a hand slams each newly appearing rubber stamp on (with a synthesised thud) and says when to paint it; `settle()` lands any stamp still in the air (the preview modal calls it before export); `art()` is the stamp in hand as still SVG for small art (locker exhibits) |
| `guma-audio.js` | `GumaAudio` | one shared `AudioContext` per page (`context()`, `warm()` from a gesture), `play(build, { late })` runs a sound on its own bus and returns a handle whose `stop()` fades it out; building blocks `envelope`, `filter`, `noise`, `softClip`, `tone`, `burst` |
| `guma-profile.js` | `GumaProfile` | shared user profile (`guma:profile`): `get`, `update(mutator)`, `subscribe` (also fires on changes from other tabs) |
| `guma-locker.js` | `GumaLocker` | easter-egg registry: `collect`, `has`, `list`, `progress`, `isComplete`, `closedAt`, `icon`, `subscribe`, `reset` + the "evidence collected" toast |
| `guma-season.js` | `GumaSeason` | seasonal events: `active(date?)`, `is(id)`, `register(id, start)`; sets `html[data-season]` and loads the active season's script |

### More than one photo (`GumaPhotoCrop.create`)

`window.GumaPhotoCrop` is one cropper, enough for a card with one photo. A page
with several photo slots on one canvas (the wanted poster) makes one cropper per
slot with `GumaPhotoCrop.create()` and attaches each to the same canvas and
`.guma-pc-wrap` host; croppers sharing a canvas settle its cursor and
`guma-pc-on` between them. On a redraw where a slot is not on the canvas, call
`crop.paint(ctx, null)` so the stale slot stops catching drags and its tool bar
hides.

With many small slots side by side (the BOLO status board, up to 14 mugshots)
pass `toolsOnHover: true` to `attach()`: each slot shows its tool bar only
while the pointer is over it, instead of a row of overlapping bars. That page
keeps a fixed pool of croppers and hands a free one to each new subject, so
removing a subject never moves photos between cards.

History photos are stored with `GumaHistory._downscaleAvatar(src, w, h,
"contain")`. Pass `"jpeg"` as a fifth argument when an entry carries more than
one photograph - PNG copies of two photos fill the localStorage quota after a
handful of saves. Keep PNG for anything that needs transparency (logos).

### Zoomable preview for tall sheets (`GumaCanvasZoom`)

A sheet too tall to be both whole and legible in the sticky preview (the wanted
poster) gets a zoom control. Make one instance per canvas, attach it, and call
`refresh()` at the end of every draw when the sheet height follows content:

```js
const wpZoom = GumaCanvasZoom.create();
wpZoom.attach({ canvas, wrap: host, control: document.getElementById("wpZoom") });
// in wpRender(): wpZoom.refresh();
```

The control is an empty `<div class="guma-zoom guma-zoom-sm hidden xl:flex">`;
the buttons are injected. Zoom only changes the canvas CSS width, never the
backing store, so export and `GumaPhotoCrop` keep working. It is active from xl
only; below that the page keeps the plain capped preview.

### Shrink-to-fit text (`GumaFit`)

Overlong values are scaled down, never cut with an ellipsis. `applyCaps` /
`applyCapsBySelector` set `maxLength` on `<input>`s from the real cell width, so
the form cannot hold more than the document can print. `applyCaps` only touches
`<input>` - a `<textarea>` needs its own `maxlength` in the markup.

### WYSIWYG editing (`GumaCanvasEdit`)

A page registers hitboxes during its normal draw pass, then attaches:

```js
window.GumaCanvasEdit?.attach({
  canvas: document.getElementById("docCanvas"),
  frame: document.getElementById("ceFrame"),
  toolbar: document.getElementById("ceToolbar"),
  redraw: drawForm,
  key: "firearm",
});
```

A field's `kind` is one of `text | check | select | date | datetime | time |
multiline`. `multiline` is inferred when the source element is a `<textarea>` and
opens a floating `<textarea>` (`.guma-ce-editor-multi`) over the narrative boxes:
Enter inserts a newline, Tab advances, Escape reverts. Editing is gated behind a
media query - it stays off on small screens.

### Export & preview modal (`window.GumaExport`)

Every generator exposes its export to `<guma-preview-modal>` instead of wiring
its own download / copy buttons:

```js
window.GumaExport = {
  download: downloadPng,
  copy: copyDocToClipboard,
  canvas: () => document.getElementById("docCanvas"),
  // optional, multi-page documents only:
  pages: () => [{ label: "Investigative Report", canvas: page1 }, ...],
};
```

Routing exports through the modal keeps counters and history firing from one
place. The modal opens at the zoom that fits the whole document and offers a
segmented zoom control, ctrl+wheel and a fit-following resize handler.

**Multi-page documents (`investigative_report`):** both sheets render stacked on
the ONE page canvas (white page rects separated by a `PAGE_GAP` strip), so the
preview modal, history, clipboard and canvas-edit wiring keep working unchanged.
Each page's height comes from running the same draw function once against a 1x1
measuring canvas with hitbox registration gated off (`REG` flag), then once for
real - no hand-maintained height formula. When `pages()` is present the modal
shows one sheet at a time with a `‹ Page n / N ›` pager (arrow keys work) and
passes the visible index into `download(pageIndex)` / `copy(pageIndex)`, so each
sheet exports as its own readable PNG. History always stores the full stacked
document.

**Agency seal on a report (`fire_code_inspection_report`):** most reports have
no faction switcher - the agency is an editable header line. A report whose paper
original carries a department seal uses `buildFactionSwitcher()` instead
(LSCoFD / LSFD / Custom, filtered by `FACTION_TYPE.FIRE`). The switcher sits
above `<main>`, outside the form panel, because `.guma-ce-host` hides the form
while the document is edited in place. Document wording that follows the agency
(header lines, HQ address, local fire code name, hotline) lives in a per-report
sub-object on the faction (`FACTIONS[key].inspection`, like `businessCard`).
Custom draws no seal and its typed name becomes the editable header line, the
same as the agency-line reports.

**Optional pages (`vehicle_pursuit_report`):** the same stacked canvas, but the
page set is chosen by the user. Fixed pages are toggled by `pg_<key>` checkboxes
in a `guma-pages` strip that lives in the preview panel, not the form - the form
is visually hidden while in-canvas editing is on, and the page set must stay
editable there. Repeatable pages (Additional Unit, Findings Receipt) are added
and removed from the same strip, each with its own form tab and its own id
prefix (`ua<n>_`, `rc<n>_`). Because the form is generated from tables and grows
with the pages, history serializes every id'd control under the form panel and
the strip, plus the lists of repeatable page numbers, instead of a hand-kept
field list.

**Body diagram (`use_of_force_report`, `js/body-diagram.js`):** a document that
needs marks on a person draws `GumaBodyDiagram.draw(ctx, box, state)` into a
box and keeps the state, `{ marks: [{ t, v, x, y }], zones: { "<view>:<zone>":
type } }`, as a plain object next to its form values in the saved payload (run
it through `normalize()` on hydrate). Mark coordinates are relative to each
figure, not to the box, so editors of any size agree. There are two editors
and both write through one page-level `setState()`: `createWidget()` puts a
canvas in the form panel (below xl), and `attachOverlay()` takes clicks on the
document canvas while in-canvas editing is on. It also mounts a floating tool
column (`guma-bd-float`) as DOM chrome. The page reports the box it painted
through `getBox()` and must register **no** `GumaCanvasEdit` field or action
inside that box, because the overlay owns clicks there. Attach the overlay
after `GumaCanvasEdit.attach()` so its cursor wins over the figure.

### Multi-file features

When one feature outgrows a single file, split it by responsibility and keep the
`<feature>-<part>.js` naming, as the bodycam overlay does:

- `bodycam-cameras.js` - static camera data
- `bodycam-layers.js` - geometry
- `bodycam-sound.js` - outage easter egg soundtrack (Web Audio)
- `bodycam-render.js` - drawing + pixel effects, owns `state`
- `bodycam-stage.js` - direct manipulation on the frame
- `bodycam-overlay.js` - page wiring only

## JS conventions

- `"use strict";` at the top of every file.
- 2-space indent, double quotes, semicolons.
- `function name() {}` for top-level handlers wired via inline `onclick=`;
  arrow functions for callbacks.
- State vars at the top of the file (`let FACTION_KEY;`, `let faction;`).
  `UPPER_SNAKE` for true constants (`FACTIONS`, `GUMA_VERSION`), `camelCase` for
  everything else.
- Function names are camelCase verbs (`switchFaction`, `applyCustomFaction`,
  `populateSelects`, `randomizePay`). Page-specific helpers may take a short
  page prefix (`fdSerializeState`, `bcamRender`).
- Section dividers - pad with box-drawing characters. Width follows the file:
  about 65-70 columns in shared modules (`history.js`, `guma-draft.js`,
  `components.js`), about 80 in page and feature files (reports,
  `wanted-poster.js`, `canvas-zoom.js`, `bodycam-*`). Match the file you are in.

```js
// ── Switch faction ────────────────────────────────────────────
```

- Shared modules open with a header comment: the file path, a divider with
  the module name, then a short paragraph on what it owns and why.
- No em / en dashes anywhere (comments, copy, docs) - use a plain `-`.

- **All comments in English**, inline and JSDoc alike. A few legacy PL comments
  survive in `guma-styles.js`, `tailwind-config.js` and `components.js`; migrate
  them when you touch those lines.
- Some globals are deliberate (`faction`, `FACTION_KEY`) so inline `onclick`
  handlers can reach them. Match the surrounding pattern - do not introduce a
  module system for one file.
- **Shared data files**: static lookup pools live in their own `/js/` file as
  top-level `UPPER_SNAKE` consts (`FACTIONS`, `LS_STREETS`, `BLAINE_STREETS`,
  `ROLL_CALL_QUOTES`).
  Consumers guard with `typeof X !== "undefined"` when the data may be absent.
- **Shared feature utilities**: wrapped in an IIFE exposing a single `window.*`
  entry point; they feature-detect the page via `document.getElementById(...)`
  and `typeof` checks instead of forking per-page variants.
- Optional chaining on shared globals (`window.GumaCanvasEdit?.attach(...)`) so a
  page still works when a module is not loaded.

## Naming

| Thing                | Convention                    | Example                                                              |
| -------------------- | ----------------------------- | -------------------------------------------------------------------- |
| HTML files           | snake_case                    | `firearm_discharge.html`                                             |
| JS files             | kebab-case                    | `business-card.js`, `arrest-report.js`, `prehospital-care-report.js` |
| HTML IDs             | camelCase                     | `customFactionPanel`, `photoInput`                                   |
| Tailwind utilities   | kebab-case (Tailwind default) | `bg-guma-l-panel`                                                    |
| Custom component cls | kebab + `guma-` prefix        | `guma-input`, `guma-panel`                                           |
| Data attributes      | kebab-case                    | `data-generator-key`, `data-hot-flag`, `data-guma-egg`               |
| JS functions         | camelCase                     | `switchFaction()`                                                    |
| JS constants         | UPPER_SNAKE_CASE              | `FACTIONS`, `GUMA_VERSION`                                           |
| JS globals (modules) | `Guma` + PascalCase           | `GumaFit`, `GumaPhotoCrop`, `GumaCanvasEdit`                         |

New JS files use **kebab-case**, cards and reports alike.
`firearm_discharge_investigation.js` is a lone legacy snake_case holdover; do not
copy it. Paired HTML pages stay `snake_case.html` regardless.

## Theming (dark / light)

- Dark is the default. `theme-init.js` reads `localStorage["guma-theme"]` and
  toggles `html.dark` synchronously before first paint.
- The toggle lives in the header (`<guma-header>`, `components.js`).
- Pages using the brand favicon (`index`, `about`: `favicon.ico` fallback +
  `favicon.svg`) get the SVG swapped to `favicon_dark.svg` in dark mode by
  `gumaApplyThemeFavicon()`, re-run on every toggle;
  generator pages keep their own static favicons.
- Per-page accent: add `theme-navy` (default), `theme-navy-soft` or `theme-red`
  to `<body>`. These only affect the dark-mode background gradient.
- **Every visual change must be checked in both modes.** New `guma-*` classes
  need `dark:` variants where relevant.

## Adding a new generator (checklist)

1. Create `<name>.html` at repo root, copying the closest existing generator.
   Include the four head scripts in order.
2. Add the body accent class: `theme-navy-soft` (cards, most reports),
   `theme-red` (fire), default navy for index / business card.
3. Drop in `<guma-header>` + `<guma-footer>`.
4. Create `js/<name>.js` (kebab-case, even for reports). Page-specific logic
   only - shared helpers go to an existing module or a new shared file. Reports
   reuse `.form-group` / `.two-col` / `.checkbox-item`.
5. Expose `window.GumaExport` and add `<guma-preview-modal>`; do not build your
   own download/copy button pair.
6. Register the page in `js/components.js` - the `isCard` / `isReport` / `isImage`
   arrays and the dropdown + mobile link lists (with `data-generator-key` and
   `data-hot-flag="icon"`), so the header highlights correctly and the page joins
   the Hot/Popular flags. Add the same `data-generator-key` to its `index.html`
   tile, and add that key to `GUMA_NEW_GENERATORS` (reset the list when
   `GUMA_VERSION` is bumped). Add an entry to `js/search-index.js` too (`id` =
   the same key), or the page is missing from the search palette. Give it an
   `about` block (who / when / where / contains, in Polish) and the "?" hint
   appears on its tile and next to its `h1.guma-page-title` by itself.
7. Wire **Saved Cards / Reports** (see below): page-specific `serialize` /
   `hydrate` / `buildLabel` (+ `buildFaction`), one `GumaHistoryWiring.register`,
   `await GumaHistoryWiring.save(canvas)` in the download and copy paths, and the
   three markup additions. Load `js/guma-draft.js` after `history-wiring.js` and
   the page gets form drafts for free.
8. For a report, wire `GumaCanvasEdit.attach({...})` and `GumaFit.applyCaps`.
9. **Seed the download counter row in Supabase** (see below). Skipping this
   leaves the counter permanently dead, silently.
10. Render a demo export into `assets/screenshots/<name>.png` with realistic
    Los Santos sample data (use `/screenshot`).
11. Update `readme.md`: a row in **Available Generators** plus a Features
    sub-section (use `/readme`).
12. Add faction icons / assets to `assets/` if needed (192x192 PNG).
13. Test in light + dark, PNG download and clipboard copy, and save -> reload
    from the drawer.
14. Use `/commit` for the message, `/changelog` for the announcement.

## Download counters (Supabase)

`js/counters.js` talks to one table, `public.counters` (`key` text, `value`
number). Two kinds of key:

- `visits`, the global page-visit count in the footer.
- `downloads_<generator key>`, one per generator, e.g. `downloads_officer`.

**The row has to exist before the generator ships.** As deployed, the
`increment_counter` RPC bumps an existing row without creating a missing one, and
a generator whose row was never seeded then counts nothing and shows nothing:
`_getCounter` returns `null`, so `initDownloadCounter` never unhides the
"Generated N times" line and the page just looks like it has no counter. This bit
`arrest` and `bodycam`, which sat with no row for weeks after launch. (If the RPC
is ever changed to upsert, update this paragraph; seeding stays correct anyway.)

After adding a generator, run this in **Supabase -> SQL Editor**:

```sql
insert into public.counters (key, value) values
  ('downloads_<generator key>', 0)
on conflict (key) do nothing;
```

`on conflict do nothing` makes it idempotent: re-running can never reset a live
count, so pasting the whole known key list at any time is safe.

The generator key must be identical in four places, or the counter, the flags, or
both go quiet:

| Where | What |
| ----- | ---- |
| `<page>.html` | `initDownloadCounter("<key>", "downloadCount", "downloadBtn")` |
| `js/<page>.js` | `GumaCounters.trackDownload("<key>")` in the copy path |
| `index.html` tile + `components.js` nav links | `data-generator-key="<key>"` |
| Supabase | a `downloads_<key>` row |

Current keys: `officer`, `firefighter`, `business_card`, `personnel`, `firearm`,
`traffic`, `arrest`, `pcr`, `investigative`, `evaluation`, `pursuit`, `uof`,
`bodycam`, `chardesc`, `wanted`, `fire_inspection`.

**Verify:** open the page. "Generated 0 times" should appear under the export
button (it stays hidden while the row is missing). Copy to clipboard once,
reload, and the count should read 1.

## Saved Cards / Reports (history)

Every generator can persist exported documents to `localStorage` and reload them
into the form. The engine is **generator-agnostic** - you only wire the
page-specific parts.

Three shared pieces (do not fork them):

- **`js/history.js`** -> `window.GumaHistory`: storage API (`save` / `list` /
  `load` / `setPinned` / `remove` / `clear` / `subscribe`) keyed by
  `guma:history:<key>`. Dedup of identical consecutive saves, pinned-aware FIFO
  trim (limit 10 unpinned), quota recovery. Plus `_downscaleAvatar` and
  `_makeThumbnail`.
- **`js/history-wiring.js`** -> `window.GumaHistoryWiring`: owns the save
  orchestration, the `GUMA_*` globals and the universal faction descriptor.
  API: `register(cfg)`, `save(canvas)`, `buildFaction(payload, opts)`,
  `setVal(id, v)`, `setChecked(id, v)`.
- **`<guma-history-drawer>`** (in `js/components.js`): the whole drawer UI (list,
  pin, remove, clear-all modal, counter, faction badge). Reads
  `window.GUMA_GENERATOR_KEY`, `window.GUMA_GENERATOR_NOUN` and calls
  `window.GUMA_HYDRATE`. **Do not touch the drawer** to wire a new page.

### Globals the engine reads

| Global                | Set by                  | Purpose                                        |
| --------------------- | ----------------------- | ---------------------------------------------- |
| `GUMA_GENERATOR_KEY`  | `register({ key })`     | storage namespace (`guma:history:<key>`)       |
| `GUMA_GENERATOR_NOUN` | `register({ noun })`    | `"card"` (default), `"report"`, `"description"` or `"poster"` - drawer copy |
| `GUMA_HYDRATE`        | `register({ hydrate })` | function the drawer calls on load              |

### Wiring a new generator (recipe)

In `js/<page>.js`, write only the page-specific functions, then register:

```js
// ── Saved cards: serialize / hydrate / wiring ─────────────────
function pgSerializeState() {
  // JSON-friendly snapshot of the real form fields. May be async if there is
  // a photo: photoDataUrl = await GumaHistory._downscaleAvatar(src, w, h)
  // (use the real canvas slot dims). Stable output - no random/time fields.
}
function pgHydrateState(payload) {
  // Inverse, safe (missing field = no-op). Faction first (switchFaction(...)),
  // then GumaHistoryWiring.setVal / setChecked, then rebuild dynamic rows in
  // saved order, then call the page's render fn (generate.../refreshPreview()).
}
function pgBuildLabel(payload) {
  // Short human title from the key fields. Do not repeat info already shown by
  // the corner faction badge.
}

GumaHistoryWiring.register({
  key: "<unique-key>",
  noun: "report", // or "card"
  serialize: pgSerializeState,
  hydrate: pgHydrateState,
  buildLabel: pgBuildLabel,
  // omit buildFaction entirely if the page has no faction switcher
  buildFaction: (p) =>
    GumaHistoryWiring.buildFaction(p, { customShort: (pp) => /* custom name */ "" }),
});
```

Then in the download **and** copy handlers, once the PNG is final, call
`await GumaHistoryWiring.save(canvas)` with the real page canvas. `save()` picks
the thumbnail source automatically: `payload.photoDataUrl` if present, otherwise
the canvas.

Markup (3 additions):

1. **Saved button** in the preview-panel header (next to "Preview" / "Document",
   far right), `border-2` gold accent - copy the block from any wired page. The
   drawer updates `#gumaHistoryCount` itself (shows `0` when empty).
2. `<guma-history-drawer></guma-history-drawer>` just before `</body>`.
3. `history.js` -> `history-wiring.js` -> `guma-draft.js` first in the
   end-of-body script order, then `components.js` and the page JS.

### Rules

- **The faction descriptor stores a path only** (`FACTIONS[key].icon` or
  `assets/custom.png`) - never base64. Pages without factions omit
  `buildFaction`; the badge simply does not render.
- Serialize output must be **stable** - dedup compares `JSON.stringify(payload)`.
- Dynamic rows: serialize an array, hydrate by clearing the container, resetting
  its counter and re-adding rows in saved order (mind whether the page's add-row
  prepends or appends).
- No `alert` / `confirm` - "✕ Remove" deletes immediately; the only modal is the
  drawer's built-in "Clear all".

### Form drafts (`GumaDraft`)

The in-progress form survives reloads and closed tabs. `GumaDraft` reuses the
same `serialize` / `hydrate` pair: `GumaHistoryWiring.register()` calls
`GumaDraft.attach(cfg)` when `js/guma-draft.js` is loaded, so a page needs no
extra code.

- One draft per generator under `guma:draft:<key>`, written 600 ms after the
  last edit and on `pagehide` / tab hide. It is removed again when the form is
  back to its untouched baseline (captured after the page's own load-time
  setup).
- On the next visit the page opens blank and `<guma-draft-banner>` offers
  Restore / Discard. Nothing is saved until the user answers; typing into the
  blank form counts as Discard.
- This is why serialize must be stable and hydrate must be safe on partial
  payloads - the draft check runs both on every page load.
- Exceptions: `character_description` registers history but deliberately does
  not load `guma-draft.js`; `bodycam_overlay` has no history and no drafts.

## Easter eggs & Evidence Locker

Every easter egg is a piece of evidence. Found ones are stored in the shared
profile (`js/guma-profile.js`, localStorage key `guma:profile`) and shown in the
Evidence Locker - the two-door cabinet left of the disclaimer on `about.html`
(`js/evidence-locker.js`). The profile is one object for everything the app
remembers about the user, so new per-user state (e.g. a rank counter) gets a
field there plus a default in its `_migrate()`, not a new localStorage key.

Adding a new egg:

1. Add an entry to `EVIDENCE` in `js/guma-locker.js`: `id` (kebab-case), `title`,
   `note` (shown once found), `fx` (hover replay in the locker, styled via
   `.guma-locker-icon[data-fx="..."]`), `sound()` (the egg's sound, played
   with that hover and cut when the pointer leaves - return the
   `GumaAudio.play()` handle, timed to the hover keyframes), `icon()`
   returning a fresh element and, optionally, `hint` - the note on the still
   classified exhibit (a seasonal egg says when to look for it).
   The order sets the exhibit letter (A, B, ...). Keep the title to one line
   and the note to two at the 4-column width (about 65 characters): the
   tallest card sets the row height for every page. Nothing else to do - the
   locker pages through the exhibits on its own (below).
2. Call `window.GumaLocker?.collect("<id>")` from the egg's own code when it
   fires. It is idempotent - only the first call stores the find and shows the
   toast - so call it on every trigger. Call it after any full-screen scene
   ends (see `dismiss()` in `js/easter-egg.js`), so the toast is not hidden
   under it.
3. Give it a sound. Every egg has one, synthesised with Web Audio on the
   shared context of `js/guma-audio.js` (no audio files in the repo): build
   it as `(ctx, out, t) => ...` into `out`, play it with
   `GumaAudio.play()`, and expose it on the egg's global so `sound()` in the
   registry can reach it. A page that does not load the egg's script stays
   silent, so `about.html` must load it for the locker exhibit to play.

The dialog never scrolls; it pages instead (`layout()` in
`js/evidence-locker.js`). On open and on resize it measures the tallest card
with every exhibit on the shelf, then a page holds as many rows as fit the
panel's `max-h-[94vh]` (2 at most, 1 at least) times the grid's current
columns (2/3/4). When even one row does not fit (short phones) the panel goes
`is-compact` (smaller icons). A short last page keeps the grid at a full
page's height, so the dialog does not jump. Pages turn with the arrows next
to the count, the arrow keys or a swipe, and the dialog always opens on
page 1.

The total grows with the registry. `lockerClosedAt` is set the first time every
exhibit is in and is never cleared, so a future reward can rely on it.
`GumaLocker.reset()` empties the locker from the console for testing.

## Seasonal events

Holiday decorations switch on by date. `SEASONS` in `js/guma-season.js` holds
one entry per season: `id`, `from` / `to` (`"MM-DD"`, both days included, may
wrap over New Year), `enabled` (`false` keeps it off whatever the date) and
`script`. While a season is on, `guma-season.js` sets `html[data-season="<id>"]`
and, once the DOM is ready, appends that script to the page; off-season
nothing of it loads.

- A season script calls `GumaSeason.register("<id>", start)`. `start()` runs
  once, only while that season is active, so a page may load the script
  off-season just for what it exposes (`about.html` and the Christmas jingle).
- Decorations stay in the shared chrome (header, logos, eggs). The document
  generators are left alone - their output is for serious RP.
- Anything the season mounts goes in hidden first, like the eggs: the Tailwind
  CDN compiles a class only after it shows up in the DOM.
- Honour `prefers-reduced-motion` (no falling snow, no tumbling) and check
  both themes.
- Preview: `?season=<id>` forces a season on, `?season=off` switches them all
  off, `?season=auto` returns to the calendar. The choice sticks for the tab
  (sessionStorage).

Christmas (`js/season-christmas.js`, 5-27 December): snow in the header bar
(a canvas behind the nav, one still frame under reduced motion), a Santa hat
on the GUMA shield (header and `<guma-logo>`) and a present that now and then
drops into the header. Catching it collects the `christmas-gift` exhibit, a
seasonal egg: its `hint` in the registry tells a locker visitor when to look.
`GumaChristmas.dropGift()` drops one at once, for testing.

## PWA / service worker

- `sw.js` lives at the repo root (its scope is the folder it is served from)
  and is registered once, at the end of `js/components.js`, skipped on
  `file://`.
- Same-origin GETs only. Pages and scripts are network-first, so a deploy is
  picked up on the next load; images and other assets are
  stale-while-revalidate. Cross-origin calls (Supabase, Kick, randomuser.me)
  bypass it.
- Bump `CACHE` (`guma-v1`) only to force-drop everything older versions
  cached. A new page needs no SW change - it is cached on first visit.

## Showcase screenshots

- After a new generator or a significant change to the output's appearance,
  render a demo export and save it as `assets/screenshots/<page name>.png`.
- The file is the rendered canvas, not a screenshot of the page.
- **Sample data must be American / Los Santos**, never Polish: US person names,
  LA / Los Santos streets and areas (Vespucci Blvd, Vinewood, Del Perro, Mission
  Row), US date and number formats, and the project's own agencies.

## Things to avoid

- Static `.css` files.
- `<style>` blocks in HTML.
- Emoji in buttons or GUI copy - use inline SVG icons.
- New CDN scripts without explicit approval.
- `npm install`, build steps, module bundlers.
- ES module `import` / `export`.
- Hex colours hard-coded in markup or inline style - always go through tokens.
- Per-page download/copy button pairs - route exports through `GumaExport` and
  `<guma-preview-modal>`.
- Ellipsis truncation of overlong values - use `GumaFit` shrink-to-fit + caps.
- Renaming public-facing paths without updating every internal link (header
  dropdowns in `components.js`, readme tables, `index.html` tiles).
