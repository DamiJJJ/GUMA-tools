// js/guma-favorites.js
// ── Favorite tools (index) ────────────────────────────────────
// Vanilla, no imports. Index only, loaded right after
// js/components.js (it reuses gumaAddTileAbout) and before
// js/animations.js (so the first copies join the tile stagger).
// Every tile gets a star next to its "?". A starred tool is copied
// into the Favorites row at the top of the page, in the order it was
// starred, and stays in its own category too. With nothing starred
// the row stays hidden and the page looks as it always did. The list
// lives in GumaProfile (profile.favorites), so it follows the user
// across tabs.

"use strict";

(function () {
  const section = document.getElementById("gumaFavoritesSection");
  const grid = document.getElementById("gumaFavoritesGrid");
  if (!section || !grid || !window.GumaProfile) return;

  // ── Config ───────────────────────────────────────────────────
  // lucide: star
  const STAR_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25"' +
    ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

  // Original tiles by generator key: the source of every copy.
  const sources = new Map();
  document.querySelectorAll(".guma-card[data-generator-key]").forEach((tile) => {
    sources.set(tile.dataset.generatorKey, tile);
  });
  if (!sources.size) return;

  // ── Storage ──────────────────────────────────────────────────
  // Starred keys that still have a tile, in the order they were starred.
  function _favorites(profile = window.GumaProfile.get()) {
    return profile.favorites.filter((key) => sources.has(key));
  }

  function _toggle(key) {
    window.GumaProfile.update((profile) => {
      const i = profile.favorites.indexOf(key);
      if (i === -1) profile.favorites.push(key);
      else profile.favorites.splice(i, 1);
    });
  }

  // ── Star button ──────────────────────────────────────────────
  function _title(key) {
    return sources.get(key).querySelector(".guma-card-title")?.textContent.trim() || key;
  }

  /** Syncs one star with the stored list (pressed state + label). */
  function _paintStar(btn, starred) {
    const verb = starred ? "Usuń z ulubionych" : "Dodaj do ulubionych";
    btn.setAttribute("aria-pressed", String(starred));
    btn.setAttribute("aria-label", `${verb}: ${_title(btn.dataset.favKey)}`);
    btn.title = verb;
  }

  // Sits inside the tile's link, so a click must not navigate away.
  function _starButton(key) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "guma-fav-btn";
    btn.dataset.favKey = key;
    btn.innerHTML = STAR_ICON;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      _toggle(key);
    });
    return btn;
  }

  // ── Favorites row ────────────────────────────────────────────
  /**
   * A fresh copy of a tile. Cloning drops listeners, so the "?" and the
   * star are built anew; Hot / New pills already on the original come
   * along, and the ones applied later find the copy by its key.
   */
  function _copy(key, animate) {
    const tile = sources.get(key).cloneNode(true);
    tile.querySelectorAll(".guma-about-btn, .guma-fav-btn").forEach((btn) => btn.remove());
    tile.style.animationDelay = "";
    tile.style.opacity = "";
    // The first render is played by js/animations.js with the rest of
    // the tiles; a star clicked later fades its copy in on its own.
    if (animate) tile.classList.add("is-playing");
    if (typeof gumaAddTileAbout === "function") gumaAddTileAbout(tile);
    tile.appendChild(_starButton(key));
    return tile;
  }

  /**
   * Brings the row in line with the stored list. Copies that stay are
   * left in place (moving a node would restart its fade-in); new ones
   * are appended, which is also their place in the starred order.
   * @param {string[]} favorites
   * @param {boolean} animate fade new copies in on their own
   */
  function _render(favorites, animate) {
    grid.querySelectorAll(":scope > .guma-card[data-generator-key]").forEach((tile) => {
      if (!favorites.includes(tile.dataset.generatorKey)) tile.remove();
    });
    favorites.forEach((key) => {
      if (!grid.querySelector(`:scope > [data-generator-key="${key}"]`)) grid.appendChild(_copy(key, animate));
    });
    section.hidden = !favorites.length;
    document.querySelectorAll(".guma-fav-btn").forEach((btn) => _paintStar(btn, favorites.includes(btn.dataset.favKey)));
  }

  // ── Init ─────────────────────────────────────────────────────
  sources.forEach((tile, key) => tile.appendChild(_starButton(key)));
  _render(_favorites(), false);
  window.GumaProfile.subscribe((profile) => _render(_favorites(profile), true));
})();
