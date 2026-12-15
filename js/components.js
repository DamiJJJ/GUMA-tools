const GUMA_VERSION = "2.1";

// Generator keys (data-generator-key) released in the current GUMA_VERSION.
// Their index tiles get a "New" pill and their nav links a star, and both
// move to the front of their group - refresh this list with every release.
const GUMA_NEW_GENERATORS = [];

// ── Brand logo ────────────────────────────────────────────────────
// The horizontal lockup (assets/brand/svg/guma-horizontal.svg) inlined, so one
// copy serves both themes and its parts can animate. The star hole in the G
// is drawn as a shield-coloured star instead, so it can turn together with the
// gold star. SVG children transform around their user-space origin, so each
// animated part sits in a group pre-translated to its pivot: shield centre
// (128,129), star centre (158.2,147.1), left edge of the wordmark (264,129).
function gumaLogoSvg(svgClass) {
  return `
  <svg viewBox="32 12 507 234" width="507" height="234" class="${svgClass}" role="img" aria-label="GUMA Tools">
    <g transform="translate(128 129)"><g class="guma-logo-symbol"><g transform="translate(-128 -129)">
      ${gumaLogoSymbolPaths()}
    </g></g></g>
    <g transform="translate(264 129)"><g class="guma-logo-word"><g transform="translate(-264 -129)">
    <g transform="translate(264 26.4) scale(0.37143)">
      <g class="fill-guma-bg dark:fill-white">
        <path d="M 22 0 L 128 0 L 150 22 L 150 96 L 92 96 L 92 52 L 58 52 L 58 258 L 92 258 L 92 184 L 72 184 L 72 134 L 150 134 L 150 288 L 128 310 L 22 310 L 0 288 L 0 22 Z"/>
        <path d="M 172 0 L 229 0 L 229 258 L 261 258 L 261 0 L 318 0 L 318 288 L 296 310 L 194 310 L 172 288 Z"/>
        <path d="M 340 0 L 422 0 L 446 172 L 470 0 L 552 0 L 552 310 L 497 310 L 497 140 L 472 310 L 420 310 L 395 140 L 395 310 L 340 310 Z"/>
        <path fill-rule="evenodd" d="M 574 310 L 612 0 L 702 0 L 740 310 L 678 310 L 673 250 L 641 250 L 636 310 Z M 652 78 L 662 78 L 669 200 L 645 200 Z"/>
      </g>
      <rect class="guma-logo-rule fill-guma-gold" x="0" y="340" width="740" height="18" rx="9"/>
      <path class="fill-guma-l-gold dark:fill-guma-gold" fill-rule="evenodd" transform="translate(0 392)" d="M0 0 L62 0 L62 22 L42 22 L42 112 L20 112 L20 22 L0 22 Z M179.5 0 L221.5 0 L231.5 10 L231.5 102 L221.5 112 L179.5 112 L169.5 102 L169.5 10 Z M191.5 22 L209.5 22 L209.5 90 L191.5 90 Z M349 0 L391 0 L401 10 L401 102 L391 112 L349 112 L339 102 L339 10 Z M361 22 L379 22 L379 90 L361 90 Z M508.5 0 L530.5 0 L530.5 90 L570.5 90 L570.5 112 L518.5 112 L508.5 102 Z M688 0 L730 0 L740 10 L740 40 L718 40 L718 22 L700 22 L700 45 L730 45 L740 55 L740 102 L730 112 L688 112 L678 102 L678 72 L700 72 L700 90 L718 90 L718 67 L688 67 L678 57 L678 10 Z"/>
    </g>
    </g></g></g>
  </svg>`;
}

// The shield symbol on its own, in the lockup's user space (x 32-224,
// y 12-246, centre 128,129). Shared by gumaLogoSvg() and the Evidence Locker
// (js/guma-locker.js, js/evidence-locker.js). The star groups carry the hover
// / stamp hooks; outside a .guma-logo they stay inert.
// onDark: always the white-shield variant, for art on a dark ground in both
// themes (the inside of the locker cabinet).
function gumaLogoSymbolPaths(onDark) {
  const shield = onDark ? "fill-white" : "fill-guma-bg dark:fill-white";
  const cutout = onDark ? "fill-guma-bg" : "fill-white dark:fill-guma-bg";
  return `
      <path class="${shield}" d="M 128 12 L 176 25 L 224 96 L 224 140 Q 224 204 128 246 Q 32 204 32 140 L 32 38 Z"/>
      <path class="fill-guma-gold" d="M178.7 36.2 L213.4 87.4 L174.5 71.8 Z"/>
      <path class="${cutout}" d="M90.9 63.7 L167.4 63.7 L188.3 84.6 L188.3 91.5 L104.8 91.5 L95.5 100.8 L95.5 147.2 L104.8 156.5 L128 156.5 L128 114.7 L188.3 114.7 L188.3 161.1 L165.1 184.3 L90.9 184.3 L67.7 161.1 L67.7 86.9 Z"/>
      <g transform="translate(158.2 147.1)"><g class="guma-logo-star"><g class="guma-logo-star-spin"><g transform="translate(-158.2 -147.1)">
        <path class="${shield}" d="M158.2 127.5 L162.6 141.1 L176.9 141.1 L165.3 149.5 L169.8 163.2 L158.2 154.7 L146.6 163.2 L151 149.5 L139.4 141.1 L153.7 141.1 Z"/>
        <path class="fill-guma-gold" d="M158.2 132.6 L161.4 142.7 L172 142.7 L163.5 148.9 L166.7 159 L158.2 152.8 L149.6 159 L152.9 148.9 L144.3 142.7 L154.9 142.7 Z"/>
      </g></g></g></g>`;
}

/**
 * Hover: the star turns one point (72deg = same shape) with a springy
 * overshoot. Driven from JS through the SVG transform attribute rather than
 * a CSS transition: Chrome moves CSS-transformed SVG parts onto a GPU layer,
 * which blurs a small logo that sits on a fractional pixel position.
 * @param {HTMLElement} el element carrying the .guma-logo class
 */
function gumaWireLogoHover(el) {
  const star = el.querySelector(".guma-logo-star");
  if (!star) return;
  const DURATION = 450;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // easeOutBack - same feel as cubic-bezier(0.34, 1.56, 0.64, 1).
  const ease = (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);
  let angle = 0;
  let raf = 0;

  const turnTo = (target) => {
    cancelAnimationFrame(raf);
    if (reduced) {
      angle = target;
      star.setAttribute("transform", `rotate(${angle})`);
      return;
    }
    const from = angle;
    let start = 0;
    const step = (now) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / DURATION);
      angle = from + (target - from) * ease(t);
      star.setAttribute("transform", `rotate(${angle.toFixed(2)})`);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  el.addEventListener("pointerenter", () => turnTo(72));
  el.addEventListener("pointerleave", () => turnTo(0));
  el.addEventListener("focus", () => turnTo(72));
  el.addEventListener("blur", () => turnTo(0));
}

/**
 * Click easter egg on a logo: replays the CSS animation set keyed by
 * `state` (a class on the logo) on every click, restarting it mid-flight,
 * and its sound with it (js/logo-sound.js).
 * @param {HTMLElement} el element carrying the .guma-logo class
 * @param {string} state class that starts the animation, e.g. "is-stamping"
 * @param {string} lastAnimation keyframes name that finishes last
 * @param {string} [evidenceId] Evidence Locker id this egg collects
 * @param {() => ({stop: Function} | null)} [sound] plays the egg's sound
 */
function gumaWireLogoEgg(el, state, lastAnimation, evidenceId, sound) {
  let playing = null;
  el.addEventListener("click", (e) => {
    e.preventDefault(); // the header logo is a link - don't navigate
    el.classList.remove(state);
    void el.offsetWidth; // force a reflow so the animation restarts
    el.classList.add(state);
    playing?.stop();
    playing = sound ? sound() : null;
    if (evidenceId) window.GumaLocker?.collect(evidenceId);
  });
  el.addEventListener("animationend", (e) => {
    if (e.animationName === lastAnimation) el.classList.remove(state);
  });
}

// HEADER
class GumaHeader extends HTMLElement {
  connectedCallback() {
    const current = window.location.pathname.split("/").pop() || "index.html";

    const isCard = ["officer_generator.html", "firefighter_generator.html", "business_card_generator.html", "personnel_file_generator.html"].includes(current);
    const isReport = [
      "firearm_discharge.html",
      "traffic_collision_report.html",
      "arrest_report.html",
      "prehospital_care_report.html",
      "fire_code_inspection_report.html",
      "investigative_report.html",
      "probationary_evaluation.html",
      "vehicle_pursuit_report.html",
      "use_of_force_report.html",
    ].includes(current);
    const isImage = ["bodycam_overlay.html"].includes(current);
    const isIngame = ["character_description.html", "wanted_poster.html", "bolo_status_board.html"].includes(current);
    const isHome = current === "index.html" || current === "";
    const isAbout = current === "about.html";

    // Tighter padding / tracking between lg and xl so the full bar fits a 1024px tablet
    const navLinkBase = "px-2 xl:px-3 py-2 rounded-lg text-sm font-semibold uppercase tracking-[0.06em] xl:tracking-[0.12em] whitespace-nowrap transition";
    const navActive = "text-guma-l-gold bg-guma-l-gold/10 dark:text-guma-gold dark:bg-guma-gold/10";
    const navInactive = "text-guma-l-muted hover:text-guma-l-text hover:bg-black/5 dark:text-guma-muted dark:hover:text-guma-text dark:hover:bg-white/5";

    const dropLinkBase =
      "flex items-center gap-2 px-4 py-3 text-sm transition hover:bg-guma-l-panel-2 hover:text-guma-l-gold dark:hover:bg-guma-panel-2 dark:hover:text-guma-gold";
    const dropActive = "text-guma-l-gold bg-guma-l-panel-2 dark:text-guma-gold dark:bg-guma-panel-2";
    const dropInactive = "text-guma-l-text dark:text-guma-text";
    // Category label inside a dropdown menu / mobile nav group
    const dropGroupLabel = "px-4 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-guma-l-muted/60 dark:text-guma-muted/50";
    const mobGroupLabel = "px-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-guma-l-muted/60 dark:text-guma-muted/50";

    const mobActive = "text-guma-l-gold bg-guma-l-gold/10 dark:text-guma-gold dark:bg-guma-gold/10";
    const mobInactive = "text-guma-l-muted hover:text-guma-l-text hover:bg-black/5 dark:text-guma-muted dark:hover:text-guma-text dark:hover:bg-white/5";

    this.innerHTML = `
      <header class="sticky top-0 z-30 border-b border-guma-l-border bg-guma-l-bg/85 backdrop-blur-md
                     dark:border-white/10 dark:bg-[#04045e]/85 guma-anim-header-drop">

        <!-- ── Main bar ── -->
        <div id="gumaHeaderBar"
             class="mx-auto flex w-full max-w-8xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8 2xl:px-12">

          <!-- Logo. The side wrappers are flex-1 so the nav sits in the true
               centre of the bar no matter how wide the right-hand controls get. -->
          <div class="flex flex-1 items-center">
            <a href="index.html" id="gumaLogo"
               class="guma-logo flex-shrink-0 flex items-center rounded-xl px-3 py-1.5 cursor-pointer select-none">
              ${gumaLogoSvg("h-8 w-auto block overflow-visible")}
            </a>
          </div>

          <!-- Desktop nav -->
          <nav class="hidden lg:flex items-center gap-0.5">

            <a href="index.html"
               class="${navLinkBase} ${isHome ? navActive : navInactive}">
              Home
            </a>

            <!-- Card Generators dropdown -->
            <div class="relative" id="gumaCardsDropdown">
              <button id="gumaCardsBtn"
                class="flex items-center gap-1.5 ${navLinkBase} ${isCard ? navActive : navInactive}"
                aria-haspopup="true" aria-expanded="false">
                <!-- Short label between lg and xl so the bar fits a 1024px tablet -->
                <span class="xl:hidden">Cards</span><span class="hidden xl:inline">Card Generators</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5"
                     stroke-linecap="round" stroke-linejoin="round"
                     class="transition-transform duration-200" id="gumaCardsChevron">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <div id="gumaCardsMenu"
                   class="hidden absolute top-full left-0 mt-2 w-max min-w-[230px] rounded-xl overflow-hidden z-50
                          border border-guma-l-border bg-guma-l-panel shadow-panel-light
                          dark:border-guma-border dark:bg-guma-panel dark:shadow-panel">
                <a href="officer_generator.html" data-generator-key="officer" data-hot-flag="icon"
                   class="${dropLinkBase} ${current === "officer_generator.html" ? dropActive : dropInactive}">
                  <img src="assets/policeman.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Officer Card Generator
                </a>
                <a href="firefighter_generator.html" data-generator-key="firefighter" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "firefighter_generator.html" ? dropActive : dropInactive}">
                  <img src="assets/firefighter.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Firefighter Card Generator
                </a>
                <a href="business_card_generator.html" data-generator-key="business_card" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "business_card_generator.html" ? dropActive : dropInactive}">
                  <img src="assets/business_card.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Business Card Generator
                </a>
                <a href="personnel_file_generator.html" data-generator-key="personnel" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "personnel_file_generator.html" ? dropActive : dropInactive}">
                  <img src="assets/file.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Personnel File Generator
                </a>
              </div>
            </div>

            <!-- Report Generators dropdown -->
            <div class="relative" id="gumaReportsDropdown">
              <button id="gumaReportsBtn"
                class="flex items-center gap-1.5 ${navLinkBase} ${isReport ? navActive : navInactive}"
                aria-haspopup="true" aria-expanded="false">
                <span class="xl:hidden">Reports</span><span class="hidden xl:inline">Report Generators</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5"
                     stroke-linecap="round" stroke-linejoin="round"
                     class="transition-transform duration-200" id="gumaReportsChevron">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <!-- 280px: "Fire Code Inspection Report" plus two flag icons (Hot + New);
                   links don't wrap, so a longer label still widens the menu. -->
              <div id="gumaReportsMenu"
                   class="hidden absolute top-full left-0 mt-2 w-max min-w-[280px] rounded-xl overflow-hidden z-50
                          border border-guma-l-border bg-guma-l-panel shadow-panel-light
                          dark:border-guma-border dark:bg-guma-panel dark:shadow-panel">
                <p class="${dropGroupLabel}">Police</p>
                <a href="firearm_discharge.html" data-generator-key="firearm" data-hot-flag="icon"
                   class="${dropLinkBase} ${current === "firearm_discharge.html" ? dropActive : dropInactive}">
                  <img src="assets/shooting.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Firearm Discharge Report
                </a>
                <a href="traffic_collision_report.html" data-generator-key="traffic" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "traffic_collision_report.html" ? dropActive : dropInactive}">
                  <img src="assets/collision.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Traffic Collision Report
                </a>
                <a href="arrest_report.html" data-generator-key="arrest" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "arrest_report.html" ? dropActive : dropInactive}">
                  <img src="assets/arrest.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Arrest Report
                </a>
                <a href="investigative_report.html" data-generator-key="investigative" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "investigative_report.html" ? dropActive : dropInactive}">
                  <img src="assets/investigation.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Investigative Report
                </a>
                <a href="probationary_evaluation.html" data-generator-key="evaluation" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "probationary_evaluation.html" ? dropActive : dropInactive}">
                  <img src="assets/evaluation.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Probationary Evaluation
                </a>
                <a href="vehicle_pursuit_report.html" data-generator-key="pursuit" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "vehicle_pursuit_report.html" ? dropActive : dropInactive}">
                  <img src="assets/pursuit.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Vehicle Pursuit Report
                </a>
                <a href="use_of_force_report.html" data-generator-key="uof" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "use_of_force_report.html" ? dropActive : dropInactive}">
                  <img src="assets/use_of_force.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Use of Force Report
                </a>

                <p class="${dropGroupLabel} border-t border-guma-l-border dark:border-guma-border">Fire / Medical</p>
                <a href="prehospital_care_report.html" data-generator-key="pcr" data-hot-flag="icon"
                   class="${dropLinkBase} ${current === "prehospital_care_report.html" ? dropActive : dropInactive}">
                  <img src="assets/hospital.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Pre-Hospital Care Report
                </a>
                <a href="fire_code_inspection_report.html" data-generator-key="fire_inspection" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "fire_code_inspection_report.html" ? dropActive : dropInactive}">
                  <img src="assets/extinguisher.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Fire Code Inspection Report
                </a>
              </div>
            </div>

            <!-- In-Game Generators dropdown -->
            <div class="relative" id="gumaIngameDropdown">
              <button id="gumaIngameBtn"
                class="flex items-center gap-1.5 ${navLinkBase} ${isIngame ? navActive : navInactive}"
                aria-haspopup="true" aria-expanded="false">
                In-Game
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5"
                     stroke-linecap="round" stroke-linejoin="round"
                     class="transition-transform duration-200" id="gumaIngameChevron">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <div id="gumaIngameMenu"
                   class="hidden absolute top-full left-0 mt-2 w-max min-w-[230px] rounded-xl overflow-hidden z-50
                          border border-guma-l-border bg-guma-l-panel shadow-panel-light
                          dark:border-guma-border dark:bg-guma-panel dark:shadow-panel">
                <a href="wanted_poster.html" data-generator-key="wanted" data-hot-flag="icon"
                   class="${dropLinkBase} ${current === "wanted_poster.html" ? dropActive : dropInactive}">
                  <img src="assets/wanted.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Wanted Poster
                </a>
                <a href="bolo_status_board.html" data-generator-key="bolo" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "bolo_status_board.html" ? dropActive : dropInactive}">
                  <img src="assets/bolo.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  BOLO Status Board
                </a>
                <a href="character_description.html" data-generator-key="chardesc" data-hot-flag="icon"
                   class="${dropLinkBase} border-t border-guma-l-border dark:border-guma-border ${current === "character_description.html" ? dropActive : dropInactive}">
                  <img src="assets/character.svg" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Character Description
                </a>
              </div>
            </div>

            <!-- Image Tools dropdown -->
            <div class="relative" id="gumaImageDropdown">
              <button id="gumaImageBtn"
                class="flex items-center gap-1.5 ${navLinkBase} ${isImage ? navActive : navInactive}"
                aria-haspopup="true" aria-expanded="false">
                Image Tools
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5"
                     stroke-linecap="round" stroke-linejoin="round"
                     class="transition-transform duration-200" id="gumaImageChevron">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <div id="gumaImageMenu"
                   class="hidden absolute top-full left-0 mt-2 w-max min-w-[230px] rounded-xl overflow-hidden z-50
                          border border-guma-l-border bg-guma-l-panel shadow-panel-light
                          dark:border-guma-border dark:bg-guma-panel dark:shadow-panel">
                <a href="bodycam_overlay.html" data-generator-key="bodycam" data-hot-flag="icon"
                   class="${dropLinkBase} ${current === "bodycam_overlay.html" ? dropActive : dropInactive}">
                  <img src="assets/bodycam.png" class="h-5 w-5 object-contain opacity-80" alt="" />
                  Bodycam Overlay
                </a>
              </div>
            </div>

            <!-- About -->
            <a href="about.html"
               class="${navLinkBase} ${isAbout ? navActive : navInactive}">
              About
            </a>

          </nav>

          <!-- Right side -->
          <div class="flex flex-1 items-center justify-end gap-3">

            <!-- Live badge (Kick) -->
            <a id="gumaLiveBadge"
               href="https://kick.com/damulec" target="_blank" rel="noopener noreferrer"
               aria-label="Live on Kick"
               class="hidden items-center gap-2 flex-shrink-0 rounded-xl px-3 py-2 text-sm font-bold tracking-wide no-underline transition-all duration-200 hover:-translate-y-px"
               style="background: rgba(220,38,38,0.12); border: 1px solid rgba(220,38,38,0.45); color: #b91c1c;">
              <span class="relative flex h-2.5 w-2.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <span class="lg:hidden 2xl:inline">LIVE ON</span>
            </a>

            <!-- Search (command palette) -->
            <button id="gumaSearchBtn" type="button" class="guma-search-trigger"
                    aria-label="Search generators and reports">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2.2"
                   stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>

            <!-- Support button -->
            <a href="https://tipply.pl/@dami" target="_blank" rel="noopener noreferrer"
               aria-label="Support project"
               class="hidden sm:inline-flex items-center gap-2 flex-shrink-0 rounded-xl px-4 py-2 text-sm font-black tracking-wide no-underline transition-all duration-200 hover:-translate-y-px hover:brightness-110"
               style="background: linear-gradient(135deg, #ffe066 0%, #f0c040 50%, #c8960c 100%); color: #1a1000; box-shadow: 0 0 18px rgba(240,192,64,0.35), 0 2px 8px rgba(0,0,0,0.3);">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                   fill="currentColor" stroke="none">
                <path d="M12 21.593c-.525-.47-10.58-9.06-10.58-13.777 0-3.624 2.955-6.566 6.58-6.566 1.73 0 3.39.676 4.62 1.899L12 3.093l-.62.056C12.621 1.897 14.276 1.25 16 1.25c3.625 0 6.58 2.942 6.58 6.566 0 4.717-10.055 13.307-10.58 13.777z"/>
              </svg>
              <!-- Icon-only between lg and 2xl, where the desktop nav takes the room
                   (same for the LIVE badge label above) -->
              <span class="lg:hidden 2xl:inline">Support project</span>
            </a>

            <!-- Theme toggle -->
            <button id="gumaThemeToggle"
              aria-label="Toggle theme"
              class="relative inline-flex items-center h-8 w-14 rounded-full border transition-colors duration-300 cursor-pointer shrink-0
                     border-guma-l-border bg-guma-l-panel-2
                     dark:border-guma-border dark:bg-guma-panel-2">
              <!-- Knob -->
              <span class="absolute left-1 flex items-center justify-center w-6 h-6 rounded-full shadow-sm transition-transform duration-300
                           bg-white
                           dark:translate-x-6 dark:bg-guma-gold">
                <!-- Sun (light mode) -->
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5"
                     stroke-linecap="round" stroke-linejoin="round"
                     class="block dark:hidden text-guma-l-gold">
                  <circle cx="12" cy="12" r="4"/>
                  <line x1="12" y1="2" x2="12" y2="4"/>
                  <line x1="12" y1="20" x2="12" y2="22"/>
                  <line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/>
                  <line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/>
                  <line x1="2" y1="12" x2="4" y2="12"/>
                  <line x1="20" y1="12" x2="22" y2="12"/>
                  <line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/>
                  <line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>
                </svg>
                <!-- Moon (dark mode) -->
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5"
                     stroke-linecap="round" stroke-linejoin="round"
                     class="hidden dark:block text-guma-bg">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              </span>
            </button>

            <!-- Hamburger (mobile only) -->
            <button id="gumaHamburger"
              class="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border transition
                     border-guma-l-border text-guma-l-muted hover:border-guma-l-gold hover:text-guma-l-gold
                     dark:border-guma-border dark:text-guma-muted dark:hover:border-guma-gold dark:hover:text-guma-gold"
              aria-label="Toggle menu" aria-expanded="false">
              <svg id="gumaHamburgerIcon" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                   viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="3" y1="6"  x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
              <svg id="gumaCloseIcon" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                   viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                   class="hidden">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

          </div>
        </div>

        <!-- ── Mobile menu ── -->
        <div id="gumaMobileMenu" class="hidden lg:hidden border-t guma-mobile-menu
                                        border-guma-l-border bg-guma-l-bg/95
                                        dark:border-white/10 dark:bg-[#04045e]/95">
          <nav class="mx-auto max-w-8xl flex flex-col px-4 py-3 gap-0.5">

            <a href="index.html"
               class="px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-[0.12em] transition
                      ${isHome ? mobActive : mobInactive}">
              Home
            </a>

            <p class="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-guma-l-muted/60 dark:text-guma-muted/50">
              Card Generators
            </p>
            <a href="officer_generator.html" data-generator-key="officer" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "officer_generator.html" ? mobActive : mobInactive}">
              <img src="assets/policeman.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Officer Card Generator
            </a>
            <a href="firefighter_generator.html" data-generator-key="firefighter" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "firefighter_generator.html" ? mobActive : mobInactive}">
              <img src="assets/firefighter.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Firefighter Card Generator
            </a>
            <a href="business_card_generator.html" data-generator-key="business_card" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "business_card_generator.html" ? mobActive : mobInactive}">
              <img src="assets/business_card.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Business Card Generator
            </a>
            <a href="personnel_file_generator.html" data-generator-key="personnel" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "personnel_file_generator.html" ? mobActive : mobInactive}">
              <img src="assets/file.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Personnel File Generator
            </a>

            <p class="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-guma-l-muted/60 dark:text-guma-muted/50">
              Report Generators
            </p>
            <p class="${mobGroupLabel}">Police</p>
            <a href="firearm_discharge.html" data-generator-key="firearm" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "firearm_discharge.html" ? mobActive : mobInactive}">
              <img src="assets/shooting.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Firearm Discharge Report
            </a>
            <a href="traffic_collision_report.html" data-generator-key="traffic" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "traffic_collision_report.html" ? mobActive : mobInactive}">
              <img src="assets/collision.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Traffic Collision Report
            </a>
            <a href="arrest_report.html" data-generator-key="arrest" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "arrest_report.html" ? mobActive : mobInactive}">
              <img src="assets/arrest.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Arrest Report
            </a>
            <a href="investigative_report.html" data-generator-key="investigative" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "investigative_report.html" ? mobActive : mobInactive}">
              <img src="assets/investigation.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Investigative Report
            </a>
            <a href="probationary_evaluation.html" data-generator-key="evaluation" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "probationary_evaluation.html" ? mobActive : mobInactive}">
              <img src="assets/evaluation.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Probationary Evaluation
            </a>
            <a href="vehicle_pursuit_report.html" data-generator-key="pursuit" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "vehicle_pursuit_report.html" ? mobActive : mobInactive}">
              <img src="assets/pursuit.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Vehicle Pursuit Report
            </a>
            <a href="use_of_force_report.html" data-generator-key="uof" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "use_of_force_report.html" ? mobActive : mobInactive}">
              <img src="assets/use_of_force.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Use of Force Report
            </a>

            <p class="${mobGroupLabel}">Fire / Medical</p>
            <a href="prehospital_care_report.html" data-generator-key="pcr" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "prehospital_care_report.html" ? mobActive : mobInactive}">
              <img src="assets/hospital.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Pre-Hospital Care Report
            </a>
            <a href="fire_code_inspection_report.html" data-generator-key="fire_inspection" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "fire_code_inspection_report.html" ? mobActive : mobInactive}">
              <img src="assets/extinguisher.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Fire Code Inspection Report
            </a>

            <p class="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-guma-l-muted/60 dark:text-guma-muted/50">
              In-Game Generators
            </p>
            <a href="wanted_poster.html" data-generator-key="wanted" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "wanted_poster.html" ? mobActive : mobInactive}">
              <img src="assets/wanted.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Wanted Poster
            </a>
            <a href="bolo_status_board.html" data-generator-key="bolo" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "bolo_status_board.html" ? mobActive : mobInactive}">
              <img src="assets/bolo.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              BOLO Status Board
            </a>
            <a href="character_description.html" data-generator-key="chardesc" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "character_description.html" ? mobActive : mobInactive}">
              <img src="assets/character.svg" class="h-5 w-5 object-contain opacity-70" alt="" />
              Character Description
            </a>

            <p class="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-guma-l-muted/60 dark:text-guma-muted/50">
              Image Tools
            </p>
            <a href="bodycam_overlay.html" data-generator-key="bodycam" data-hot-flag="icon"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm transition
                      ${current === "bodycam_overlay.html" ? mobActive : mobInactive}">
              <img src="assets/bodycam.png" class="h-5 w-5 object-contain opacity-70" alt="" />
              Bodycam Overlay
            </a>

            <a href="about.html"
               class="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm ${isAbout ? mobActive : mobInactive}">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2"
                   stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              About
            </a>

            <!-- Support button mobile -->
            <div class="pt-3 pb-1">
              <a href="https://tipply.pl/@dami" target="_blank" rel="noopener noreferrer"
                 class="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black tracking-wide no-underline transition-all hover:brightness-110"
                 style="background: linear-gradient(135deg, #ffe066 0%, #f0c040 50%, #c8960c 100%); color: #1a1000; box-shadow: 0 0 18px rgba(240,192,64,0.3), 0 2px 8px rgba(0,0,0,0.3);">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                     fill="currentColor" stroke="none">
                  <path d="M12 21.593c-.525-.47-10.58-9.06-10.58-13.777 0-3.624 2.955-6.566 6.58-6.566 1.73 0 3.39.676 4.62 1.899L12 3.093l-.62.056C12.621 1.897 14.276 1.25 16 1.25c3.625 0 6.58 2.942 6.58 6.566 0 4.717-10.055 13.307-10.58 13.777z"/>
                </svg>
                Support project
              </a>
            </div>

          </nav>
        </div>

      </header>
    `;

    // ── Theme toggle ──────────────────────────────────────────────
    const themeToggle = this.querySelector("#gumaThemeToggle");
    themeToggle?.addEventListener("click", () => {
      const isDark = document.documentElement.classList.contains("dark");
      const next = isDark ? "light" : "dark";
      localStorage.setItem("guma-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      if (typeof gumaApplyThemeFavicon === "function") gumaApplyThemeFavicon();
    });
    // ──────────────────────────────────────────────────────────────

    // ── Command palette trigger ────────────────────────────────────
    // The palette itself lives in <guma-search> and is mounted on first use;
    // without js/search-index.js on the page there is nothing to search, so
    // the button is dropped instead of opening an empty dialog.
    const searchBtn = this.querySelector("#gumaSearchBtn");
    if (window.GumaSearch) {
      searchBtn?.addEventListener("click", () => gumaOpenSearch());
      // Mounted (hidden) right away rather than on first open: the Tailwind CDN
      // compiles classes it finds in the DOM, so a palette injected later would
      // paint unstyled - and therefore in the page flow - for a frame or two.
      if (!document.querySelector("guma-search")) {
        document.body.appendChild(document.createElement("guma-search"));
      }
    } else {
      searchBtn?.remove();
    }
    // ──────────────────────────────────────────────────────────────

    // ── Live badge (Kick) ──────────────────────────────────────────
    const showLiveBadge = () => {
      const badge = document.getElementById("gumaLiveBadge");
      if (!badge) return;
      badge.classList.remove("hidden");
      badge.classList.add("inline-flex");
    };
    const hideLiveBadge = () => {
      const badge = document.getElementById("gumaLiveBadge");
      if (!badge) return;
      badge.classList.add("hidden");
      badge.classList.remove("inline-flex");
    };

    const checkLiveStatus = async () => {
      if (new URLSearchParams(window.location.search).get("preview_live") === "1") {
        showLiveBadge();
        return;
      }
      try {
        const res = await fetch("https://kick.com/api/v1/channels/damulec", { cache: "no-store" });
        const data = await res.json();
        data.livestream ? showLiveBadge() : hideLiveBadge();
      } catch {
        hideLiveBadge();
      }
    };

    checkLiveStatus();
    setInterval(checkLiveStatus, 60_000);
    // ──────────────────────────────────────────────────────────────

    // ── Logo: click → rubber band (wordmark stretches, snaps back) ─
    const logo = this.querySelector("#gumaLogo");
    if (logo) {
      gumaWireLogoHover(logo);
      gumaWireLogoEgg(logo, "is-snapping", "guma-logo-band", "logo-band", () => window.GumaLogoSound?.band());
    }
    // ───────────────────────────────────────────────────────────────

    // ── Dropdown logic ──
    const setupDropdown = (btnId, menuId, chevronId) => {
      const btn = this.querySelector(`#${btnId}`);
      const menu = this.querySelector(`#${menuId}`);
      const chevron = this.querySelector(`#${chevronId}`);
      if (!btn || !menu) return;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !menu.classList.contains("hidden");
        this.querySelectorAll('[id$="Menu"]:not(#gumaMobileMenu)').forEach((m) => m.classList.add("hidden"));
        this.querySelectorAll('[id$="Chevron"]').forEach((c) => (c.style.transform = ""));
        if (!isOpen) {
          menu.classList.remove("hidden");
          menu.classList.add("is-open");
          menu.addEventListener("animationend", () => menu.classList.remove("is-open"), { once: true });
          if (chevron) chevron.style.transform = "rotate(180deg)";
          btn.setAttribute("aria-expanded", "true");
        } else {
          btn.setAttribute("aria-expanded", "false");
        }
      });
    };

    setupDropdown("gumaCardsBtn", "gumaCardsMenu", "gumaCardsChevron");
    setupDropdown("gumaReportsBtn", "gumaReportsMenu", "gumaReportsChevron");
    setupDropdown("gumaIngameBtn", "gumaIngameMenu", "gumaIngameChevron");
    setupDropdown("gumaImageBtn", "gumaImageMenu", "gumaImageChevron");

    document.addEventListener("click", () => {
      this.querySelectorAll('[id$="Menu"]:not(#gumaMobileMenu)').forEach((m) => m.classList.add("hidden"));
      this.querySelectorAll('[id$="Chevron"]').forEach((c) => (c.style.transform = ""));
    });

    // ── Mobile menu toggle ──
    const hamburger = this.querySelector("#gumaHamburger");
    const mobileMenu = this.querySelector("#gumaMobileMenu");
    const headerBar = this.querySelector("#gumaHeaderBar");
    const hamburgerIcon = this.querySelector("#gumaHamburgerIcon");
    const closeIcon = this.querySelector("#gumaCloseIcon");

    // Cap the drawer at the height actually visible below the header bar.
    // visualViewport reflects the collapsed/expanded iOS URL bar, so the last
    // entries (About / Support project) stay reachable by scrolling the drawer
    // itself instead of the page underneath it.
    const sizeMobileMenu = () => {
      if (!mobileMenu || mobileMenu.classList.contains("hidden")) return;
      const viewportH = window.visualViewport?.height || window.innerHeight;
      const barH = headerBar?.getBoundingClientRect().height || 0;
      mobileMenu.style.maxHeight = `${Math.max(160, Math.round(viewportH - barH))}px`;
    };
    window.addEventListener("resize", sizeMobileMenu);
    window.visualViewport?.addEventListener("resize", sizeMobileMenu);

    hamburger?.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("hidden");
      if (isOpen) {
        mobileMenu.classList.remove("is-open");
        mobileMenu.classList.add("is-closing");
        hamburgerIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
        hamburger.setAttribute("aria-expanded", "false");
        setTimeout(() => {
          mobileMenu.classList.remove("is-closing");
          mobileMenu.classList.add("hidden");
          mobileMenu.style.maxHeight = "";
        }, 230);
      } else {
        mobileMenu.classList.remove("hidden");
        mobileMenu.classList.remove("is-closing");
        mobileMenu.classList.add("is-open");
        mobileMenu.scrollTop = 0;
        sizeMobileMenu();
        hamburgerIcon.classList.add("hidden");
        closeIcon.classList.remove("hidden");
        hamburger.setAttribute("aria-expanded", "true");
      }
    });

    // ── Hot/Popular + New flags - decorate nav links + page elements ──
    // Deferred to DOMContentLoaded so page-level [data-generator-key]
    // targets (index tiles, page titles) are already in the DOM.
    // New goes first: the async Hot/Popular pass then moves trending items
    // ahead of the new ones.
    const decorateFlags = () => {
      window.GumaCounters?.applyNewFlags?.(GUMA_NEW_GENERATORS);
      window.GumaCounters?.applyHotFlags?.();
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", decorateFlags, { once: true });
    } else {
      decorateFlags();
    }
  }
}
customElements.define("guma-header", GumaHeader);

// LOGO
// Standalone brand logo for page heroes. Hovering turns the star; the boolean `stamp` attribute adds the click easter egg
// (shield press, star spin, gold rule redraw). Size it through `svg-class`,
// e.g. <guma-logo svg-class="h-14 w-auto" stamp>.
class GumaLogo extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;
    this.dataset.ready = "1";
    this.innerHTML = gumaLogoSvg(`${this.getAttribute("svg-class") || "h-14 w-auto"} block overflow-visible`);
    gumaWireLogoHover(this);
    if (this.hasAttribute("stamp")) gumaWireLogoEgg(this, "is-stamping", "guma-logo-star-spin", null, () => window.GumaLogoSound?.stamp());
  }
}
customElements.define("guma-logo", GumaLogo);

// FOOTER
class GumaFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="mt-auto w-full border-t bg-guma-l-footer border-guma-l-border
                     dark:border-guma-border dark:bg-guma-footer">
        <div class="mx-auto flex w-full max-w-8xl flex-col items-start justify-between gap-4 px-4 py-4 text-sm
                    text-guma-l-muted dark:text-zinc-400 sm:flex-row sm:items-center sm:px-6 lg:px-8 2xl:px-12">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span class="text-xs sm:text-sm">GUMA Tools v${GUMA_VERSION} &copy; Dami ${new Date().getFullYear()}</span>
            <span data-guma-counter hidden class="flex items-center gap-1.5 text-[11px] border-l pl-4
                                                  text-guma-l-muted/60 border-guma-l-border
                                                  dark:text-guma-muted/60 dark:border-guma-border">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              <span id="gumaVisitCount">0</span> visits
            </span>
          </div>
          <div class="flex items-center gap-3">
            <a href="https://www.youtube.com/@DamiJJJ" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
               class="inline-flex h-9 w-9 items-center justify-center rounded-full border transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2
                      border-guma-l-gold text-guma-l-gold hover:bg-guma-l-gold hover:text-white focus-visible:ring-guma-l-gold
                      dark:border-guma-gold dark:text-guma-gold dark:hover:bg-guma-gold dark:hover:text-guma-bg dark:focus-visible:ring-guma-gold">
              <svg class="h-4 w-4 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z"/>
              </svg>
            </a>
            <a href="https://kick.com/damulec" target="_blank" rel="noopener noreferrer" aria-label="Kick"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full border transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2
                     border-guma-l-gold text-guma-l-gold hover:bg-guma-l-gold hover:text-white focus-visible:ring-guma-l-gold
                     dark:border-guma-gold dark:text-guma-gold dark:hover:bg-guma-gold dark:hover:text-guma-bg dark:focus-visible:ring-guma-gold">
              <svg class="h-4 w-4 fill-current" viewBox="-1 0 25 24" aria-hidden="true">
                <path d="M4 2h4v7.5L13.5 2H19l-7 9 7 11h-5.5L8 13.5V22H4V2z"/>
              </svg>
            </a>
            <a href="https://discord.gg/gzQC2kUFbQ" target="_blank" rel="noopener noreferrer" aria-label="Discord"
               class="inline-flex h-9 w-9 items-center justify-center rounded-full border transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2
                      border-guma-l-gold text-guma-l-gold hover:bg-guma-l-gold hover:text-white focus-visible:ring-guma-l-gold
                      dark:border-guma-gold dark:text-guma-gold dark:hover:bg-guma-gold dark:hover:text-guma-bg dark:focus-visible:ring-guma-gold">
              <svg class="h-4 w-4 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    `;
    if (window.GumaCounters) {
      window.GumaCounters.initVisitCounter("gumaVisitCount");
    }
  }
}

customElements.define("guma-footer", GumaFooter);

// ── HTML escape helper (history labels are user-supplied) ──────
function ghEscapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── Saved Cards Drawer ─────────────────────────────────────────
class GumaHistoryDrawer extends HTMLElement {
  connectedCallback() {
    if (this._initialized) return;

    const tryInit = () => {
      if (this._initialized) return true;
      const key = window.GUMA_GENERATOR_KEY;
      if (!key) return false;
      this.type = key;
      this._initialized = true;
      this._build();
      return true;
    };

    if (tryInit()) return;

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => setTimeout(tryInit, 0), { once: true });
    } else {
      setTimeout(tryInit, 0);
    }
    window.addEventListener("load", tryInit, { once: true });
  }

  disconnectedCallback() {
    if (this._unsub) this._unsub();
    if (this._onKey) document.removeEventListener("keydown", this._onKey);
  }

  _build() {
    this.innerHTML = `
      <div data-gh-overlay
           class="fixed inset-0 z-40 bg-black/40 opacity-0 pointer-events-none transition-opacity duration-300 motion-reduce:transition-none"></div>
      <aside data-gh-panel role="dialog" aria-label="Saved cards" aria-hidden="true"
             class="fixed top-0 right-0 z-50 h-full w-full max-w-[420px] translate-x-full
                    flex flex-col border-l shadow-2xl transition-transform duration-300 motion-reduce:transition-none
                    bg-guma-l-panel border-guma-l-border text-guma-l-text
                    dark:bg-guma-panel dark:border-guma-border dark:text-guma-text">
        <div class="flex items-center justify-between gap-3 border-b px-5 py-4 border-guma-l-border dark:border-guma-border">
          <div class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                 stroke-linejoin="round" class="text-guma-l-gold dark:text-guma-gold" aria-hidden="true">
              <path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/>
            </svg>
            <h2 class="text-sm font-black uppercase tracking-[0.16em] text-guma-l-gold dark:text-guma-gold">${this._noun.title}</h2>
            <span data-gh-count class="rounded-md px-1.5 py-0.5 text-[11px] font-bold
                  bg-guma-l-panel-2 text-guma-l-muted dark:bg-guma-panel-2 dark:text-guma-muted">0</span>
          </div>
          <button data-gh-close aria-label="Close saved cards"
                  class="inline-flex h-8 w-8 items-center justify-center rounded-lg transition
                         text-guma-l-muted hover:bg-guma-l-panel-2 hover:text-guma-l-text
                         dark:text-guma-muted dark:hover:bg-guma-panel-2 dark:hover:text-guma-text">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                 stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div data-gh-list class="flex-1 overflow-y-auto px-4 py-4 space-y-2"></div>

        <div data-gh-footer class="border-t px-5 py-3 border-guma-l-border dark:border-guma-border">
          <button data-gh-clear
                  class="w-full rounded-lg border px-3 py-2 text-xs font-bold uppercase tracking-wider transition
                         border-guma-l-border text-guma-l-muted hover:border-red-400 hover:text-red-400
                         dark:border-guma-border dark:text-guma-muted dark:hover:border-red-400 dark:hover:text-red-400">
            Clear all
          </button>
        </div>

        <!-- Clear-all confirmation modal -->
        <div data-gh-confirm class="fixed inset-0 z-[60] hidden items-center justify-center p-4">
          <div data-gh-confirm-overlay class="absolute inset-0 bg-black/50"></div>
          <div role="alertdialog" aria-modal="true" aria-label="Clear all saved cards"
               class="relative w-full max-w-sm rounded-2xl border p-6 shadow-2xl
                      bg-guma-l-panel border-guma-l-border text-guma-l-text
                      dark:bg-guma-panel dark:border-guma-border dark:text-guma-text">
            <h3 class="text-base font-black uppercase tracking-[0.12em] text-guma-l-text dark:text-guma-text">Clear all saved ${this._noun.many}?</h3>
            <p data-gh-confirm-msg class="mt-2 text-sm text-guma-l-muted dark:text-guma-muted"></p>
            <div class="mt-5 flex justify-end gap-2">
              <button data-gh-confirm-cancel
                      class="rounded-lg border px-4 py-2 text-xs font-bold uppercase tracking-wider transition
                             border-guma-l-border text-guma-l-muted hover:text-guma-l-text
                             dark:border-guma-border dark:text-guma-muted dark:hover:text-guma-text">
                Cancel
              </button>
              <button data-gh-confirm-ok
                      class="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition
                             bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500">
                Clear all
              </button>
            </div>
          </div>
        </div>
      </aside>
    `;

    this._isOpen = false;
    this._confirmOpen = false;

    const overlay = this.querySelector("[data-gh-overlay]");
    const listEl = this.querySelector("[data-gh-list]");
    const closeBtn = this.querySelector("[data-gh-close]");
    const clearBtn = this.querySelector("[data-gh-clear]");

    overlay.addEventListener("click", () => this.close());
    closeBtn.addEventListener("click", () => this.close());

    clearBtn.addEventListener("click", () => this._showClearConfirm());
    this.querySelector("[data-gh-confirm-overlay]").addEventListener("click", () => this._hideClearConfirm());
    this.querySelector("[data-gh-confirm-cancel]").addEventListener("click", () => this._hideClearConfirm());
    this.querySelector("[data-gh-confirm-ok]").addEventListener("click", () => {
      GumaHistory.clear(this.type);
      this._hideClearConfirm();
    });

    // Pin → toggle. Remove → delete. Otherwise click anywhere on the card → load.
    listEl.addEventListener("click", (e) => {
      const pinBtn = e.target.closest("[data-gh-pin]");
      if (pinBtn) {
        e.stopPropagation();
        this._togglePin(pinBtn.getAttribute("data-gh-pin"));
        return;
      }
      const delBtn = e.target.closest("[data-gh-del]");
      if (delBtn) {
        this._delete(delBtn.getAttribute("data-gh-del"));
        return;
      }
      const row = e.target.closest("[data-gh-load]");
      if (row) this._load(row.getAttribute("data-gh-load"));
    });

    this._onKey = (e) => {
      if (e.key !== "Escape") return;
      if (this._confirmOpen) {
        this._hideClearConfirm();
        return;
      }
      if (this._isOpen) this.close();
    };
    document.addEventListener("keydown", this._onKey);

    if (typeof GumaHistory !== "undefined") {
      this._unsub = GumaHistory.subscribe(this.type, () => this.render());
    }

    this.render();
  }

  // ── Noun for labels: "card" (default), "report", "description" or "poster" ─
  get _noun() {
    if (window.GUMA_GENERATOR_NOUN === "report") {
      return { one: "report", many: "reports", title: "Saved Reports" };
    }
    if (window.GUMA_GENERATOR_NOUN === "description") {
      return { one: "description", many: "descriptions", title: "Saved Descriptions" };
    }
    if (window.GUMA_GENERATOR_NOUN === "poster") {
      return { one: "poster", many: "posters", title: "Saved Posters" };
    }
    return { one: "card", many: "cards", title: "Saved Cards" };
  }

  // ── Render list + button badge ──────────────────────────────────
  render() {
    if (!this._initialized) return;
    const items = typeof GumaHistory !== "undefined" ? GumaHistory.list(this.type) : [];
    const listEl = this.querySelector("[data-gh-list]");
    const countEl = this.querySelector("[data-gh-count]");
    const footerEl = this.querySelector("[data-gh-footer]");
    if (countEl) countEl.textContent = String(items.length);
    if (footerEl) footerEl.style.display = items.length ? "" : "none";

    // External count badge on the page button.
    const btnCount = document.getElementById("gumaHistoryCount");
    if (btnCount) {
      btnCount.textContent = String(items.length);
      btnCount.classList.remove("hidden");
    }

    if (!items.length) {
      listEl.innerHTML = `
        <div class="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
               stroke-linejoin="round" class="text-guma-l-muted/50 dark:text-guma-muted/40" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>
          </svg>
          <p class="text-sm text-guma-l-muted dark:text-guma-muted">No saved ${this._noun.many} yet. Click Download or Copy to save your first one.</p>
        </div>`;
      return;
    }

    const fmtDate = (ts) => {
      try {
        return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(ts));
      } catch {
        return "";
      }
    };

    listEl.innerHTML = items
      .map((it) => {
        const ring = it.pinned
          ? "border-guma-l-gold bg-guma-l-panel dark:border-guma-gold dark:bg-guma-panel"
          : "border-guma-l-border bg-guma-l-panel dark:border-guma-border dark:bg-guma-panel";
        const pinCls = it.pinned
          ? "text-guma-l-gold dark:text-guma-gold"
          : "text-guma-l-muted hover:text-guma-l-gold dark:text-guma-muted dark:hover:text-guma-gold";
        return `
      <div data-gh-load="${it.id}" title="Load this card"
           class="group flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 transition
                  hover:border-guma-l-gold hover:bg-guma-l-panel-2 dark:hover:border-guma-gold dark:hover:bg-guma-panel-2 ${ring}">
        <div class="relative flex-none">
          <img src="${it.thumbnail || ""}" alt=""
               class="h-16 w-16 rounded-md object-cover border bg-guma-l-panel-2
                      border-guma-l-border dark:border-guma-border dark:bg-guma-panel-2" />
          ${
            it.faction && it.faction.icon
              ? `<img src="${it.faction.icon}" alt="${ghEscapeHtml(it.faction.short)}" title="${ghEscapeHtml(it.faction.short)}"
                   class="absolute -bottom-1 -right-1 h-6 w-6 object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />`
              : ""
          }
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <p class="truncate text-sm font-semibold text-guma-l-text dark:text-guma-text">${ghEscapeHtml(it.label || "Unnamed")}</p>
            <div class="flex shrink-0 items-center gap-2.5">
              <button data-gh-pin="${it.id}" aria-label="${it.pinned ? "Unpin" : "Pin"}" title="${it.pinned ? "Unpin" : "Pin"}"
                      class="transition ${pinCls}">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                     fill="${it.pinned ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"
                     stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </button>
              <button data-gh-del="${it.id}" class="text-xs text-red-400 transition hover:text-red-300">✕ Remove</button>
            </div>
          </div>
          <p class="text-[11px] text-guma-l-muted dark:text-guma-muted">${fmtDate(it.createdAt)}${it.pinned ? " · Pinned" : ""}</p>
        </div>
      </div>`;
      })
      .join("");
  }

  open() {
    if (!this._initialized) return;
    const overlay = this.querySelector("[data-gh-overlay]");
    const panel = this.querySelector("[data-gh-panel]");
    this.render();
    overlay.classList.remove("opacity-0", "pointer-events-none");
    panel.classList.remove("translate-x-full");
    panel.classList.add("translate-x-0");
    panel.setAttribute("aria-hidden", "false");
    this._isOpen = true;
  }

  close() {
    if (!this._initialized) return;
    const overlay = this.querySelector("[data-gh-overlay]");
    const panel = this.querySelector("[data-gh-panel]");
    if (this._confirmOpen) this._hideClearConfirm();
    overlay.classList.add("opacity-0", "pointer-events-none");
    panel.classList.add("translate-x-full");
    panel.classList.remove("translate-x-0");
    panel.setAttribute("aria-hidden", "true");
    this._isOpen = false;
  }

  _showClearConfirm() {
    const items = GumaHistory.list(this.type);
    const n = items.length;
    const pins = items.filter((i) => i.pinned).length;
    const msg = this.querySelector("[data-gh-confirm-msg]");
    if (msg) {
      const pinNote = pins ? ` (including ${pins} pinned)` : "";
      msg.textContent = `This will permanently delete all ${n} saved ${n === 1 ? this._noun.one : this._noun.many}${pinNote} for this generator. This can’t be undone.`;
    }
    const box = this.querySelector("[data-gh-confirm]");
    box.classList.remove("hidden");
    box.classList.add("flex");
    this._confirmOpen = true;
  }

  _hideClearConfirm() {
    const box = this.querySelector("[data-gh-confirm]");
    box.classList.add("hidden");
    box.classList.remove("flex");
    this._confirmOpen = false;
  }

  _togglePin(id) {
    const it = GumaHistory.list(this.type).find((x) => x.id === id);
    GumaHistory.setPinned(this.type, id, !(it && it.pinned));
  }

  _load(id) {
    const entry = GumaHistory.load(this.type, id);
    const hydrate = window.GUMA_HYDRATE || window.hydrateOfficerCardState;
    if (entry && typeof hydrate === "function") hydrate(entry.payload);
    this.close();
  }

  _delete(id) {
    GumaHistory.remove(this.type, id);
  }
}

customElements.define("guma-history-drawer", GumaHistoryDrawer);

// ── Draft restore banner ───────────────────────────────────────
// Mounted by GumaDraft when a page opens with a stored draft. Set .savedAt
// (ms), .onRestore and .onDiscard before appending. It stays until one of
// them is picked; GumaDraft removes it.
class GumaDraftBanner extends HTMLElement {
  connectedCallback() {
    this._build();
  }

  _when() {
    const d = new Date(this.savedAt || Date.now());
    const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    if (d.toDateString() === new Date().toDateString()) return "today, " + time;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ", " + time;
  }

  _build() {
    this.innerHTML = `
      <!-- Phone: text on top, two equal buttons below. sm+: one row. -->
      <div role="status"
           class="fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 flex-col gap-3
                  rounded-xl border p-4 shadow-2xl sm:flex-row sm:items-center sm:py-3
                  bg-guma-l-panel border-guma-l-border text-guma-l-text
                  dark:bg-guma-panel dark:border-guma-border dark:text-guma-text">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
               stroke-linejoin="round" class="shrink-0 text-guma-l-gold dark:text-guma-gold" aria-hidden="true">
            <path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/>
          </svg>
          <div class="min-w-0 text-xs leading-5">
            <p class="font-bold">Unsaved draft found</p>
            <p class="text-guma-l-muted dark:text-guma-muted">Last edited ${this._when()}</p>
          </div>
        </div>
        <div class="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:items-center">
          <button data-db-discard type="button" class="guma-btn-outline !py-2 !px-3 !text-xs sm:!w-auto sm:!py-1.5">Discard</button>
          <button data-db-restore type="button" class="guma-btn-primary !min-h-0 !py-2 !px-3 !text-xs sm:!py-1.5">Restore</button>
        </div>
      </div>`;
    this.querySelector("[data-db-discard]").addEventListener("click", () => {
      if (typeof this.onDiscard === "function") this.onDiscard();
    });
    this.querySelector("[data-db-restore]").addEventListener("click", () => {
      if (typeof this.onRestore === "function") this.onRestore();
    });
  }
}
customElements.define("guma-draft-banner", GumaDraftBanner);

// ── PREVIEW MODAL (WYSIWYG report pages) ─────────────────────────
// The single export surface of a WYSIWYG page: shows the current document
// canvas as an <img> (object URL - cheaper than a second canvas and gives
// native right-click Save/Copy for free), with the page's canonical export
// buttons inside. The buttons carry the conventional ids (#downloadBtn,
// #copyDiscordBtn) so initDownloadCounter and copyDocToClipboard keep working
// unchanged; the "Generated N times" row mirrors the page's #downloadCount.
// ── Export preview modal ──────────────────────────────────────────────────────
// The last look at a document before it leaves the page, so it opens at the
// zoom that shows all of it - however long the document is - and the buttons
// go in from there. Past 100% the source pixels are being stretched, which is
// still the fastest way to check one line of small print on a card drawn 1:1.
const PM_ZOOM_MAX = 3;
const PM_ZOOM_STEP = 1.25;

class GumaPreviewModal extends HTMLElement {
  connectedCallback() {
    this._build();
  }

  disconnectedCallback() {
    if (this._onKey) document.removeEventListener("keydown", this._onKey);
    if (this._onResize) window.removeEventListener("resize", this._onResize);
    if (this._countObs) this._countObs.disconnect();
    this._revoke();
  }

  _build() {
    this.innerHTML = `
      <div data-pm-root class="fixed inset-0 z-[60] hidden items-center justify-center p-4">
        <div data-pm-overlay class="absolute inset-0 bg-black/50"></div>
        <div role="dialog" aria-modal="true" aria-label="Document preview"
             class="relative flex max-h-[94vh] w-full max-w-5xl flex-col rounded-2xl border shadow-2xl
                    bg-guma-l-panel border-guma-l-border text-guma-l-text
                    dark:bg-guma-panel dark:border-guma-border dark:text-guma-text">
          <div data-pm-head class="flex items-center justify-between gap-3 border-b px-5 py-4 border-guma-l-border dark:border-guma-border">
            <h3 class="text-sm font-black uppercase tracking-[0.16em] text-guma-l-gold dark:text-guma-gold">Document Preview</h3>
            <!-- Page pager: hidden unless the page exposes GumaExport.pages().
                 Download / Copy then act on the sheet being shown. -->
            <div data-pm-pager class="hidden items-center gap-2">
              <button type="button" data-pm-prev class="guma-zoom-btn disabled:opacity-40 disabled:cursor-default"
                      title="Previous page" aria-label="Previous page">&lsaquo;</button>
              <span data-pm-page-label class="min-w-[5.5rem] text-center text-xs font-bold uppercase tracking-wider text-guma-l-text dark:text-guma-text"></span>
              <button type="button" data-pm-next class="guma-zoom-btn disabled:opacity-40 disabled:cursor-default"
                      title="Next page" aria-label="Next page">&rsaquo;</button>
            </div>
            <div class="flex items-center gap-3">
              <div class="guma-zoom guma-zoom-sm">
                <button type="button" data-pm-zoom-out class="guma-zoom-btn" title="Zoom out" aria-label="Zoom out">&minus;</button>
                <button type="button" data-pm-zoom-value class="guma-zoom-btn guma-zoom-value"
                        title="Show the whole document" aria-label="Show the whole document">100%</button>
                <button type="button" data-pm-zoom-in class="guma-zoom-btn" title="Zoom in" aria-label="Zoom in">+</button>
              </div>
              <button data-pm-close aria-label="Close preview"
                      class="inline-flex h-8 w-8 items-center justify-center rounded-lg transition
                             text-guma-l-muted hover:bg-guma-l-panel-2 hover:text-guma-l-text
                             dark:text-guma-muted dark:hover:bg-guma-panel-2 dark:hover:text-guma-text">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                     stroke-linejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
          <div data-pm-scroll class="guma-scroll min-h-0 flex-1 overflow-auto p-4">
            <img data-pm-img alt="Document preview"
                 class="mx-auto block h-auto border bg-white
                        border-guma-l-border-2 dark:border-guma-border-2" />
          </div>
          <div data-pm-foot class="border-t px-5 py-4 border-guma-l-border dark:border-guma-border">
            <div class="flex flex-col gap-3 sm:flex-row">
              <button id="downloadBtn" type="button" class="guma-btn-primary flex-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download PNG
              </button>
              <button id="copyDiscordBtn" type="button" class="guma-btn-outline flex-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="8" height="4" x="8" y="2" rx="1"/>
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                </svg>
                Copy
              </button>
            </div>
            <div data-pm-counter hidden class="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-guma-l-muted/60 dark:text-guma-muted/60">
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                   stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="2"/>
                <line x1="2" y1="10" x2="22" y2="10"/>
                <line x1="6" y1="15" x2="10" y2="15"/>
                <line x1="6" y1="18" x2="14" y2="18"/>
              </svg>
              Generated <span data-pm-count>0</span> times
            </div>
          </div>
        </div>
      </div>
    `;

    this._open = false;
    this._url = null;
    this._zoom = 1;
    this._fitZoom = 1;
    this._pages = null;
    this._page = 0;
    this._pageUrls = {};

    this.querySelector("[data-pm-overlay]").addEventListener("click", () => this.close());
    this.querySelector("[data-pm-close]").addEventListener("click", () => this.close());
    this.querySelector("[data-pm-prev]").addEventListener("click", () => this._showPage(this._page - 1));
    this.querySelector("[data-pm-next]").addEventListener("click", () => this._showPage(this._page + 1));

    // Zoom. The fit is only knowable once the blob has decoded, so every entry
    // point that changes the image or the box it sits in recomputes it.
    this.querySelector("[data-pm-zoom-out]").addEventListener("click", () => this._setZoom(this._zoom / PM_ZOOM_STEP));
    this.querySelector("[data-pm-zoom-in]").addEventListener("click", () => this._setZoom(this._zoom * PM_ZOOM_STEP));
    this.querySelector("[data-pm-zoom-value]").addEventListener("click", () => this._resetZoom());
    this.querySelector("[data-pm-img]").addEventListener("load", () => this._resetZoom());
    this.querySelector("[data-pm-scroll]").addEventListener(
      "wheel",
      (e) => {
        if (!e.ctrlKey) return; // a plain wheel must keep scrolling the document
        e.preventDefault();
        this._setZoom(this._zoom * (e.deltaY < 0 ? PM_ZOOM_STEP : 1 / PM_ZOOM_STEP));
      },
      { passive: false },
    );

    // A resize changes the fit. Follow it only when the view was already fitted,
    // so a deliberate zoom survives the window being nudged.
    this._onResize = () => {
      if (!this._open) return;
      const wasFit = Math.abs(this._zoom - this._fitZoom) < 0.005;
      this._fitZoom = this._computeFit();
      this._setZoom(wasFit ? this._fitZoom : this._zoom);
    };
    window.addEventListener("resize", this._onResize);
    // Export delegates to the page; "Copied!" feedback and the counter bump
    // come from copyDocToClipboard / initDownloadCounter via the ids above.
    // On a multi-page document the visible page's index rides along.
    this.querySelector("#downloadBtn").addEventListener("click", () => window.GumaExport?.download?.(this._pages ? this._page : undefined));
    this.querySelector("#copyDiscordBtn").addEventListener("click", () => window.GumaExport?.copy?.(this._pages ? this._page : undefined));

    // Mirror the page counter (#downloadCount) into the modal.
    const src = document.getElementById("downloadCount");
    if (src && typeof MutationObserver !== "undefined") {
      this._countObs = new MutationObserver(() => this._syncCount());
      this._countObs.observe(src, { childList: true, characterData: true, subtree: true });
      const srcWrap = src.closest("[data-guma-counter]");
      if (srcWrap) this._countObs.observe(srcWrap, { attributes: true, attributeFilter: ["hidden"] });
    }
    this._syncCount();

    this._onKey = (e) => {
      if (!this._open) return;
      if (e.key === "Escape") this.close();
      else if (e.key === "ArrowLeft" && this._pages) this._showPage(this._page - 1);
      else if (e.key === "ArrowRight" && this._pages) this._showPage(this._page + 1);
    };
    document.addEventListener("keydown", this._onKey);
  }

  /** Swap the preview image to sheet i; blobs are cached per open(). */
  _showPage(i) {
    if (!this._pages) return;
    this._page = Math.max(0, Math.min(i, this._pages.length - 1));
    const idx = this._page;
    const img = this.querySelector("[data-pm-img]");
    const cached = this._pageUrls[idx];
    if (cached) {
      img.src = cached;
    } else {
      this._pages[idx].canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        this._pageUrls[idx] = url;
        // Only land the blob if this sheet is still the one being shown.
        if (this._open && this._page === idx) img.src = url;
      }, "image/png");
    }
    const label = this.querySelector("[data-pm-page-label]");
    if (label) label.textContent = `${this._pages[idx].label} / ${this._pages.length}`;
    this.querySelector("[data-pm-prev]").disabled = idx === 0;
    this.querySelector("[data-pm-next]").disabled = idx === this._pages.length - 1;
  }

  /**
   * Zoom at which the whole document fits the scroll box, both axes, capped at
   * 1: an image smaller than the box is shown at its own pixels rather than
   * stretched to fill it.
   */
  _computeFit() {
    const img = this.querySelector("[data-pm-img]");
    const box = this.querySelector("[data-pm-scroll]");
    const head = this.querySelector("[data-pm-head]");
    const foot = this.querySelector("[data-pm-foot]");
    if (!img || !box || !img.naturalWidth || !img.naturalHeight) return 1;
    const cs = getComputedStyle(box);
    // -2 for the image's own hairline border, which is outside its width box.
    const availW = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2;
    // The height cannot come from the box: the dialog is sized by its content,
    // so the box is exactly as tall as the image, and measuring it would hand
    // back whatever zoom is already applied. Derive it from the ceiling the
    // dialog is allowed to grow to (max-h-[94vh]) minus its fixed chrome.
    const availH =
      window.innerHeight * 0.94 -
      (head ? head.offsetHeight : 0) -
      (foot ? foot.offsetHeight : 0) -
      parseFloat(cs.paddingTop) -
      parseFloat(cs.paddingBottom) -
      2;
    if (!(availW > 0) || !(availH > 0)) return 1;
    return Math.min(availW / img.naturalWidth, availH / img.naturalHeight, 1);
  }

  /** Fit is the floor: zooming out past the whole document buys nothing. */
  _setZoom(z) {
    const img = this.querySelector("[data-pm-img]");
    this._zoom = Math.min(Math.max(z, this._fitZoom), PM_ZOOM_MAX);
    if (img && img.naturalWidth) img.style.width = Math.round(img.naturalWidth * this._zoom) + "px";
    const label = this.querySelector("[data-pm-zoom-value]");
    if (label) label.textContent = Math.round(this._zoom * 100) + "%";
  }

  _resetZoom() {
    this._fitZoom = this._computeFit();
    this._setZoom(this._fitZoom);
  }

  _syncCount() {
    const src = document.getElementById("downloadCount");
    const wrap = this.querySelector("[data-pm-counter]");
    const dst = this.querySelector("[data-pm-count]");
    if (!src || !wrap || !dst) return;
    dst.textContent = src.textContent;
    const srcWrap = src.closest("[data-guma-counter]");
    if (srcWrap && !srcWrap.hasAttribute("hidden")) wrap.removeAttribute("hidden");
  }

  open() {
    const ex = window.GumaExport;
    // A rubber stamp still on its way down (js/stamp-press.js) lands now,
    // so the export never goes out without it.
    window.GumaStampPress?.settle();
    // Fresh state per open: the document may have changed since last time.
    this._revoke();
    const pages = ex?.pages?.();
    this._pages = Array.isArray(pages) && pages.length > 1 ? pages : null;
    const pager = this.querySelector("[data-pm-pager]");
    if (pager) {
      pager.classList.toggle("hidden", !this._pages);
      pager.classList.toggle("flex", !!this._pages);
    }

    const root = this.querySelector("[data-pm-root]");
    if (this._pages) {
      this._open = true;
      this._showPage(0);
    } else {
      const canvas = ex?.canvas?.();
      if (!canvas) return;
      const img = this.querySelector("[data-pm-img]");
      canvas.toBlob((blob) => {
        if (!blob) return;
        this._url = URL.createObjectURL(blob);
        img.src = this._url;
      }, "image/png");
      this._open = true;
    }
    this._syncCount();
    root.classList.remove("hidden");
    root.classList.add("flex");
  }

  close() {
    const root = this.querySelector("[data-pm-root]");
    root.classList.add("hidden");
    root.classList.remove("flex");
    this._open = false;
    this._revoke();
  }

  _revoke() {
    if (this._url) {
      URL.revokeObjectURL(this._url);
      this._url = null;
    }
    Object.values(this._pageUrls || {}).forEach((u) => URL.revokeObjectURL(u));
    this._pageUrls = {};
  }
}
customElements.define("guma-preview-modal", GumaPreviewModal);

// ── COMMAND PALETTE (Ctrl+K) ─────────────────────────────────────
// One box that reaches every generator, report and page from anywhere in the
// app. It searches the tool index in js/search-index.js - the nav dropdowns
// stay as they are, this is the shortcut for people who know what they want.
//
// Mounted lazily by gumaOpenSearch() on the first open, so a page that never
// gets a Ctrl+K pays nothing for it.
const SP_MAX_RESULTS = 8; // for a typed query; an empty one lists everything

class GumaSearchPalette extends HTMLElement {
  connectedCallback() {
    this._build();
  }

  disconnectedCallback() {
    if (this._onDocKey) document.removeEventListener("keydown", this._onDocKey);
  }

  _build() {
    this.innerHTML = `
      <div data-sp-root class="guma-search-root hidden">
        <div data-sp-overlay class="guma-search-overlay"></div>
        <div role="dialog" aria-modal="true" aria-label="Search GUMA Tools" class="guma-search-panel">

          <div class="guma-search-head">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2.2"
                 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
                 class="shrink-0 text-guma-l-muted dark:text-guma-muted">
              <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input data-sp-input type="text" class="guma-search-field"
                   placeholder="Search generators, reports, tools..."
                   autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
                   role="combobox" aria-expanded="true" aria-autocomplete="list"
                   aria-controls="gumaSearchResults" />
            <button type="button" data-sp-close class="guma-search-kbd" aria-label="Close search">Esc</button>
          </div>

          <div data-sp-results id="gumaSearchResults" role="listbox" aria-label="Search results"
               class="guma-search-list guma-scroll"></div>

          <div class="guma-search-foot">
            <span class="flex items-center gap-1"><kbd class="guma-search-kbd">&uarr;</kbd><kbd class="guma-search-kbd">&darr;</kbd> Navigate</span>
            <span class="flex items-center gap-1"><kbd class="guma-search-kbd">&crarr;</kbd> Open</span>
            <span class="flex items-center gap-1"><kbd class="guma-search-kbd">Esc</kbd> Close</span>
          </div>

        </div>
      </div>
    `;

    this._root = this.querySelector("[data-sp-root]");
    this._input = this.querySelector("[data-sp-input]");
    this._list = this.querySelector("[data-sp-results]");
    this._results = [];
    this._active = 0;
    this._opener = null;

    this.querySelector("[data-sp-overlay]").addEventListener("click", () => this.close());
    this.querySelector("[data-sp-close]").addEventListener("click", () => this.close());

    this._input.addEventListener("input", () => this._render());

    // Rows without a link (the donut egg, js/donut-egg.js) act on select.
    this._list.addEventListener("click", (e) => {
      if (e.target.closest("[data-sp-egg]")) this._selectEgg();
    });
    this._input.addEventListener("keydown", (e) => this._onFieldKey(e));

    // Pointer and keyboard share one highlight, so hovering a row makes it the
    // Enter target instead of leaving two competing "selected" states.
    this._list.addEventListener("mousemove", (e) => {
      const row = e.target.closest("[data-sp-index]");
      if (!row) return;
      const index = Number(row.dataset.spIndex);
      if (index !== this._active) {
        this._active = index;
        this._paint(false);
      }
    });

    // Esc has to work even when focus escaped the field (e.g. after a click
    // on the dialog chrome).
    this._onDocKey = (e) => {
      if (e.key === "Escape" && !this._root.classList.contains("hidden")) this.close();
    };
    document.addEventListener("keydown", this._onDocKey);

    // Rendered while still hidden so every class the rows use is in the DOM
    // before the first open, and the Tailwind CDN has already compiled them.
    this._render();
  }

  open() {
    if (!this._root.classList.contains("hidden")) return;
    this._opener = document.activeElement;
    this._root.classList.remove("hidden");
    this._root.classList.add("flex");
    this._input.value = "";
    this._render();
    // rAF so the box is laid out first; preventScroll because the host sits at
    // the end of <body> and the page would otherwise jump to it.
    requestAnimationFrame(() => this._input.focus({ preventScroll: true }));
  }

  close() {
    this._root.classList.add("hidden");
    this._root.classList.remove("flex");
    if (this._opener && typeof this._opener.focus === "function") this._opener.focus();
    this._opener = null;
  }

  // ── Keyboard inside the field ───────────────────────────────────
  _onFieldKey(e) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        this._move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        this._move(-1);
        break;
      case "Home":
        e.preventDefault();
        this._active = 0;
        this._paint();
        break;
      case "End":
        e.preventDefault();
        this._active = Math.max(0, this._results.length - 1);
        this._paint();
        break;
      case "Enter": {
        e.preventDefault();
        const row = this._list.querySelector(`[data-sp-index="${this._active}"]`);
        if (row && (row.tagName === "A" || row.hasAttribute("data-sp-egg"))) row.click();
        break;
      }
      case "Escape":
        e.preventDefault();
        this.close();
        break;
    }
  }

  // Picking the egg row closes the palette and drops another shower.
  _selectEgg() {
    this.close();
    window.GumaDonutEgg?.rain();
  }

  _move(step) {
    if (!this._results.length) return;
    const count = this._results.length;
    this._active = (this._active + step + count) % count;
    this._paint();
  }

  // ── Rendering ───────────────────────────────────────────────────
  _render() {
    const query = this._input.value.trim();
    const api = window.GumaSearch;

    // A trigger word answers with the egg's row alone (js/donut-egg.js).
    const egg = window.GumaDonutEgg ? window.GumaDonutEgg.onQuery(query) : null;
    this._results = egg ? [egg] : api ? api.search(query, query ? SP_MAX_RESULTS : 50) : [];
    this._active = 0;

    if (!this._results.length) {
      this._list.innerHTML = `<p class="guma-search-empty">Nothing matches &ldquo;${ghEscapeHtml(query)}&rdquo;.</p>`;
      return;
    }

    const tokens = api.tokenize(query);
    this._list.innerHTML = this._results.map((entry, index) => this._row(entry, index, tokens)).join("");
    // No scrolling on a fresh list: the first row is already at the top, and
    // scrollIntoView() would drag the page behind the dialog with it.
    this._paint(false);
  }

  _row(entry, index, tokens) {
    const egg = entry.status === "egg";
    const soon = !egg && (entry.status === "soon" || !entry.url);
    const tag = soon || egg ? "div" : "a";
    const href = soon || egg ? "" : ` href="${ghEscapeHtml(entry.url)}"`;

    const icon = entry.icon
      ? `<img src="${ghEscapeHtml(entry.icon)}" alt="" />`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" aria-hidden="true">
           <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
         </svg>`;

    const soonTag = soon ? ` <span class="text-[10px] font-bold uppercase tracking-widest">(Soon)</span>` : "";

    return `
      <${tag}${href} role="option" aria-selected="false" data-sp-index="${index}"${egg ? " data-sp-egg" : ""}
         class="guma-search-item${soon ? " guma-search-item-soon" : ""}${egg ? " guma-search-item-egg" : ""}">
        <span class="guma-search-icon">${icon}</span>
        <span class="min-w-0 flex-1">
          <span class="guma-search-title block">${this._mark(entry.title, tokens)}${soonTag}</span>
          <span class="guma-search-desc block">${ghEscapeHtml(entry.summary)}</span>
        </span>
        <span class="guma-search-cat">${ghEscapeHtml(entry.category)}</span>
      </${tag}>`;
  }

  // Highlights the matched fragments of a title. Ranges are found on the raw
  // text and every slice is escaped on its own, so a match can never cut an
  // HTML entity in half. The index is plain ASCII, hence the lowercase compare.
  _mark(text, tokens) {
    const lower = String(text).toLowerCase();
    const ranges = [];

    for (const token of tokens) {
      let from = 0;
      let at = lower.indexOf(token, from);
      while (at !== -1) {
        ranges.push([at, at + token.length]);
        from = at + token.length;
        at = lower.indexOf(token, from);
      }
    }
    if (!ranges.length) return ghEscapeHtml(text);

    ranges.sort((a, b) => a[0] - b[0]);

    let out = "";
    let cursor = 0;
    for (const [start, end] of ranges) {
      if (end <= cursor) continue; // fully inside an earlier match
      const from = Math.max(start, cursor);
      out += ghEscapeHtml(text.slice(cursor, from));
      out += `<mark class="guma-search-mark">${ghEscapeHtml(text.slice(from, end))}</mark>`;
      cursor = end;
    }
    return out + ghEscapeHtml(text.slice(cursor));
  }

  _paint(scroll = true) {
    this._list.querySelectorAll("[data-sp-index]").forEach((row) => {
      const isActive = Number(row.dataset.spIndex) === this._active;
      row.classList.toggle("is-active", isActive);
      row.setAttribute("aria-selected", isActive ? "true" : "false");
      if (isActive && scroll) this._reveal(row);
    });
  }

  // Scrolls the results list only. scrollIntoView() would walk up to the
  // document and move the page behind the dialog as a side effect.
  _reveal(row) {
    const list = this._list;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;

    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }
}
customElements.define("guma-search", GumaSearchPalette);

// Mounts the palette on first use and opens it.
function gumaOpenSearch() {
  if (!window.GumaSearch) return;
  let palette = document.querySelector("guma-search");
  if (!palette) {
    palette = document.createElement("guma-search");
    document.body.appendChild(palette);
  }
  palette.open();
}

// Global shortcuts: Ctrl/Cmd+K anywhere, "/" only outside a text field so it
// never eats a slash someone is typing into a report.
document.addEventListener("keydown", (e) => {
  const key = String(e.key || "").toLowerCase();
  const inField = e.target?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]');

  if ((e.metaKey || e.ctrlKey) && !e.altKey && key === "k") {
    e.preventDefault();
    gumaOpenSearch();
    return;
  }
  if (key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !inField) {
    e.preventDefault();
    gumaOpenSearch();
  }
});

// ── ABOUT THIS TOOL ("?" hint) ───────────────────────────────────
// Who uses a tool, when, where the result goes and what is in it. The text
// lives in the `about` field of js/search-index.js; this section only draws
// it (in Polish, see the schema there). A "?" button goes on every index
// tile and next to the page title of the tool's own page. Hovering or
// focusing it shows one shared <guma-about> hint next to it; a tap opens it
// on touch screens. The app is desktop first, so the hint is sized for a
// pointer and only kept usable on a phone.
const ABOUT_ROWS = [
  { key: "who", label: "Dla kogo?", icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
  { key: "when", label: "Kiedy?", icon: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' },
  { key: "where", label: "Gdzie można użyć?", icon: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>' },
];
const ABOUT_SHOW_DELAY = 150; // ms - sweeping the pointer across tiles must not flash hints
const ABOUT_HIDE_DELAY = 120; // ms - time to move the pointer from the "?" onto the hint
const ABOUT_GAP = 8; // px between the "?" and the hint
const ABOUT_EDGE = 16; // px kept free at the viewport edges

// Escapes index text for innerHTML - it is our own data, but an apostrophe
// or an ampersand must still come out as text.
function _aboutEsc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function _aboutSvg(paths, size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
               stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

class GumaAboutHint extends HTMLElement {
  connectedCallback() {
    this.id = "gumaAboutHint";
    this.setAttribute("role", "tooltip");
    this.lang = "pl"; // the hint text is Polish, the rest of the page English
    this.className = "guma-about-hint";
    this._anchor = null;
    this._timer = 0;

    // The pointer may cross over to the hint (to read or select text) without
    // it closing under it.
    this.addEventListener("pointerenter", () => clearTimeout(this._timer));
    this.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") this.hideSoon();
    });
    this._onDocKey = (e) => {
      if (e.key === "Escape" && this._anchor) this.hide();
    };
    // A tap anywhere else closes a hint opened by a tap.
    this._onDocDown = (e) => {
      if (this._anchor && !this.contains(e.target) && !this._anchor.contains(e.target)) this.hide();
    };
    // Fixed position goes stale on scroll, and following it is not worth it.
    this._onScroll = () => this._anchor && this.hide();
    document.addEventListener("keydown", this._onDocKey);
    document.addEventListener("pointerdown", this._onDocDown);
    window.addEventListener("scroll", this._onScroll, { passive: true });
    window.addEventListener("resize", this._onScroll);
  }

  disconnectedCallback() {
    document.removeEventListener("keydown", this._onDocKey);
    document.removeEventListener("pointerdown", this._onDocDown);
    window.removeEventListener("scroll", this._onScroll);
    window.removeEventListener("resize", this._onScroll);
  }

  _fill(entry) {
    const about = entry.about;
    const rows = ABOUT_ROWS.filter((row) => about[row.key])
      .map(
        (row) => `
        <div class="guma-about-row">
          <span class="guma-about-row-icon">${_aboutSvg(row.icon, 14)}</span>
          <div class="min-w-0">
            <p class="guma-about-label">${row.label}</p>
            <p class="guma-about-text">${_aboutEsc(about[row.key])}</p>
          </div>
        </div>`,
      )
      .join("");
    const items = (about.contains || []).map((item) => `<li>${_aboutEsc(item)}</li>`).join("");
    this.innerHTML = `
      <p class="guma-about-title">${_aboutEsc(entry.title)}</p>
      ${rows}
      ${items ? `<p class="guma-about-label mt-3">Co zawiera</p><ul class="guma-about-list">${items}</ul>` : ""}`;
  }

  // Below the "?" when it fits, else above; centred on it and clamped to the
  // viewport. Too tall for either side, it pins to the top and scrolls.
  _place(anchor) {
    const r = anchor.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    this.style.maxHeight = `${vh - 2 * ABOUT_EDGE}px`;
    const w = this.offsetWidth;
    const h = this.offsetHeight;
    const left = Math.min(Math.max(ABOUT_EDGE, r.left + r.width / 2 - w / 2), vw - ABOUT_EDGE - w);
    let top = r.bottom + ABOUT_GAP;
    if (top + h > vh - ABOUT_EDGE) top = r.top - ABOUT_GAP - h;
    if (top < ABOUT_EDGE) top = ABOUT_EDGE;
    this.style.left = `${Math.max(ABOUT_EDGE, left)}px`;
    this.style.top = `${top}px`;
  }

  /**
   * Shows the hint for one tool next to its "?" button.
   * @param {Object} entry GUMA_SEARCH_INDEX entry with an `about` field
   * @param {HTMLElement} anchor the "?" button
   */
  show(entry, anchor) {
    clearTimeout(this._timer);
    if (this._anchor === anchor) return;
    this._anchor?.removeAttribute("aria-describedby");
    this._anchor = anchor;
    this._fill(entry);
    this.scrollTop = 0;
    this._place(anchor);
    // Again once the frame is laid out: a class seen for the first time is
    // only compiled by the Tailwind CDN after this call returns.
    requestAnimationFrame(() => this._anchor === anchor && this._place(anchor));
    anchor.setAttribute("aria-describedby", this.id);
    this.classList.add("is-open");
  }

  hide() {
    clearTimeout(this._timer);
    this._anchor?.removeAttribute("aria-describedby");
    this._anchor = null;
    this.classList.remove("is-open");
  }

  hideSoon() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.hide(), ABOUT_HIDE_DELAY);
  }
}
customElements.define("guma-about", GumaAboutHint);

// The one shared hint. Mounted with the buttons and filled once while still
// hidden, so the Tailwind CDN has compiled its classes before the first
// hover measures it (same trick as the search palette).
function _aboutHint() {
  let hint = document.querySelector("guma-about");
  if (!hint) {
    hint = document.createElement("guma-about");
    document.body.appendChild(hint);
  }
  return hint;
}

/**
 * The "?" trigger. On a tile it sits inside the tile's link, so a click on it
 * must not reach the link and navigate away.
 * @param {Object} entry index entry with an `about` field
 * @param {string} variant "tile" (index card corner) or "title" (next to h1)
 */
function _aboutButton(entry, variant) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `guma-about-btn guma-about-btn-${variant}`;
  btn.setAttribute("aria-label", `O narzędziu: ${entry.title}`);
  btn.textContent = "?";

  let showTimer = 0;
  btn.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(showTimer);
    showTimer = setTimeout(() => _aboutHint().show(entry, btn), ABOUT_SHOW_DELAY);
  });
  btn.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(showTimer);
    document.querySelector("guma-about")?.hideSoon();
  });
  btn.addEventListener("focus", () => {
    if (btn.matches(":focus-visible")) _aboutHint().show(entry, btn);
  });
  btn.addEventListener("blur", () => document.querySelector("guma-about")?.hideSoon());
  // Touch has no hover, so a tap opens it; with a mouse it is already open.
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    clearTimeout(showTimer);
    _aboutHint().show(entry, btn);
  });
  return btn;
}

/**
 * Gives an index tile its "?", found by data-generator-key (= entry id).
 * Also called by js/guma-favorites.js for the copies in the Favorites row.
 * @param {HTMLElement} tile .guma-card[data-generator-key]
 */
function gumaAddTileAbout(tile) {
  const entry = (window.GUMA_SEARCH_INDEX || []).find((e) => e.about && e.id === tile.dataset.generatorKey);
  if (entry) tile.appendChild(_aboutButton(entry, "tile"));
}

// A tool page finds its own entry by file name, and gets the "?" after its
// h1 title.
(function wireAboutButtons() {
  const entries = (window.GUMA_SEARCH_INDEX || []).filter((entry) => entry.about);
  if (!entries.length) return;

  document.querySelectorAll(".guma-card[data-generator-key]").forEach(gumaAddTileAbout);

  const current = window.location.pathname.split("/").pop() || "index.html";
  const own = entries.find((e) => e.url === current);
  const title = document.querySelector("h1.guma-page-title");
  if (own && title) title.appendChild(_aboutButton(own, "title"));

  if (document.querySelector(".guma-about-btn")) _aboutHint()._fill(own || entries[0]);
})();

// ── Service worker (PWA install + offline) ────────────────────
// Every page loads this file, so the worker is registered app-wide.
// Skipped on file:// where service workers are unavailable.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((err) => {
      console.warn("[GUMA] service worker registration failed:", err);
    });
  });
}
