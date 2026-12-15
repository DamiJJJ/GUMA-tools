// Shared app styles - every @layer base/components/utilities rule lives here

(function () {
  const style = document.createElement("style");
  style.type = "text/tailwindcss";
  style.textContent = `
    @layer base {
      html {
        @apply h-full;
      }

      body {
        @apply min-h-full font-sans antialiased text-guma-l-text dark:text-guma-text;
        background-color: #eef2f9;
        background-image:
          radial-gradient(circle at top, rgba(45, 71, 135, 0.06), transparent 28%),
          linear-gradient(180deg, #f8fafd 0%, #eef2f9 40%, #dde4f0 100%);
        background-attachment: fixed;
      }

      /* Dark mode default = navy (index, business_card) */
      html.dark body {
        background-color: #03034a;
        background-image:
          radial-gradient(circle at top, rgba(240, 192, 64, 0.08), transparent 28%),
          linear-gradient(180deg, #06065f 0%, #04045e 40%, #03034a 100%);
      }

      /* Dark mode override = navy soft (officer, firearm, traffic) */
      html.dark body.theme-navy-soft {
        background-color: #03154a;
        background-image:
          radial-gradient(circle at top, rgba(240, 192, 64, 0.08), transparent 28%),
          linear-gradient(180deg, #06305f 0%, #04045e 40%, #03154a 100%);
      }

      /* Dark mode override = red (firefighter) */
      html.dark body.theme-red {
        background-color: #4a0303;
        background-image:
          radial-gradient(circle at top, rgba(240, 192, 64, 0.08), transparent 28%),
          linear-gradient(180deg, #5f0606 0%, #5e0404 40%, #4a0303 100%);
      }

      /* The <guma-header> host would otherwise become the sticky <header>'s
         containing block and cap it at its own height, killing the sticky
         effect. display:contents promotes <header> to a direct body child. */
      guma-header {
        display: contents;
      }

      /* The palette host is appended to the end of <body>; as an inline box it
         would add a stray line at the bottom of every page and give the
         browser something to scroll to when the dialog takes focus. */
      guma-search {
        display: contents;
      }

      ::selection {
        background: rgba(45, 71, 135, 0.25);
        color: #ffffff;
      }
      html.dark ::selection {
        background: rgba(240, 192, 64, 0.35);
        color: #fff;
      }

      /* Date/time picker icon - invert tylko w dark */
      input[type="date"]::-webkit-calendar-picker-indicator,
      input[type="time"]::-webkit-calendar-picker-indicator,
      input[type="datetime-local"]::-webkit-calendar-picker-indicator {
        cursor: pointer;
      }
      html.dark input[type="date"]::-webkit-calendar-picker-indicator,
      html.dark input[type="time"]::-webkit-calendar-picker-indicator,
      html.dark input[type="datetime-local"]::-webkit-calendar-picker-indicator {
        filter: invert(0.7);
      }

      /* Checkbox accent + size */
      input[type="checkbox"] {
        accent-color: #2d4787;
        width: 14px;
        height: 14px;
        cursor: pointer;
      }
      html.dark input[type="checkbox"] {
        accent-color: #f0c040;
      }
    }

    @layer components {
      /* ─── Layout ─── */
      .guma-page {
        @apply mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-8 2xl:px-12;
      }
      .guma-topbar {
        @apply sticky top-0 z-30 border-b backdrop-blur
               border-guma-l-border bg-guma-l-bg/80
               dark:border-white/10 dark:bg-guma-bg/80;
      }
      /* Mobile nav drawer - capped to the visible viewport (dvh follows the
         iOS URL bar) so the list scrolls inside itself instead of pushing the
         page down and hiding its last items below the fold. The px value is
         re-measured in JS on open; this is the pre-JS default. */
      .guma-mobile-menu {
        @apply overflow-y-auto overscroll-contain;
        -webkit-overflow-scrolling: touch;
        max-height: calc(100dvh - 3.5rem);
      }
      .guma-brand {
        @apply inline-flex items-center gap-3 no-underline text-guma-l-text dark:text-guma-text;
      }
      .guma-brand-mark {
        @apply inline-flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-black
               border border-guma-l-gold/40 bg-guma-l-dark text-guma-l-gold shadow-glow-light
               dark:border-guma-gold/40 dark:bg-guma-dark dark:text-guma-gold dark:shadow-glow;
      }
      .guma-chip {
        @apply inline-flex items-center rounded-full border px-3 py-1
               text-[11px] font-semibold uppercase tracking-[0.16em]
               border-guma-l-gold/30 bg-guma-l-dark text-guma-l-gold/90
               dark:border-guma-gold/30 dark:bg-guma-dark dark:text-guma-gold/90;
      }

      /* ─── Panels ─── */
      .guma-panel {
        @apply rounded-2xl border
               border-guma-l-border bg-guma-l-panel shadow-panel-light
               dark:border-guma-border dark:bg-guma-panel dark:shadow-panel;
      }

      /* ─── Upload dropzone ─── */
      .guma-drop {
        @apply flex cursor-pointer flex-col items-center justify-center rounded-xl
               border-2 border-dashed px-4 py-5 text-center text-sm outline-none transition
               border-guma-l-border-2 text-guma-l-muted
               hover:border-guma-l-gold hover:text-guma-l-gold
               focus-visible:border-guma-l-gold focus-visible:text-guma-l-gold
               dark:border-guma-border-2 dark:text-guma-muted
               dark:hover:border-guma-gold dark:hover:text-guma-gold
               dark:focus-visible:border-guma-gold dark:focus-visible:text-guma-gold;
      }
      .guma-drop.is-hot {
        @apply border-guma-l-gold bg-guma-l-panel-2 text-guma-l-gold
               dark:border-guma-gold dark:bg-guma-panel-2 dark:text-guma-gold;
      }
      .guma-drop-hint {
        @apply mt-1 text-[11px] leading-5 text-guma-l-muted/80 dark:text-guma-muted/70;
      }

      /* ─── Themed scrollbar ─── */
      /* Raw hex instead of @apply - Tailwind cannot attach the dark: variant
         to a ::-webkit-scrollbar-* selector. Values mirror the guma-l-border-2
         / guma-l-gold and guma-border-2 / guma-gold tokens. */
      .guma-scroll {
        scrollbar-width: thin;
        scrollbar-color: #bfc9dd transparent;
      }
      .guma-scroll::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }
      .guma-scroll::-webkit-scrollbar-track {
        background: transparent;
      }
      .guma-scroll::-webkit-scrollbar-thumb {
        background-color: #bfc9dd;
        border: 2px solid transparent;
        background-clip: padding-box;
        border-radius: 999px;
        transition: background-color 0.2s ease;
      }
      .guma-scroll::-webkit-scrollbar-thumb:hover {
        background-color: #2d4787;
      }
      .guma-scroll::-webkit-scrollbar-corner {
        background: transparent;
      }

      html.dark .guma-scroll {
        scrollbar-color: #2a2a5a transparent;
      }
      html.dark .guma-scroll::-webkit-scrollbar-thumb {
        background-color: #2a2a5a;
      }
      html.dark .guma-scroll::-webkit-scrollbar-thumb:hover {
        background-color: #f0c040;
      }

      /* ─── Canvas preview ─── */
      /* Scroll box around the canvas. From xl the preview panel is sticky,
         so the box is capped to the viewport and tall documents scroll
         inside it instead of stretching the page. */
      .guma-canvas-wrap {
        @apply flex w-full items-start justify-center overflow-y-auto overflow-x-hidden
               xl:max-h-[calc(100vh_-_21rem)];
      }
      /* Auto width + height keeps the intrinsic aspect ratio and caps the
         canvas at its native pixel size, so the preview never upscales
         into a blurry mess. A flat hairline edge, no drop shadow - every
         generator renders its document the same way.

         The max-h mirrors .guma-canvas-wrap's own cap. Without it the canvas
         was constrained by width only, so a tall document (an officer card
         carrying employment history is 840x1050) scaled to the panel's width
         and then overflowed its height, and the wrap scrolled. Constraining
         both axes makes a replaced element scale down to fit inside both while
         keeping its aspect ratio, which is what fits the card in the panel. */
      .guma-canvas-preview {
        @apply block h-auto w-auto min-w-0 max-w-full border
               border-guma-l-border-2 dark:border-guma-border-2
               xl:max-h-[calc(100vh_-_21rem)];
      }
      /* The card half of the pair above is the wrong trade for a multi-section
         document: fitting a 1:1.6 page into the box height leaves it about 40%
         of the panel's width, and at that size nothing on it can be read. This
         modifier drops the height cap so the page takes the full width it is
         given and scrolls inside .guma-canvas-wrap instead - the reader scrolls
         a legible document rather than squinting at a whole illegible one.
         Width still comes from max-w-full, so the ×2 backing store is never
         upscaled past its native pixels. */
      .guma-canvas-preview-doc {
        @apply xl:max-h-none;
      }
      /* Zoomable preview (js/canvas-zoom.js), switched on from xl. The script
         sets the canvas width, so the shared caps must let go of it, and the
         box scrolls both ways once the sheet outgrows it. The canvas centres
         by auto margins rather than justify-center: a centred overflow would
         push its left edge out of reach of the scrollbar. min-width:0 keeps
         the flex chain from sizing itself to the zoomed sheet. */
      .guma-cz-on {
        @apply justify-start overflow-x-auto;
        min-width: 0;
      }
      .guma-cz-on > canvas {
        @apply mx-auto max-h-none max-w-none flex-none;
      }

      /* ─── Photo cropping on the card canvas ─── */
      /* Positioned box the crop chrome is absolutely placed in. It goes on the
         scroll box rather than on a wrapper around the canvas: a wrapper would
         shrink-wrap to the canvas' full width and leave a height-capped card
         hanging off to one side, and the chrome is anchored to the canvas'
         offset box anyway, so scrolling carries it along. */
      .guma-pc-wrap {
        @apply relative;
      }
      /* Dragging must pan the photo, not scroll the page under the finger.
         Only set while a photo is actually loaded (js/photo-crop.js), so a
         card without one keeps normal touch scrolling over its preview. */
      .guma-pc-on {
        touch-action: none;
      }
      /* Rule-of-thirds grid, shown while the photo is being moved. It sits over
         arbitrary imagery, so it is white with a dark halo in both themes. */
      .guma-pc-guides {
        @apply pointer-events-none absolute;
      }
      .guma-pc-guide {
        position: absolute;
        background: rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
      }
      .guma-pc-guide-v1,
      .guma-pc-guide-v2 {
        top: 0;
        bottom: 0;
        width: 1px;
      }
      .guma-pc-guide-h1,
      .guma-pc-guide-h2 {
        left: 0;
        right: 0;
        height: 1px;
      }
      .guma-pc-guide-v1 {
        left: 33.333%;
      }
      .guma-pc-guide-v2 {
        left: 66.667%;
      }
      .guma-pc-guide-h1 {
        top: 33.333%;
      }
      .guma-pc-guide-h2 {
        top: 66.667%;
      }
      /* Floating tool bar, pinned to the bottom edge of the photo slot. Dark
         glass in both themes for the same reason as the guides. */
      .guma-pc-tools {
        @apply absolute z-10 flex items-center gap-1 rounded-lg px-1.5 py-1;
        transform: translate(-50%, -100%);
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(10, 10, 30, 0.78);
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
        backdrop-filter: blur(3px);
        line-height: 1;
      }
      .guma-pc-btn {
        @apply inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors;
        color: rgba(255, 255, 255, 0.85);
        cursor: pointer;
      }
      .guma-pc-btn:hover {
        background: #f0c040;
        color: #0b0b3a;
      }
      /* Reset is a word, not a glyph: every icon for it is a curved arrow, and
         the button next to it already uses one to mean rotate. */
      .guma-pc-btn-text {
        @apply w-auto px-1.5 text-[11px] font-bold;
      }
      .guma-pc-value {
        @apply select-none px-1 text-[11px] font-bold tabular-nums;
        color: rgba(255, 255, 255, 0.85);
      }
      .guma-pc-sep {
        width: 1px;
        height: 14px;
        background: rgba(255, 255, 255, 0.25);
      }

      /* ─── Section titles (index) ─── */
      .guma-section-title {
        @apply text-center text-2xl font-bold uppercase tracking-[0.18em] md:text-3xl
               text-guma-l-gold dark:text-guma-gold;
      }
      .guma-section-subtitle {
        @apply mt-2 text-center text-sm uppercase tracking-[0.22em]
               text-guma-l-muted dark:text-guma-muted;
      }
      /* Category divider inside a section (e.g. Police / Fire-Medical reports) */
      .guma-subsection-title {
        @apply mb-5 flex items-center gap-4 text-left text-xs font-bold uppercase tracking-[0.22em]
               text-guma-l-muted dark:text-guma-muted
               after:h-px after:flex-1 after:bg-guma-l-border after:content-['']
               dark:after:bg-guma-border;
      }

      /* ─── Index tiles ─── */
      .guma-card {
        @apply relative flex h-full flex-col overflow-hidden rounded-2xl
               border p-6 transition duration-200
               border-guma-l-border bg-guma-l-panel/95 shadow-panel-light
               hover:-translate-y-1 hover:border-guma-l-gold hover:bg-guma-l-panel-2 hover:shadow-glow-light
               dark:border-guma-border dark:bg-guma-panel/95 dark:shadow-panel
               dark:hover:border-guma-gold dark:hover:bg-guma-panel-2 dark:hover:shadow-glow;
      }
      .guma-card-disabled {
        @apply cursor-not-allowed pointer-events-none;
      }
      .guma-badge-wrap {
        @apply mb-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border p-3
               border-guma-l-border bg-guma-l-dark
               dark:border-guma-border dark:bg-guma-dark;
      }
      .guma-badge-wrap img {
        @apply h-full w-full object-contain;
      }
      .guma-card-title {
        @apply text-lg font-bold uppercase tracking-[0.14em] transition
               text-guma-l-text dark:text-guma-text;
      }
      .guma-card-desc {
        @apply mt-3 text-sm leading-6 text-guma-l-muted dark:text-guma-muted;
      }
      /* Tiles without a pill get an invisible one as ::after, so every tile
         keeps one height. Shares the selector list instead of @apply-ing
         guma-status, which would make the rule apply itself. */
      .guma-status,
      .guma-card > div:last-of-type:not(:has(> .guma-status))::after {
        @apply mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1
               text-[11px] font-bold uppercase tracking-[0.18em];
      }
      .guma-card > div:last-of-type:not(:has(> .guma-status))::after {
        @apply invisible;
        content: "\\00a0";
      }
      /* Injected by applyNewFlags() for GUMA_NEW_GENERATORS */
      .guma-status-new {
        @apply border-guma-l-gold bg-guma-l-gold text-white
               dark:border-guma-gold dark:bg-guma-gold dark:text-guma-dark;
      }      .guma-status-soon {
        @apply border-slate-300 bg-slate-100 text-slate-500
               dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300;
      }
      .guma-tile-flag {
        @apply inline-flex items-center gap-1 rounded-full border
               px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em];
      }
      .guma-tile-flag-corner {
        @apply absolute right-3 top-3 z-10;
      }
      /* Nav links: labels never wrap, and the flag icons sit in flow at the
         right edge, so a long label widens the dropdown instead of running
         under the icons. */
      [data-hot-flag="icon"] {
        @apply whitespace-nowrap;
      }
      .guma-nav-flags {
        @apply ml-auto inline-flex shrink-0 items-center gap-1.5 pl-3;
      }
      .guma-tile-flag-icon {
        @apply inline-flex items-center;
      }
      .guma-tile-flag-hot {
        @apply border-orange-500/50 bg-orange-100 text-orange-600
               dark:border-orange-400/50 dark:bg-orange-400/10 dark:text-orange-300;
      }
      .guma-tile-flag-popular {
        @apply border-guma-l-gold/50 bg-guma-l-input text-guma-l-gold
               dark:border-guma-gold/50 dark:bg-guma-gold/10 dark:text-guma-gold;
      }

      /* ─── Latest video widget (index) ─── */
      /* A wide, low tile: thumbnail left, text right from sm up. The hover
         treatment mirrors .guma-card so it reads as part of the same tile
         family, minus the lift - js/tailwind-config.js disables that on the
         index tiles too. */
      /* sm:items-center is load-bearing: the default stretch would hand the
         thumbnail the full row height at a fixed width, overriding its
         aspect-ratio and letting object-cover crop the frame left and right.
         Centred instead, the box keeps a true 16:9 and the whole thumbnail
         stays visible however tall the text column gets. */
      .guma-video-card {
        @apply flex flex-col gap-4 rounded-2xl border p-4 no-underline transition
               border-guma-l-border bg-guma-l-panel/95 shadow-panel-light
               hover:border-guma-l-gold hover:bg-guma-l-panel-2
               dark:border-guma-border dark:bg-guma-panel/95 dark:shadow-panel
               dark:hover:border-guma-gold dark:hover:bg-guma-panel-2
               sm:flex-row sm:items-center sm:gap-5;
      }
      .guma-video-thumb {
        @apply relative w-full shrink-0 overflow-hidden rounded-xl
               bg-guma-l-dark dark:bg-guma-dark sm:w-80;
        aspect-ratio: 16 / 9;
      }
      .guma-video-thumb img {
        @apply h-full w-full object-cover;
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .guma-video-card:hover .guma-video-thumb img {
        transform: scale(1.05);
      }
      /* Gold in both themes: the badge sits on arbitrary video imagery rather
         than on a panel, so the light-theme navy accent has no surface to
         read against. */
      .guma-video-play {
        @apply absolute left-1/2 top-1/2 flex h-14 w-14 items-center justify-center rounded-full;
        transform: translate(-50%, -50%);
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: rgba(10, 10, 30, 0.62);
        color: #fff;
        backdrop-filter: blur(2px);
        transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }
      .guma-video-card:hover .guma-video-play {
        border-color: #f0c040;
        background: #f0c040;
        color: #0b0b3a;
      }
      .guma-video-body {
        @apply flex min-w-0 flex-1 flex-col justify-center gap-2 px-1 pb-1 sm:px-0 sm:pr-2;
      }
      .guma-video-kicker {
        @apply text-[11px] font-bold uppercase tracking-[0.18em]
               text-guma-l-gold dark:text-guma-gold;
      }
      /* Video titles run long and are not written for this box, so they are
         clamped to two lines instead of stretching the tile. */
      .guma-video-title {
        @apply text-base font-bold leading-6 tracking-[0.04em] transition
               text-guma-l-text dark:text-guma-text md:text-lg md:leading-7;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
      }
      .guma-video-card:hover .guma-video-title {
        @apply text-guma-l-gold dark:text-guma-gold;
      }
      .guma-video-meta {
        @apply text-xs text-guma-l-muted dark:text-guma-muted;
      }
      .guma-video-cta {
        @apply mt-1 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1
               text-[11px] font-bold uppercase tracking-[0.16em]
               border-guma-l-gold bg-guma-l-input text-guma-l-gold
               dark:border-guma-gold dark:bg-guma-input dark:text-guma-gold;
      }

      /* ─── Form labels/inputs (card generators) ─── */
      .guma-label {
        @apply mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em]
               text-guma-l-muted dark:text-guma-muted;
      }
      .guma-input {
        @apply w-full rounded-lg border px-3 py-2 text-sm transition
               border-guma-l-border-2 bg-guma-l-input text-guma-l-text placeholder:text-guma-l-muted/60
               focus:border-guma-l-gold focus:ring-1 focus:ring-guma-l-gold/40 focus:outline-none
               dark:border-guma-border-2 dark:bg-guma-input dark:text-white dark:placeholder:text-slate-500
               dark:focus:border-guma-gold dark:focus:ring-guma-gold/40;
      }
      .guma-select {
        @apply guma-input appearance-auto;
      }
      /* Quiet aside inside a label: "(optional)", "(vehicle, CCTV...)". */
      .guma-label-note {
        @apply font-normal normal-case tracking-normal
               text-guma-l-muted/70 dark:text-guma-muted/60;
      }
      /* One-line help under a field. */
      .guma-field-hint {
        @apply mt-1.5 text-[11px] leading-5 text-guma-l-muted/80 dark:text-guma-muted/70;
      }
      /* Small destructive text action under a field ("✕ Remove photo"). */
      .guma-link-remove {
        @apply mt-1.5 text-xs font-semibold transition
               text-red-500 hover:text-red-400
               dark:text-red-400 dark:hover:text-red-300;
      }

      /* ─── Buttons ─── */
      .guma-btn-outline {
        @apply inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition
               border-guma-l-gold bg-guma-l-input text-guma-l-gold hover:bg-guma-l-gold hover:text-white
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guma-l-gold
               dark:border-guma-gold dark:bg-guma-input dark:text-guma-gold dark:hover:bg-guma-gold dark:hover:text-black
               dark:focus-visible:ring-guma-gold;
      }
      .guma-btn-primary {
        @apply inline-flex h-full min-h-[42px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guma-gold;
        background: linear-gradient(135deg, #f0c040, #c8960c);
        display: flex !important;
      }
      .guma-btn-support {
        @apply inline-flex h-full min-h-[42px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white no-underline transition hover:opacity-90;
        background: linear-gradient(135deg, #6cdd5e, #4ab034);
      }
      .guma-btn-back {
        @apply inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition
               border-guma-l-gold/50 bg-guma-l-input text-guma-l-gold hover:border-guma-l-gold hover:bg-guma-l-gold hover:text-white
               dark:border-guma-gold/50 dark:bg-guma-input dark:text-guma-gold dark:hover:border-guma-gold dark:hover:bg-guma-gold dark:hover:text-black;
      }

      /* ─── Form section header ─── */
      .guma-form-section {
        @apply mb-4 border-b pb-2 text-[11px] font-bold uppercase tracking-[0.16em]
               border-guma-l-border text-guma-l-gold
               dark:border-guma-border dark:text-guma-gold;
      }

      /* ─── Faction switcher button ─── */
      .faction-btn {
        @apply flex w-24 cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 py-2.5 text-[11px] font-bold uppercase tracking-wider transition
               border-guma-l-border bg-guma-l-panel text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border dark:bg-guma-panel dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      .faction-btn.active {
        @apply border-guma-l-gold bg-guma-l-panel-2 text-guma-l-gold
               dark:border-guma-gold dark:bg-guma-panel-2 dark:text-guma-gold;
      }

      /* ─── Segmented control (e.g. card layout picker) ─── */
      .guma-seg {
        @apply flex w-full gap-2;
      }
      .guma-seg-btn {
        @apply flex flex-1 cursor-pointer items-center justify-center rounded-xl border-2 px-3 py-2.5
               text-[11px] font-bold uppercase tracking-[0.14em] transition
               border-guma-l-border bg-guma-l-panel text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border dark:bg-guma-panel dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      .guma-seg-btn.active {
        @apply border-guma-l-gold bg-guma-l-panel-2 text-guma-l-gold
               dark:border-guma-gold dark:bg-guma-panel-2 dark:text-guma-gold;
      }

      /* ─── Bodycam overlay: preview stage ─── */
      .guma-bcam-stage {
        @apply relative flex w-full items-center justify-center overflow-hidden rounded-xl border p-3
               border-guma-l-border bg-guma-l-dark
               dark:border-guma-border dark:bg-guma-dark;
        min-height: 280px;
      }
      /* Shrink-wraps the canvas so the selection overlay can be positioned
         straight against the rendered frame. */
      .guma-bcam-frame {
        @apply relative inline-block max-w-full;
        line-height: 0;
      }
      .guma-bcam-canvas {
        @apply block h-auto w-auto max-w-full rounded-md border
               border-guma-l-border-2 dark:border-guma-border-2;
        max-height: calc(100vh - 19rem);
        touch-action: none;
      }
      .guma-bcam-drop {
        @apply pointer-events-none absolute inset-3 flex flex-col items-center justify-center gap-3
               rounded-xl border-2 border-dashed px-6 text-center transition
               border-guma-l-border-2 text-guma-l-muted
               dark:border-guma-border-2 dark:text-guma-muted;
      }
      .guma-bcam-drop.is-hot {
        @apply border-guma-l-gold text-guma-l-gold dark:border-guma-gold dark:text-guma-gold;
      }
      /* Dashed marquee around the picked layer. Dark rings on both sides of
         the gold keep it readable over any screenshot. */
      .guma-bcam-sel {
        @apply pointer-events-none absolute;
        outline: 2px dashed #f0c040;
        outline-offset: 2px;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.45), 0 0 0 6px rgba(0, 0, 0, 0.28);
      }
      /* Resize grip, hung off the bottom-left corner of the selection.
         Drag-only: there is nothing to click, so it is not a button. */
      .guma-bcam-scale {
        @apply pointer-events-auto absolute bottom-0 left-0 flex h-7 w-7 items-center justify-center
               rounded-lg border text-guma-gold transition-colors;
        transform: translate(-50%, 50%);
        border-color: #f0c040;
        background: #0b0b3a;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
        cursor: nesw-resize;
        touch-action: none;
      }
      .guma-bcam-scale:hover {
        background: #f0c040;
        color: #000;
      }
      /* Toggle row: element name on the left, checkbox on the right. */
      .guma-bcam-switch {
        @apply flex cursor-pointer select-none items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition
               text-guma-l-text hover:bg-black/5
               dark:text-guma-text dark:hover:bg-white/5;
      }
      .guma-bcam-slider {
        @apply w-full cursor-pointer accent-guma-gold;
      }

      /* ─── Character description: stage + formatting toolbar ─── */
      .guma-cd-stage {
        @apply relative w-full overflow-hidden rounded-xl border p-3
               border-guma-l-border bg-guma-l-dark
               dark:border-guma-border dark:bg-guma-dark;
      }
      .guma-cd-canvas {
        @apply block h-auto w-full rounded-md border
               border-guma-l-border-2 dark:border-guma-border-2;
      }
      /* pan-y, not none: a horizontal drag turns the mannequin while a
         vertical swipe still scrolls the page, so the full-width canvas is
         not a dead zone on a phone. Only set once the 3D preview is live. */
      .guma-cd-canvas.is-rotatable {
        touch-action: pan-y;
        cursor: grab;
      }
      .guma-cd-canvas.is-rotatable.is-dragging {
        cursor: grabbing;
      }
      /* Background picker: the screenshot itself is the tile, with its name
         burned into the bottom edge so it reads over any frame. */
      .guma-cd-thumb {
        @apply relative block w-full cursor-pointer overflow-hidden rounded-lg border-2 transition
               border-guma-l-border hover:border-guma-l-gold
               dark:border-guma-border dark:hover:border-guma-gold;
        aspect-ratio: 16 / 9;
      }
      .guma-cd-thumb.active {
        @apply border-guma-l-gold dark:border-guma-gold;
      }
      .guma-cd-thumb-img {
        @apply block h-full w-full object-cover;
      }
      .guma-cd-thumb-label {
        @apply pointer-events-none absolute inset-x-0 bottom-0 truncate px-1 py-1
               text-center text-[10px] font-bold uppercase tracking-wider leading-none text-white;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.78));
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
      }
      /* Button in the ~code~ picker: a colour swatch or a text style. Input
         coloured on purpose - it sits inside the form, next to the fields. */
      .guma-fmt-btn {
        @apply inline-flex h-8 min-w-[2rem] cursor-pointer items-center justify-center rounded-md border px-1.5
               text-xs transition
               border-guma-l-border-2 bg-guma-l-input text-guma-l-text
               hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border-2 dark:bg-guma-input dark:text-guma-text
               dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      /* Same button, sized to fill a grid cell: swatch or icon in front of the
         label (~r~, BOLD, LINE...). */
      .guma-fmt-btn.is-wide {
        @apply h-9 w-full justify-start gap-2 px-2.5 font-semibold;
      }
      .guma-fmt-swatch {
        @apply h-3.5 w-3.5 flex-none rounded-full border border-black/30;
      }
      /* Read-only box with the final ~code~ string, wraps like chat input. */
      .guma-cd-output {
        @apply w-full whitespace-pre-wrap break-words rounded-lg border px-3 py-2 font-mono text-xs leading-5
               border-guma-l-border-2 bg-guma-l-dark text-guma-l-text
               dark:border-guma-border-2 dark:bg-guma-dark dark:text-guma-text;
        min-height: 3.25rem;
      }
      .guma-cd-output.is-empty {
        @apply font-sans italic text-guma-l-muted/60 dark:text-guma-muted/50;
      }

      /* ─── Reports: dynamic rows ─── */
      .dynamic-row {
        @apply relative mb-3 rounded-xl border p-4
               border-guma-l-border-2 bg-guma-l-dark
               dark:border-guma-border-2 dark:bg-guma-dark;
      }
      .row-title {
        @apply mb-3 text-[11px] font-bold uppercase tracking-[0.14em]
               text-guma-l-gold dark:text-guma-gold;
      }
      .btn-remove-row {
        @apply absolute right-3 top-3 inline-flex items-center justify-center rounded-md
               bg-guma-danger px-2 py-0.5 text-[11px] font-semibold text-white transition
               hover:bg-guma-danger-h;
      }
      .btn-add {
        @apply inline-flex w-full items-center justify-center rounded-lg border border-dashed px-4 py-2
               text-xs font-semibold uppercase tracking-[0.12em] transition
               border-guma-l-gold bg-guma-l-input text-guma-l-gold hover:bg-guma-l-panel-2
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guma-l-gold
               dark:border-guma-gold dark:bg-guma-input dark:text-guma-gold dark:hover:bg-guma-panel-2
               dark:focus-visible:ring-guma-gold;
      }

      /* ─── Form grid helpers (reports) ─── */
      .form-group {
        @apply mb-3 flex flex-col justify-end;
      }
      .form-group label {
        @apply mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em]
               text-guma-l-muted dark:text-guma-muted;
      }
      .form-group input,
      .form-group select,
      .form-group textarea {
        @apply w-full rounded-lg border px-3 py-2 text-sm transition appearance-auto
               border-guma-l-border-2 bg-guma-l-input text-guma-l-text placeholder:text-guma-l-muted/60
               focus:border-guma-l-gold focus:ring-1 focus:ring-guma-l-gold/40 focus:outline-none
               dark:border-guma-border-2 dark:bg-guma-input dark:text-white dark:placeholder:text-slate-500
               dark:focus:border-guma-gold dark:focus:ring-guma-gold/40;
      }
      .two-col {
        @apply grid grid-cols-2 gap-3;
      }
      .three-col {
        @apply grid grid-cols-3 gap-3;
      }
      .four-col {
        @apply grid grid-cols-4 gap-3;
      }

      /* ─── Checkbox group (firearm) ─── */
      .checkbox-group {
        @apply mb-5 flex flex-col gap-2;
      }
      .checkbox-item {
        @apply flex cursor-pointer items-center gap-2 text-sm select-none
               text-guma-l-text dark:text-guma-text;
      }

      /* ─── Rating scale rows (probationary evaluation) ─── */
      /* One row per rated item: label left, six pill radios right. The radio
         itself is visually hidden but stays focusable, so arrow keys still
         move through a row. */
      .guma-rate-legend {
        @apply mb-3 text-[11px] leading-5 text-guma-l-muted dark:text-guma-muted;
      }
      .guma-rate-legend b {
        @apply ml-1.5 font-bold text-guma-l-gold first:ml-0 dark:text-guma-gold;
      }
      .guma-rate-section {
        @apply mb-1 mt-3 text-[11px] font-bold uppercase tracking-[0.14em]
               text-guma-l-gold dark:text-guma-gold;
      }
      .guma-rate-row {
        @apply flex flex-col gap-1.5 border-b py-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3
               border-guma-l-border/60 dark:border-guma-border/60;
      }
      .guma-rate-label {
        @apply min-w-0 text-[13px] text-guma-l-text dark:text-guma-text;
      }
      .guma-rate-opts {
        @apply flex flex-none gap-1;
      }
      .guma-rate-opt input {
        @apply sr-only;
      }
      .guma-rate-opt span {
        @apply inline-flex h-7 min-w-[2.25rem] cursor-pointer select-none items-center justify-center rounded-md border px-1.5
               text-[11px] font-bold transition
               border-guma-l-border-2 bg-guma-l-input text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border-2 dark:bg-guma-input dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      .guma-rate-opt input:checked + span {
        @apply border-guma-l-gold bg-guma-l-gold text-white
               dark:border-guma-gold dark:bg-guma-gold dark:text-guma-dark;
      }
      .guma-rate-opt input:focus-visible + span {
        @apply ring-2 ring-guma-l-gold/50 dark:ring-guma-gold/50;
      }

      /* ─── Multi-page report: page strip + form tabs (vehicle pursuit) ─── */
      /* The strip sits above the preview, outside the form panel, because the
         form is visually hidden while in-canvas editing is on (xl+) and the
         page set still has to be editable there. A pill is a label around a
         sr-only checkbox: lit = the page is in the document. Pills of pages
         that can be added more than once carry a remove button instead. */
      .guma-pages {
        @apply flex w-full flex-wrap items-center gap-1.5;
      }
      .guma-page-pill {
        @apply inline-flex h-7 cursor-pointer select-none items-center gap-1.5 rounded-md border px-2.5
               text-[11px] font-bold uppercase tracking-[0.1em] transition
               border-guma-l-border-2 bg-guma-l-input text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border-2 dark:bg-guma-input dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      .guma-page-pill input {
        @apply sr-only;
      }
      .guma-page-pill:has(input:checked),
      .guma-page-pill.is-on {
        @apply border-guma-l-gold bg-guma-l-gold/15 text-guma-l-gold
               dark:border-guma-gold dark:bg-guma-gold/15 dark:text-guma-gold;
      }
      .guma-page-pill:has(input:focus-visible) {
        @apply ring-2 ring-guma-l-gold/50 dark:ring-guma-gold/50;
      }
      /* Glyph in front of the name: + for a page left out, a check for one in
         the document, so the state does not rest on colour alone. */
      .guma-page-pill::before {
        content: "+";
        @apply -ml-0.5 text-[12px] leading-none;
      }
      .guma-page-pill:has(input:checked)::before,
      .guma-page-pill.is-on::before {
        content: "\\2713";
      }
      .guma-page-pill-rm {
        @apply -mr-1 inline-flex h-4 w-4 items-center justify-center rounded text-[10px] leading-none transition
               hover:bg-guma-danger hover:text-white;
      }
      /* "+ Add" control. Also used on a <select>, so the native arrow is
         dropped and the text stays centred like the button variant. */
      .guma-page-add {
        @apply inline-flex h-7 cursor-pointer items-center rounded-md border border-dashed px-2.5
               text-[11px] font-bold uppercase tracking-[0.1em] transition appearance-none
               border-guma-l-gold bg-transparent text-guma-l-gold hover:bg-guma-l-panel-2
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guma-l-gold/50
               dark:border-guma-gold dark:text-guma-gold dark:hover:bg-guma-panel-2
               dark:focus-visible:ring-guma-gold/50;
      }
      /* A select is as wide as its longest option (crew names); size it to
         the visible label instead, capped where field-sizing is missing. */
      select.guma-page-add {
        field-sizing: content;
        max-width: 11rem;
      }
      .guma-page-add option {
        @apply bg-guma-l-input text-guma-l-text normal-case tracking-normal font-normal
               dark:bg-guma-input dark:text-guma-text;
      }
      /* Form tabs, one per page. A tab whose page is left out of the document
         stays reachable (page 1 also holds the unit crews), just dimmed. */
      .guma-tabs {
        @apply mb-5 flex flex-wrap gap-1.5 border-b pb-3
               border-guma-l-border dark:border-guma-border;
      }
      .guma-tab {
        @apply inline-flex h-8 cursor-pointer items-center rounded-lg border px-3
               text-[11px] font-bold uppercase tracking-[0.1em] transition
               border-guma-l-border-2 bg-guma-l-input text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border-2 dark:bg-guma-input dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      .guma-tab.is-off {
        @apply opacity-50;
      }
      .guma-tab.active {
        @apply border-guma-l-gold bg-guma-l-gold text-white opacity-100
               dark:border-guma-gold dark:bg-guma-gold dark:text-guma-dark;
      }
      /* Small caption inside a form tab: which canvas page it feeds, notes. */
      .guma-tab-note {
        @apply mb-4 text-[12px] leading-5 text-guma-l-muted dark:text-guma-muted;
      }
      .guma-tab-note button {
        @apply font-semibold underline underline-offset-2 text-guma-l-gold dark:text-guma-gold;
      }
      /* Sub-heading inside a dynamic row (Pursuit Initiation, Tactics ...). */
      .guma-sub-label {
        @apply mb-1.5 mt-2 text-[11px] font-bold uppercase tracking-[0.12em]
               text-guma-l-text dark:text-guma-text;
      }

      /* ─── WYSIWYG canvas editing (report generators) ─── */
      /* The form panel stays in the DOM as the state store; while in-canvas
         editing is active it is visually hidden but focusable. Never
         display:none - a hidden input cannot be focused and native pickers
         refuse to open on it.
         The gate is .guma-ce-on, put on <html> by js/canvas-edit.js once it
         has attached and its media query matches. A bare media query here
         would hide the form even on a page where that script never loaded,
         leaving a dead canvas and no way to enter anything. */
      .guma-ce-on .guma-ce-host {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        margin: -1px !important;
        padding: 0 !important;
        border: 0 !important;
        overflow: hidden !important;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      /* Scroll box override: the shared wrap hides overflow-x, but a zoomed
         document must scroll horizontally on the editing pages.
         min-width:0 is load-bearing - without it the flex chain sizes itself
         to the zoomed canvas, the panel stretches the page instead of
         scrolling, and any fit-to-width measurement reads back the current
         zoom rather than the available width. */
      /* Report pages sit under a shorter page header than the card generators,
         so they can spend less of the viewport on chrome and give the rest to
         the document. One shared reserve cannot serve both: sized for the cards
         it wastes ~40px on every report, sized for the reports the cards hang
         below the fold. This override is the report half of that pair; the card
         half is .guma-canvas-wrap's own max-h. Both are measured so the box
         ends just above the fold - a box that runs past it has to be scrolled
         to, which defeats the point of making it tall. */
      .guma-ce-wrap {
        @apply xl:max-h-[calc(100vh_-_18.5rem)] xl:justify-start xl:overflow-x-auto;
        min-width: 0;
      }
      /* Shrink-wraps the canvas so all edit chrome can be positioned straight
         against the rendered document (same trick as .guma-bcam-frame). The
         hairline border lives here, not on the canvas, so hit-test math never
         has to subtract it. */
      .guma-ce-frame {
        @apply relative mx-auto inline-block max-w-full border
               border-guma-l-border-2 dark:border-guma-border-2;
        line-height: 0;
      }
      .guma-ce-canvas {
        @apply block h-auto w-auto max-w-full;
      }
      @media (min-width: 1280px) {
        .guma-ce-frame {
          max-width: none;
        }
        .guma-ce-canvas {
          max-width: none;
        }
      }
      /* Chrome layers exist only while editing is active (xl+). The document
         itself is white paper in both app themes, so all chrome over it uses
         the navy accent in both - gold has too little contrast on white. */
      .guma-ce-layer {
        display: none;
      }
      .guma-ce-active .guma-ce-layer {
        display: block;
      }
      .guma-ce-svg {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .guma-ce-svg rect {
        fill: none;
        stroke: #2d4787;
        stroke-opacity: 0.45;
        stroke-width: 1;
        stroke-dasharray: 3 2;
      }
      .guma-ce-hover {
        position: absolute;
        pointer-events: none;
        background: rgba(45, 71, 135, 0.08);
        outline: 1px solid rgba(45, 71, 135, 0.55);
      }
      .guma-ce-chips {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .guma-ce-chip {
        position: absolute;
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: 1px solid rgba(45, 71, 135, 0.7);
        border-radius: 4px;
        background: #e8eef9;
        color: #2d4787;
        font-family: "Segoe UI", Arial, sans-serif;
        font-weight: 700;
        line-height: 1;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .guma-ce-chip:hover {
        background: #2d4787;
        color: #fff;
      }
      .guma-ce-chip-add {
        border-style: dashed;
        background: transparent;
      }
      .guma-ce-chip-add:hover {
        border-style: solid;
        background: #2d4787;
        color: #fff;
      }
      /* Pick-one affordance the document already paints itself (party type,
         day of week): an invisible hit target that only tints on hover, so
         the printed checkbox is never drawn twice. */
      .guma-ce-chip-pick {
        border-color: transparent;
        background: transparent;
      }
      .guma-ce-chip-pick:hover {
        border-color: rgba(45, 71, 135, 0.7);
        background: rgba(45, 71, 135, 0.14);
      }

      /* ─── Body diagram (js/body-diagram.js) ─── */
      /* Form panel widget: the figure is document content, so it sits on
         white paper with the navy accent in both app themes. */
      .guma-bd-widget {
        @apply mb-1 overflow-hidden rounded-xl border bg-white
               border-guma-l-border-2 dark:border-guma-border-2;
      }
      .guma-bd-widget canvas {
        @apply block h-auto w-full;
        touch-action: none;
      }
      /* Five tools have to fit a phone-width panel. */
      .guma-bd-seg {
        @apply flex-wrap;
      }
      .guma-bd-seg .guma-seg-btn {
        @apply min-w-[3.25rem] px-2 py-2 tracking-[0.08em];
      }
      /* Floating tool column over the document canvas (xl+, in-canvas
         editing). DOM chrome, so it never lands in an export. */
      .guma-bd-float {
        position: absolute;
        z-index: 5;
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding: 3px;
        border: 1px solid rgba(45, 71, 135, 0.45);
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.94);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
        line-height: 1;
      }
      .guma-bd-float[hidden] {
        display: none;
      }
      .guma-bd-tool {
        min-width: 34px;
        padding: 4px 5px;
        border: 1px solid rgba(45, 71, 135, 0.45);
        border-radius: 4px;
        background: #fff;
        color: #2d4787;
        font-family: "Segoe UI", Arial, sans-serif;
        font-size: 10px;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .guma-bd-tool:hover {
        background: #e8eef9;
      }
      .guma-bd-tool.active {
        background: #2d4787;
        color: #fff;
      }
      .guma-bd-tool-clear {
        margin-top: 3px;
        border-color: rgba(220, 38, 38, 0.5);
        color: #b91c1c;
      }
      .guma-bd-tool-clear:hover {
        background: #b91c1c;
        color: #fff;
      }
      /* The single floating editor, mounted inside the frame. */
      .guma-ce-editor {
        position: absolute;
        z-index: 10;
        box-sizing: border-box;
        padding: 0 2px;
        border: 1px solid #2d4787;
        border-radius: 2px;
        background: #fff;
        color: #000;
        font-family: Arial, sans-serif;
        /* Explicit, because .guma-ce-frame zeroes line-height to shrink-wrap
           the canvas. WebKit lays out the segments of a date/time input along
           that line box, so inheriting 0 clips the digits to slivers. */
        line-height: normal;
        outline: none;
        box-shadow: 0 0 0 2px rgba(45, 71, 135, 0.25), 0 4px 14px rgba(0, 0, 0, 0.25);
      }
      /* Multiline variant: a textarea over a document's narrative box. It
         keeps the box the cell registered - no resize handle, wrapped text. */
      .guma-ce-editor-multi {
        resize: none;
        overflow: auto;
        padding: 2px 3px;
        line-height: 1.3;
        white-space: pre-wrap;
      }
      /* The editor always sits on white paper, whichever app theme is active,
         so the global dark-mode invert would wash its picker icon out. */
      html.dark .guma-ce-editor::-webkit-calendar-picker-indicator {
        filter: none;
      }
      /* Date editor: a text field in the document's own mm/dd/yyyy format
         (a native date input would render in the browser's locale instead),
         plus a button that opens the real calendar on demand. */
      .guma-ce-editor-date {
        display: flex;
        align-items: stretch;
        padding: 0;
      }
      .guma-ce-date-text {
        flex: 1 1 auto;
        min-width: 0;
        box-sizing: border-box;
        padding: 0 2px;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: inherit;
        line-height: normal;
        outline: none;
      }
      /* Rendered, so showPicker() has something to anchor the popup to, but
         invisible and never focusable or clickable. */
      .guma-ce-date-native {
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 1px;
        padding: 0;
        border: 0;
        opacity: 0;
        pointer-events: none;
      }
      .guma-ce-date-pick {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        padding: 0;
        border: 0;
        border-left: 1px solid rgba(45, 71, 135, 0.35);
        background: transparent;
        color: #2d4787;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .guma-ce-date-pick:hover {
        background: rgba(45, 71, 135, 0.14);
      }
      /* Toolbar above the canvas: zoom seg (injected) + one-time hint.
         Centred rather than pushed to the edges - the seg is the only control
         here most of the time, and left-aligned it read as page furniture
         rather than as something to use. Kept to a SINGLE ROW: stacking the
         hint under the seg cost 22px of document height on every first visit,
         which is the opposite of what this panel needs. */
      /* Relative so the hint can be pulled out of the flow: with the hint in
         flow the whole group centres, which pushes the zoom buttons visibly
         left of the document they sit above. */
      .guma-ce-toolbar {
        @apply relative items-center justify-center gap-3;
      }
      /* Not guma-ce-*: the same control serves the WYSIWYG toolbar and the
         export preview modal, and a class named after one of them would have
         to be duplicated for the other. */
      .guma-zoom {
        @apply flex items-center gap-1.5;
      }
      /* Full-strength text, not muted: these were hard to read against the
         panel, which is the whole reason the control went unnoticed. */
      .guma-zoom-btn {
        @apply inline-flex h-9 min-w-[2.75rem] cursor-pointer items-center justify-center
               rounded-lg border-2 px-3 text-[13px] font-bold uppercase tracking-wider transition
               border-guma-l-border bg-guma-l-panel text-guma-l-text
               hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border dark:bg-guma-panel dark:text-guma-text
               dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      /* The percentage is a readout as much as a button, so it is the widest
         and carries the accent colour. */
      .guma-zoom-btn.guma-zoom-value {
        @apply min-w-[4rem] text-guma-l-gold dark:text-guma-gold;
      }
      /* Modal header variant: the control shares a row with the dialog title,
         so it steps down to the size of the chrome around it. */
      .guma-zoom-sm .guma-zoom-btn {
        @apply h-8 min-w-[2.25rem] px-2 text-[12px];
      }
      .guma-zoom-sm .guma-zoom-btn.guma-zoom-value {
        @apply min-w-[3.5rem];
      }
      /* Parked on the right edge instead of sitting in the flow, so it stops
         off-centring the zoom buttons. The toolbar only renders from xl up,
         where it is never narrower than ~1150px, so the hint cannot reach the
         buttons. */
      .guma-ce-hint {
        @apply absolute right-0 top-1/2 -translate-y-1/2 text-[12px]
               text-guma-l-muted dark:text-guma-muted;
      }

      /* ─── Easter egg: burnout ─── */
      /* The trigger is a word inside a heading, so it must stay inline-block
         for the poke animation's transform to apply at all. */
      .guma-egg-trigger {
        @apply inline-block cursor-pointer select-none;
      }
      .guma-egg-trigger.is-poked {
        @apply animate-guma-egg-poke;
      }
      .guma-egg-overlay {
        @apply fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden;
        transition: opacity 0.4s ease;
      }
      .guma-egg-overlay.is-leaving {
        opacity: 0;
      }
      /* Greys out and blurs whatever is behind it - the page is meant to read
         as "paused" for the few seconds the egg runs. Kept dark in BOTH themes:
         the tire art and the gold caption are lit for a dark stage. */
      .guma-egg-backdrop {
        @apply absolute inset-0 animate-guma-fade-in;
        background: rgba(20, 20, 40, 0.62);
        backdrop-filter: grayscale(1) blur(3px) brightness(0.6);
        -webkit-backdrop-filter: grayscale(1) blur(3px) brightness(0.6);
      }
      html.dark .guma-egg-backdrop {
        background: rgba(2, 3, 40, 0.74);
        backdrop-filter: grayscale(1) blur(3px) brightness(0.45);
        -webkit-backdrop-filter: grayscale(1) blur(3px) brightness(0.45);
      }
      /* Fixed-height arena; the tire sits at its centre. Ground, rubber mark,
         heat and smoke hang off the contact patch line - centre + the tire
         radius (96px, 144px from md) - and js/easter-egg.js moves them along x. */
      .guma-egg-arena {
        @apply pointer-events-none relative flex h-[220px] w-full items-center justify-center md:h-[300px];
      }
      .guma-egg-track {
        @apply relative;
        transform-origin: 50% 100%;
        will-change: transform;
      }
      .guma-egg-tire {
        @apply block h-48 w-48 md:h-72 md:w-72;
        filter: drop-shadow(0 18px 16px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 22px rgba(240, 192, 64, 0.16));
      }
      /* A strip of lit asphalt so the tire has something to stand on; fades
         out at both ends instead of stopping at the viewport edge. */
      .guma-egg-ground {
        @apply absolute inset-x-0 top-1/2 mt-[96px] h-16 md:mt-[144px] md:h-20 animate-guma-fade-in;
        border-top: 1px solid rgba(255, 255, 255, 0.16);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0) 85%);
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent);
        mask-image: linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent);
      }
      /* Rubber laid down on the asphalt: left edge and width set per frame. */
      .guma-egg-skid {
        @apply absolute left-1/2 top-1/2 mt-[91px] h-[10px] md:mt-[137px] md:h-[14px];
        width: 0;
        opacity: 0;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(6, 6, 10, 0.15), rgba(6, 6, 10, 0.95) 22%, rgba(6, 6, 10, 0.95));
        box-shadow: 0 0 12px rgba(255, 120, 40, 0.22);
        filter: blur(1px);
      }
      /* Friction heat under the spinning tire. */
      .guma-egg-heat {
        @apply absolute left-1/2 top-1/2 -ml-[130px] mt-[66px] h-[60px] w-[260px]
               md:-ml-[190px] md:mt-[104px] md:h-[80px] md:w-[380px];
        opacity: 0;
        background: radial-gradient(ellipse at 50% 50%, rgba(255, 160, 70, 0.8), rgba(240, 100, 30, 0.3) 42%, transparent 70%);
        mix-blend-mode: screen;
        filter: blur(4px);
      }
      /* Zero-sized anchor on the contact patch; puffs are spawned into it by
         JS and animated with the Web Animations API. */
      .guma-egg-smoke-wrap {
        @apply absolute left-1/2 top-1/2 mt-[96px] h-0 w-0 md:mt-[144px];
      }
      /* Burnout smoke is a pale, dense grey - lighter than soot, heavier than
         steam. */
      .guma-egg-smoke {
        @apply absolute rounded-full;
        opacity: 0;
        will-change: transform, opacity;
        background: radial-gradient(circle at 50% 50%, rgba(206, 206, 216, 0.72), rgba(160, 160, 174, 0.3) 52%, transparent 70%);
      }
      .guma-egg-caption {
        @apply relative mt-10 flex flex-col items-center gap-2 px-6 text-center animate-guma-egg-pop;
        animation-delay: 0.95s;
      }
      .guma-egg-title {
        @apply text-4xl font-black uppercase tracking-[0.16em] md:text-6xl;
        color: #f0c040;
        text-shadow:
          0 0 18px rgba(240, 192, 64, 0.55),
          0 8px 22px rgba(0, 0, 0, 0.6);
      }
      .guma-egg-sub {
        @apply text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70 md:text-sm;
      }
      /* Reduced motion: js/easter-egg.js poses the tire still at the centre
         and spawns no smoke; only the CSS entrances are left to stop here. */
      @media (prefers-reduced-motion: reduce) {
        .guma-egg-ground,
        .guma-egg-caption,
        .guma-egg-trigger.is-poked {
          animation: none !important;
        }
      }

      /* ─── Easter egg: lightbar ─── */
      /* A click-through layer over the viewport (js/lightbar-egg.js). Each
         side edge holds three lamps - blue on top, red in the middle, white
         at the bottom. A lamp is a full-screen layer painting one soft
         ellipse anchored on its edge; the ellipses overlap, so lamps lit
         together melt into one gradient. JS switches each lamp's opacity
         (the flash patterns); .is-on fades the whole stage in. Nothing
         reaches the top or bottom edge away from the sides. */
      .guma-lightbar {
        @apply pointer-events-none fixed inset-0 z-[90] opacity-0;
        transition: opacity 0.4s ease;
      }
      .guma-lightbar.is-on {
        @apply opacity-100;
      }
      /* --lamp: colour as "r, g, b"; --x / --y: ellipse centre. */
      .guma-lightbar-lamp {
        @apply absolute inset-0 opacity-0;
        will-change: opacity;
        background: radial-gradient(
          20vmin 34vh at var(--x) var(--y),
          rgba(var(--lamp), 0.95),
          rgba(var(--lamp), 0.55) 30%,
          rgba(var(--lamp), 0.18) 62%,
          transparent
        );
      }
      /* Additive on the dark page, so overlapping lamps brighten like light. */
      html.dark .guma-lightbar-lamp {
        mix-blend-mode: screen;
      }
      .guma-lightbar-lamp.is-left {
        --x: 0%;
      }
      .guma-lightbar-lamp.is-right {
        --x: 100%;
      }
      .guma-lightbar-blue {
        --y: 14%;
        --lamp: 40, 95, 255;
      }
      .guma-lightbar-red {
        --y: 50%;
        --lamp: 255, 30, 45;
      }
      /* Plain white vanishes on the light theme's pale page, so there the
         white lamp is a cold sky-blue glow around a white core. */
      .guma-lightbar-white {
        --y: 86%;
        --lamp: 150, 200, 255;
        background: radial-gradient(
          20vmin 34vh at var(--x) var(--y),
          #fff,
          rgba(var(--lamp), 0.9) 12%,
          rgba(var(--lamp), 0.45) 35%,
          rgba(var(--lamp), 0.12) 62%,
          transparent
        );
      }
      /* The dark theme's navy page swallows a deep blue - go lighter. */
      html.dark .guma-lightbar-blue {
        --lamp: 90, 150, 255;
      }
      html.dark .guma-lightbar-white {
        --lamp: 255, 255, 255;
      }

      /* ─── Easter egg: donut rain ─── */
      /* A click-through layer over the viewport (js/donut-egg.js), above the
         command palette so the shower shows while it is open. Every donut is
         a clone of a hidden template img; JS sizes it and moves it with the
         Web Animations API, then removes it once it has fallen out. */
      .guma-donut-rain {
        @apply pointer-events-none fixed inset-0 z-[90] overflow-hidden;
      }
      .guma-donut {
        @apply absolute left-0 top-0 select-none drop-shadow-lg;
        will-change: transform, opacity;
      }

      /* ─── Season: Christmas ─── */
      /* js/season-christmas.js, only while the season is on. The snow is a
         canvas behind the header bar (-z-10 inside the sticky header's
         stacking context: over its background, under the nav); JS sets its
         height to the bar's and picks the flake colour per theme. The
         present is a button laid over the bar; JS moves it with transforms.
         Its lid and box share their unwrap animation with the locker
         exhibit (data-fx="unwrap"). */
      .guma-snow {
        @apply pointer-events-none absolute left-0 top-0 -z-10 w-full;
      }
      .guma-gift {
        @apply absolute left-0 top-0 z-10 h-[26px] w-[26px] cursor-pointer rounded-md border-0 bg-transparent p-0
               text-guma-l-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guma-l-gold
               dark:text-guma-text dark:focus-visible:ring-guma-gold;
        will-change: transform, opacity;
      }
      .guma-gift > svg {
        @apply block h-full w-full drop-shadow-md;
      }
      .guma-gift-lid,
      .guma-gift-box {
        transform-box: fill-box;
        transform-origin: 50% 100%;
      }
      .guma-gift.is-opened .guma-gift-lid,
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="unwrap"] .guma-gift-lid {
        @apply animate-guma-gift-lid;
      }
      .guma-gift.is-opened .guma-gift-box,
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="unwrap"] .guma-gift-box {
        @apply animate-guma-gift-box;
      }
      @media (prefers-reduced-motion: reduce) {
        .guma-gift-lid,
        .guma-gift-box {
          animation: none !important;
        }
      }

      /* ─── Stamp press ─── */
      /* A click-through layer over the viewport (js/stamp-press.js): a hand
         reaches in and slams a rubber stamp onto the document preview. Under
         the sticky header (z-30) and every dialog, so the arm passes behind
         them. Each rig is laid out around the imprint centre (its 0,0); JS
         sizes and places the parts inline and poses them every frame. The
         stamp and the hand are objects over the paper, so their colours are
         the same in both themes. */
      .guma-press-stage {
        @apply pointer-events-none fixed inset-0 z-20 overflow-hidden;
      }
      .guma-press-rig {
        @apply absolute left-0 top-0;
        will-change: transform;
      }
      .guma-press-tool {
        @apply absolute left-0 top-0;
        transform-origin: 0 0;
        will-change: transform;
      }
      .guma-press-art,
      .guma-press-burst {
        @apply absolute block overflow-visible;
      }
      .guma-press-burst {
        @apply opacity-0;
        transform-origin: center;
      }
      .guma-press-burst-line {
        fill: none;
        stroke: #475569;
        stroke-linecap: round;
      }
      .guma-press-shadow {
        @apply absolute bg-slate-950;
        transform-origin: center;
        will-change: transform, opacity;
      }
      .guma-press-line {
        stroke: #2b1a12;
        stroke-linejoin: round;
      }
      .guma-press-wood {
        fill: #c98d55;
      }
      .guma-press-wood-side {
        fill: #95602f;
      }
      .guma-press-wood-hi {
        fill: #efc795;
      }
      .guma-press-ink {
        fill: #c8102e;
      }
      .guma-press-label {
        fill: #f4ecd8;
      }
      .guma-press-label-rule {
        fill: none;
        stroke: #c8102e;
      }
      .guma-press-skin {
        fill: #e3aa83;
      }
      .guma-press-sleeve {
        fill: #1f355d;
      }
      .guma-press-sleeve-hi {
        fill: none;
        stroke: #36578f;
        stroke-linecap: round;
      }
      .guma-press-cuff {
        fill: #152647;
      }
      .guma-press-button {
        fill: #d8b65f;
      }

      /* ─── Evidence Locker (about.html) + evidence toast ─── */
      /* Trigger: the bare cabinet next to the disclaimer, a touch faded
         until it is hovered. */
      .guma-locker-trigger {
        @apply inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg p-1 opacity-80 transition
               hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2
               focus-visible:ring-guma-l-gold dark:focus-visible:ring-guma-gold;
      }
      .guma-locker-cabinet {
        @apply block h-11 w-11 overflow-visible;
      }
      /* Painted steel, two shades per theme. The compartments stay dark in
         both themes, so the white shield behind the door reads either way. */
      .guma-locker-body {
        fill: #8592ab;
      }
      .guma-locker-plinth {
        fill: #66728c;
      }
      .guma-locker-inside {
        fill: #1b2238;
      }
      .guma-locker-door-face {
        fill: #bac5d7;
      }
      .guma-locker-door-edge {
        fill: #a2aec4;
      }
      .guma-locker-vent {
        stroke: #66728c;
      }
      .guma-locker-handle {
        fill: #f4f7fc;
      }
      html.dark .guma-locker-body {
        fill: #34456d;
      }
      html.dark .guma-locker-plinth {
        fill: #25335a;
      }
      html.dark .guma-locker-inside {
        fill: #060a1c;
      }
      html.dark .guma-locker-door-face {
        fill: #4c5f8d;
      }
      html.dark .guma-locker-door-edge {
        fill: #405281;
      }
      html.dark .guma-locker-vent {
        stroke: #27355d;
      }
      html.dark .guma-locker-handle {
        fill: #cfd8ea;
      }
      /* The right door is hinged on its right edge and swings outward: a
         negative scaleX folds it past the hinge, out beside the cabinet,
         the 2D look of a door opened past 90deg (SVG parts get no 3D
         perspective). */
      .guma-locker-door {
        transform-box: fill-box;
        transform-origin: right center;
        transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .guma-locker-trigger:hover .guma-locker-door,
      .guma-locker-trigger:focus-visible .guma-locker-door,
      .guma-locker-cabinet.is-open .guma-locker-door {
        transform: scaleX(-0.4);
      }
      /* Vents and handle sit on the outer face only, so they drop out the
         moment the door turns edge-on (0.09s into the swing, 0.03s on the
         way back) and the bare inner face shows. */
      .guma-locker-door .guma-locker-door-outer {
        transition: opacity 0s 0.03s;
      }
      .guma-locker-trigger:hover .guma-locker-door .guma-locker-door-outer,
      .guma-locker-trigger:focus-visible .guma-locker-door .guma-locker-door-outer,
      .guma-locker-cabinet.is-open .guma-locker-door .guma-locker-door-outer {
        opacity: 0;
        transition-delay: 0.09s;
      }
      /* Swung out, the door turns away from the light - a darker inner face
         also sets it apart from the cabinet body it overlaps. The fill
         steps at the same edge-on moment as the outer face; the closed
         door has no fill transition at all, so on a theme switch it
         recolours in the same frame as the left door and the body. */
      .guma-locker-trigger:hover .guma-locker-door .guma-locker-door-face,
      .guma-locker-trigger:focus-visible .guma-locker-door .guma-locker-door-face,
      .guma-locker-cabinet.is-open .guma-locker-door .guma-locker-door-face {
        fill: #6e7a94;
        transition: fill 0s 0.09s;
      }
      html.dark .guma-locker-trigger:hover .guma-locker-door .guma-locker-door-face,
      html.dark .guma-locker-trigger:focus-visible .guma-locker-door .guma-locker-door-face,
      html.dark .guma-locker-cabinet.is-open .guma-locker-door .guma-locker-door-face {
        fill: #26355d;
      }

      /* Dialog: display comes from the hidden/flex pair toggled in JS, like
         the command palette. Above the palette, below the burnout stage.
         Wide on purpose - the shelf has room for the eggs still to come. */
      .guma-locker-root {
        @apply fixed inset-0 z-[85] items-center justify-center p-3 sm:p-5;
      }
      .guma-locker-overlay {
        @apply absolute inset-0 bg-black/60 animate-guma-fade-in;
      }
      .guma-locker-panel {
        @apply relative flex max-h-[94vh] w-full max-w-6xl flex-col gap-4 overflow-y-auto overflow-x-hidden rounded-2xl border p-5 sm:p-7
               animate-guma-fade-up
               border-guma-l-border bg-guma-l-panel shadow-panel-light
               dark:border-guma-border dark:bg-guma-panel dark:shadow-panel;
      }
      /* Wraps on phones, where the CASE CLOSED stamp drops to its own line. */
      .guma-locker-head {
        @apply flex flex-wrap items-center gap-x-4 gap-y-3;
      }
      .guma-locker-head-icon {
        @apply shrink-0;
      }
      .guma-locker-head-icon .guma-locker-cabinet {
        @apply h-12 w-12 sm:h-16 sm:w-16;
      }
      .guma-locker-head-text {
        @apply min-w-0 flex-1;
      }
      .guma-locker-kicker {
        @apply text-[10px] font-bold uppercase tracking-[0.14em] text-guma-l-muted dark:text-guma-muted sm:text-[11px] sm:tracking-[0.18em];
      }
      .guma-locker-title {
        @apply text-lg font-black uppercase tracking-[0.1em] text-guma-l-text dark:text-guma-text sm:text-2xl sm:tracking-[0.14em];
      }
      .guma-locker-close,
      .guma-locker-page-btn {
        @apply inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition
               border-guma-l-border text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      .guma-locker-summary {
        @apply flex flex-col gap-2;
      }
      .guma-locker-summary-row {
        @apply flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1;
      }
      .guma-locker-count {
        @apply text-xs font-bold uppercase tracking-[0.16em] text-guma-l-gold dark:text-guma-gold sm:text-sm;
      }
      .guma-locker-page-label {
        @apply whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-guma-l-muted dark:text-guma-muted;
      }
      /* Pager: arrows either side of "Page 1 / 2". Hidden while everything
         fits one page. */
      .guma-locker-pager {
        @apply flex items-center gap-2;
      }
      .guma-locker-page-btn {
        @apply h-7 w-7 disabled:cursor-default disabled:opacity-35
               disabled:hover:border-guma-l-border disabled:hover:text-guma-l-muted
               dark:disabled:hover:border-guma-border dark:disabled:hover:text-guma-muted;
      }
      .guma-locker-page-label {
        @apply min-w-[5.5rem] text-center tabular-nums;
      }
      .guma-locker-progress {
        @apply h-2 w-full overflow-hidden rounded-full bg-guma-l-panel-2 dark:bg-guma-panel-2;
      }
      .guma-locker-progress-bar {
        @apply block h-full rounded-full bg-guma-l-gold dark:bg-guma-gold;
        transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1);
      }
      /* content-start: a short last page keeps a full page's height
         (js/evidence-locker.js), without stretching its row to fill it. */
      .guma-locker-grid {
        @apply grid content-start grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4;
      }
      /* A turned page slides in from the side it came from. */
      .guma-locker-grid.is-from-right {
        @apply animate-guma-slide-in-right;
        animation-duration: 0.35s;
      }
      .guma-locker-grid.is-from-left {
        @apply animate-guma-slide-in-left;
        animation-duration: 0.35s;
      }
      /* Each exhibit is an evidence tag: a punched hole at the top, the
         exhibit letter, the item and the date it was logged. */
      .guma-locker-slot {
        @apply relative flex flex-col items-center gap-1 rounded-xl border px-3 pb-4 pt-6 text-center sm:px-4
               border-guma-l-gold/30 bg-guma-l-panel-2 dark:border-guma-gold/30 dark:bg-guma-panel-2;
      }
      .guma-locker-slot::before {
        content: "";
        @apply absolute left-1/2 top-2.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border
               border-guma-l-border-2 bg-guma-l-panel dark:border-guma-border-2 dark:bg-guma-panel;
      }
      .guma-locker-slot.is-classified {
        @apply border-dashed border-guma-l-border-2 dark:border-guma-muted/30;
      }
      .guma-locker-exhibit {
        @apply text-[10px] font-bold uppercase tracking-[0.22em] text-guma-l-muted dark:text-guma-muted;
      }
      .guma-locker-art {
        @apply relative flex h-20 w-20 items-center justify-center lg:h-24 lg:w-24;
      }
      /* Short phones, where one row of full-size cards does not fit
         (js/evidence-locker.js sets is-compact). */
      .guma-locker-panel.is-compact .guma-locker-art {
        @apply h-14 w-14;
      }
      .guma-locker-icon {
        @apply h-full w-full;
      }
      .guma-locker-icon > svg,
      .guma-locker-icon > img {
        @apply block h-full w-full object-contain;
      }
      /* Outline of the KOD 3 lightbar (also in the toast). */
      .guma-kod3-icon,
      .guma-ia-icon,
      .guma-reward-icon,
      .guma-bcam-egg-icon,
      .guma-gift-icon {
        @apply text-guma-l-text dark:text-guma-text;
      }
      /* The stamp across the wanted poster icon, tilted like the hand's
         block that presses it on hover (the hover only re-inks it). */
      .guma-reward-stamp {
        transform: rotate(-6deg);
        transform-box: fill-box;
        transform-origin: center;
      }
      .guma-locker-slot.is-classified .guma-locker-icon {
        filter: blur(6px) grayscale(1);
        opacity: 0.5;
      }
      /* Hovering a collected exhibit replays a pocket version of its egg. */
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="band"] {
        @apply animate-guma-logo-band;
      }
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="spin"] {
        @apply animate-spin;
        animation-duration: 0.6s;
      }
      /* Donut: eaten from the right while hovered, and left bitten until
         the pointer leaves. The mask is the whole icon minus four bites
         (--guma-bite: a round bite with tooth marks on its rim); each bite
         layer starts at size 0 and animate-guma-donut-bite
         (js/tailwind-config.js) flips it on. Bites 1-3 overlap along the
         right rim (0, -28 and 26 degrees), bite 4 goes deeper, so the cut
         stays one curve with no loose crumbs. Bite size: 42%. */
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="bite"] {
        --guma-bite: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='44'/%3E%3Ccircle cx='93.0' cy='50.0' r='7'/%3E%3Ccircle cx='87.2' cy='71.5' r='7'/%3E%3Ccircle cx='71.5' cy='87.2' r='7'/%3E%3Ccircle cx='50.0' cy='93.0' r='7'/%3E%3Ccircle cx='28.5' cy='87.2' r='7'/%3E%3Ccircle cx='12.8' cy='71.5' r='7'/%3E%3Ccircle cx='7.0' cy='50.0' r='7'/%3E%3Ccircle cx='12.8' cy='28.5' r='7'/%3E%3Ccircle cx='28.5' cy='12.8' r='7'/%3E%3Ccircle cx='50.0' cy='7.0' r='7'/%3E%3Ccircle cx='71.5' cy='12.8' r='7'/%3E%3Ccircle cx='87.2' cy='28.5' r='7'/%3E%3C/svg%3E");
        @apply animate-guma-donut-bite;
        mask-image: linear-gradient(#000, #000), var(--guma-bite), var(--guma-bite), var(--guma-bite), var(--guma-bite);
        mask-position: 0 0, 136.2% 50%, 123.1% 11.1%, 122.8% 85.5%, 108.6% 50%;
        mask-size: 100% 100%, 0 0, 0 0, 0 0, 0 0;
        mask-repeat: no-repeat;
        mask-composite: subtract, add, add, add, add;
      }
      /* KOD 3: the two lenses pulse out of step. */
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="flash"] :is(.guma-kod3-blue, .guma-kod3-red) {
        @apply animate-pulse;
        animation-duration: 0.6s;
      }
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="flash"] .guma-kod3-red {
        animation-delay: 0.3s;
      }
      /* Internal Affairs: the rubber stamp presses a fresh imprint. */
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="stamp"] .guma-ia-tool {
        @apply animate-guma-ia-press;
      }
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="stamp"] .guma-ia-ink {
        @apply animate-guma-ia-ink;
      }
      /* Public Enemy / Nobody: a hand slides in from the side and presses
         the stamp onto the poster again, inking the imprint on contact. The
         arm comes in from the card's edge: the icon may draw past its box
         and the card clips it. The hand rests at opacity 0 (an attribute,
         so it never flashes in before these rules compile). */
      .guma-locker-slot:has(.guma-reward-icon) {
        @apply overflow-hidden;
      }
      .guma-locker-slot .guma-reward-icon {
        @apply overflow-visible;
      }
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="press"] .guma-reward-hand {
        @apply animate-guma-reward-hand;
      }
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="press"] .guma-reward-stamp {
        @apply animate-guma-reward-ink;
      }
      /* Bodycam outage: the camera flickers, goes dark, then comes back. */
      .guma-locker-slot:not(.is-classified):hover .guma-locker-icon[data-fx="outage"] .guma-bcam-egg-live {
        @apply animate-guma-bcam-egg-dark;
      }
      .guma-locker-name {
        @apply text-sm font-black uppercase tracking-[0.12em] text-guma-l-text dark:text-guma-text sm:text-base;
      }
      .guma-locker-slot.is-classified .guma-locker-name {
        @apply text-guma-l-muted dark:text-guma-muted;
      }
      .guma-locker-note {
        @apply text-xs leading-5 text-guma-l-muted dark:text-guma-muted;
      }
      .guma-locker-date {
        @apply mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-guma-l-gold dark:text-guma-gold;
      }
      .guma-locker-foot {
        @apply text-center text-xs leading-5 text-guma-l-muted dark:text-guma-muted;
      }
      /* Rubber stamps: CLASSIFIED over a blurred exhibit, CASE CLOSED on the
         case file header once every exhibit is in (over the grid it hid the
         titles; under it, it fell below the fold). */
      .guma-locker-stamp {
        @apply pointer-events-none select-none whitespace-nowrap rounded-md font-black uppercase;
      }
      .guma-locker-stamp-classified {
        @apply absolute left-1/2 top-1/2 border-2 px-2 py-0.5 text-[11px] tracking-[0.2em]
               border-guma-danger-h text-guma-danger-h;
        transform: translate(-50%, -50%) rotate(-12deg);
        background: rgba(204, 0, 0, 0.06);
      }
      html.dark .guma-locker-stamp-classified {
        border-color: #ff6b6b;
        color: #ff6b6b;
        background: rgba(255, 107, 107, 0.08);
      }
      .guma-locker-stamp-closed {
        @apply order-last mx-auto border-4 px-4 py-1 text-lg tracking-[0.22em] animate-guma-stamp-slam
               sm:order-none sm:mx-0 sm:mr-3 sm:px-5 sm:py-1.5 sm:text-2xl
               border-guma-l-gold text-guma-l-gold dark:border-guma-gold dark:text-guma-gold;
        transform: rotate(-6deg);
        outline: 2px solid currentColor;
        outline-offset: 3px;
        animation-delay: 0.25s;
      }

      /* Evidence toast (js/guma-locker.js), on any page. Mounted once and
         kept in the DOM as the live region; "hidden" means faded out and
         click-through. Sits above the burnout stage and the dialog. */
      .guma-toast {
        @apply pointer-events-none fixed inset-x-4 bottom-4 z-[95] flex justify-center opacity-0
               sm:inset-x-auto sm:bottom-6 sm:right-6;
        transform: translateY(16px);
        transition:
          opacity 0.3s ease,
          transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .guma-toast.is-visible {
        @apply pointer-events-auto opacity-100;
        transform: translateY(0);
      }
      .guma-toast-link {
        @apply flex w-full max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 no-underline sm:w-auto
               border-guma-l-gold/40 bg-guma-l-panel text-guma-l-text shadow-panel-light
               dark:border-guma-gold/40 dark:bg-guma-panel dark:text-guma-text dark:shadow-panel;
      }
      .guma-toast.is-closed .guma-toast-link {
        @apply border-guma-l-gold dark:border-guma-gold;
      }
      .guma-toast-icon {
        @apply h-10 w-10 shrink-0;
      }
      .guma-toast-icon > svg,
      .guma-toast-icon > img {
        @apply block h-full w-full object-contain;
      }
      .guma-toast-body {
        @apply flex min-w-0 flex-1 flex-col;
      }
      .guma-toast-kicker {
        @apply text-[10px] font-bold uppercase tracking-[0.18em] text-guma-l-gold dark:text-guma-gold;
      }
      .guma-toast-title {
        @apply truncate text-sm font-bold;
      }
      .guma-toast-count {
        @apply shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-black tracking-wider
               border-guma-l-gold/40 text-guma-l-gold dark:border-guma-gold/40 dark:text-guma-gold;
      }
      /* Reduced motion: the door snaps open instead of swinging, nothing
         slides or slams; plain state changes remain. */
      @media (prefers-reduced-motion: reduce) {
        .guma-locker-door,
        .guma-locker-door .guma-locker-door-face,
        .guma-locker-door .guma-locker-door-outer,
        .guma-locker-progress-bar,
        .guma-toast {
          transition: none !important;
        }
        .guma-toast {
          transform: none !important;
        }
        .guma-locker-overlay,
        .guma-locker-panel,
        .guma-locker-grid,
        .guma-locker-icon,
        .guma-locker-icon :is(.guma-kod3-blue, .guma-kod3-red, .guma-ia-tool, .guma-ia-ink, .guma-reward-stamp, .guma-reward-hand, .guma-bcam-egg-live),
        .guma-locker-stamp-closed {
          animation: none !important;
        }
      }

      /* ─── Command palette (Ctrl+K search) ─── */
      /* Header trigger. Icon-only until 2xl, where the label and the shortcut
         hint fit without crowding the nav. */
      .guma-search-trigger {
        @apply inline-flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-2 text-sm transition cursor-pointer
               border-guma-l-border text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
               dark:border-guma-border dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold;
      }
      .guma-search-kbd {
        @apply rounded-md border px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider
               border-guma-l-border-2 bg-guma-l-panel-2 text-guma-l-muted
               dark:border-guma-border-2 dark:bg-guma-panel-2 dark:text-guma-muted;
      }

      /* The dialog opens high on the screen rather than centred: the results
         list grows downwards, so a centred box would jump on every keystroke. */
      /* display comes from the hidden/flex pair toggled in JS, like the other
         dialogs in js/components.js. */
      .guma-search-root {
        @apply fixed inset-0 z-[80] items-start justify-center px-4 pt-[14vh] sm:pt-[18vh];
      }
      .guma-search-overlay {
        @apply absolute inset-0 bg-black/50;
      }
      .guma-search-panel {
        @apply relative flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border
               border-guma-l-border bg-guma-l-panel shadow-panel-light
               dark:border-guma-border dark:bg-guma-panel dark:shadow-panel;
      }
      .guma-search-head {
        @apply flex items-center gap-3 border-b px-4 py-3
               border-guma-l-border dark:border-guma-border;
      }
      .guma-search-field {
        @apply w-full flex-1 border-0 bg-transparent p-0 text-base outline-none
               text-guma-l-text placeholder:text-guma-l-muted/70
               dark:text-guma-text dark:placeholder:text-guma-muted/60;
      }
      /* relative so a row's offsetTop is measured against the list itself -
         that is what the keyboard scrolling in _reveal() counts on. */
      .guma-search-list {
        @apply relative min-h-0 flex-1 overflow-y-auto py-2;
      }
      /* Rows are keyboard-driven, so the active state is set by JS instead of
         :hover - the pointer must not fight the arrow keys for the highlight. */
      .guma-search-item {
        @apply flex w-full items-center gap-3 px-4 py-2.5 text-left no-underline transition
               text-guma-l-text dark:text-guma-text;
      }
      .guma-search-item.is-active {
        @apply bg-guma-l-panel-2 dark:bg-guma-panel-2;
      }
      .guma-search-item-egg {
        @apply cursor-pointer;
      }
      .guma-search-item-soon {
        @apply cursor-not-allowed select-none text-guma-l-muted/60 dark:text-guma-muted/50;
      }
      .guma-search-icon {
        @apply flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border p-1.5
               border-guma-l-border bg-guma-l-panel-2 text-guma-l-muted
               dark:border-guma-border dark:bg-guma-panel-2 dark:text-guma-muted;
      }
      .guma-search-icon img {
        @apply h-full w-full object-contain;
      }
      .guma-search-title {
        @apply truncate text-sm font-bold;
      }
      .guma-search-item.is-active .guma-search-title {
        @apply text-guma-l-gold dark:text-guma-gold;
      }
      .guma-search-desc {
        @apply truncate text-xs text-guma-l-muted dark:text-guma-muted;
      }
      .guma-search-cat {
        @apply shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]
               border-guma-l-border-2 text-guma-l-muted/80
               dark:border-guma-border-2 dark:text-guma-muted/70;
      }
      /* Matched fragment inside a result title. */
      .guma-search-mark {
        @apply rounded bg-transparent px-0 font-black text-guma-l-gold dark:text-guma-gold;
      }
      .guma-search-empty {
        @apply px-4 py-8 text-center text-sm text-guma-l-muted dark:text-guma-muted;
      }
      .guma-search-foot {
        @apply hidden items-center gap-4 border-t px-4 py-2 text-[11px]
               border-guma-l-border text-guma-l-muted/80
               dark:border-guma-border dark:text-guma-muted/70 sm:flex;
      }

      /* ─── Field glossary hint (js/guma-glossary.js) ─── */
      /* One line under the field being filled in. Placed by JS (fixed
         left/top), above the WYSIWYG editor, below every modal (z-60+).
         Never takes the pointer, so it cannot block a click on the row
         beneath it. */
      .guma-term-hint {
        @apply pointer-events-none invisible fixed z-[55] max-w-[20rem] rounded-lg border px-2.5 py-1.5
               text-xs leading-5 opacity-0 shadow-panel-light transition-opacity duration-150
               border-guma-l-gold/60 bg-guma-l-panel text-guma-l-text
               dark:border-guma-gold/50 dark:bg-guma-panel dark:text-guma-text dark:shadow-panel;
      }
      .guma-term-hint.is-open {
        @apply visible opacity-100;
      }

      /* ─── About this tool ("?" hint, <guma-about>) ─── */
      /* The "?" trigger. Muted until hovered, so seventeen of them on the
         index do not compete with the tile titles. */
      .guma-about-btn {
        @apply inline-flex shrink-0 items-center justify-center rounded-full border font-sans font-black
               leading-none tracking-normal transition cursor-help
               border-guma-l-border-2 bg-guma-l-panel text-guma-l-muted
               hover:border-guma-l-gold hover:text-guma-l-gold
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guma-l-gold
               dark:border-guma-border-2 dark:bg-guma-panel dark:text-guma-muted
               dark:hover:border-guma-gold dark:hover:text-guma-gold dark:focus-visible:ring-guma-gold;
      }
      /* Bottom-right of the tile: the top-right corner belongs to the
         Hot / Popular pill, and the bottom row is kept free for the status
         pill on the left (see .guma-card > div::after). */
      .guma-about-btn-tile {
        @apply absolute bottom-5 right-5 z-10 h-7 w-7 text-sm;
      }
      /* ─── Favorite star (index tiles, js/guma-favorites.js) ─── */
      /* Same chip as the "?", just left of it. Gold and filled once the
         tool is starred. */
      .guma-fav-btn {
        @apply absolute bottom-5 right-14 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border
               transition cursor-pointer
               border-guma-l-border-2 bg-guma-l-panel text-guma-l-muted
               hover:border-guma-l-gold hover:text-guma-l-gold
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guma-l-gold
               dark:border-guma-border-2 dark:bg-guma-panel dark:text-guma-muted
               dark:hover:border-guma-gold dark:hover:text-guma-gold dark:focus-visible:ring-guma-gold;
      }
      .guma-fav-btn svg {
        @apply h-3.5 w-3.5 fill-none transition;
      }
      .guma-fav-btn[aria-pressed="true"] {
        @apply border-guma-l-gold text-guma-l-gold dark:border-guma-gold dark:text-guma-gold;
      }
      .guma-fav-btn[aria-pressed="true"] svg {
        @apply fill-current;
      }
      .guma-about-btn-title {
        @apply relative -top-0.5 ml-3 h-7 w-7 align-middle text-sm md:h-8 md:w-8 md:text-base;
      }

      /* Placed by JS (fixed left/top next to the "?"). Above the export
         preview (z-60), below the search palette (z-80). */
      .guma-about-hint {
        @apply invisible fixed z-[70] w-[24rem] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border p-4
               text-left normal-case tracking-normal opacity-0 transition-opacity duration-150
               border-guma-l-border bg-guma-l-panel text-guma-l-text shadow-panel-light
               dark:border-guma-border dark:bg-guma-panel dark:text-guma-text dark:shadow-panel;
      }
      .guma-about-hint.is-open {
        @apply visible opacity-100;
      }
      .guma-about-title {
        @apply mb-3 border-b pb-2 text-xs font-black uppercase tracking-[0.14em]
               border-guma-l-border text-guma-l-gold
               dark:border-guma-border dark:text-guma-gold;
      }
      .guma-about-row {
        @apply flex gap-2.5;
      }
      .guma-about-row + .guma-about-row {
        @apply mt-2.5;
      }
      .guma-about-row-icon {
        @apply mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border
               border-guma-l-border bg-guma-l-panel-2 text-guma-l-gold
               dark:border-guma-border dark:bg-guma-panel-2 dark:text-guma-gold;
      }
      .guma-about-label {
        @apply text-[10px] font-bold uppercase tracking-[0.16em] text-guma-l-gold dark:text-guma-gold;
      }
      .guma-about-text {
        @apply text-xs leading-5 text-guma-l-text dark:text-guma-text;
      }
      .guma-about-list {
        @apply mt-1 list-disc space-y-0.5 pl-4 text-xs leading-5
               text-guma-l-text marker:text-guma-l-gold
               dark:text-guma-text dark:marker:text-guma-gold;
      }
    }

    @layer utilities {
      .border-guma-border-2 {
        border-color: #2a2a5a;
      }
      .border-guma-l-border-2 {
        border-color: #bfc9dd;
      }
    }
  `;
  document.head.appendChild(style);
})();
