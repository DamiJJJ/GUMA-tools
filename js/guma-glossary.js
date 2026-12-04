// Field glossary: a one-line Polish explanation under a jargon field (DR No.,
// RD, Beat, Booking No. ...) while it is being filled in. Shown under the
// focused form input, and under the WYSIWYG editor on the document
// (js/canvas-edit.js asks for it when it opens an editor). Fields without an
// entry get nothing, so plain ones ("Full Name") stay quiet.
//
// Written in Polish like the "?" hints (see `about` in js/search-index.js):
// the explanation is Polish, the field itself keeps its English name.
//
// ── Data ────────────────────────────────────────────────────────────────────
//   GUMA_TERMS        term key -> explanation. One term serves every report
//                     that has the field (DR No. is on six of them).
//   GUMA_TERM_FIELDS  input id -> term key. A key matches the whole id, or
//                     its end after an underscore, longest key first - the
//                     same rule the report modules use for their field maps,
//                     so dynamic rows (uof_emp1_serial, ar_off_serial) are
//                     covered by one "serial" entry. camelCase ids (card
//                     generators) only match whole.
//
// Both are plain JSON, like GUMA_SEARCH_INDEX.

window.GUMA_TERMS = {
  // ── Case numbers ────────────────────────────────────────────────
  dr: "Główny numer sprawy w departamencie: rok i siedem cyfr (np. 26-0001234). Ten sam numer trafia na wszystkie dokumenty jednej sprawy.",
  fid: "Numer sprawy w Force Investigation Division, wydziale, który bada użycie broni przez oficerów.",
  inc: "Numer zdarzenia nadany w systemie dyspozytorskim przy zgłoszeniu. To osobny numer niż DR, raport da się odszukać po każdym z nich.",
  booking: "Numer nadawany przy przyjęciu do aresztu (booking: spisanie danych, zdjęcie, odciski palców).",
  ucr: "Kod przestępstwa w programie statystyk UCR (Uniform Crime Reporting), np. 121 to gwałt. Służy tylko do statystyk i wynika z opisu zdarzenia, nie z tytułu raportu.",
  crime_class: "CC, czyli Crime Class: klasa przestępstwa w programie UCR, wpisywana w nagłówku obok kodu UCR.",
  ncic: "Numer NCIC (National Crime Information Center) przypisany agencji, która sporządza raport. Np. szeryf hrabstwa Los Angeles wpisuje 1900.",
  connected: "Inne raporty powiązane ze sprawą, z ich rodzajem i numerami DR.",
  warrant: "Numer nakazu aresztowania wydanego przez sąd.",
  tape: "Numer nagrania rozmowy z tą osobą.",
  case_review: "Numer sprawy, pod którym departament przegląda ten pościg.",
  complaint_no: "Numer skargi na funkcjonariusza (CF, Complaint Form), jeśli przegląd pościgu skończył się skargą personalną.",
  supp_loss: "Czy ofiara dostała formularz 03.04.00 (Victim's Supplemental Property Loss Report), na którym może dopisać straty zauważone później.",
  category: "Kategoria sprawy nadawana przez przełożonego detektywów. Kategoria 1 to sprawy poważniejsze lub z większą szansą na wyjaśnienie.",
  res_bus: "Czy miejsce zdarzenia to dom (Res., residence) czy firma (Bus., business).",
  prop_marked: "Czy właściciel oznaczył swoje rzeczy własnym numerem (np. wygrawerowanym), co ułatwia ich odzyskanie.",

  // ── Places and areas ────────────────────────────────────────────
  rd: "Reporting District, czyli mały rejon w obrębie komisariatu, w którym doszło do zdarzenia (np. 0145).",
  area: "Komisariat, na którego terenie doszło do zdarzenia.",
  beat: "Rewir, który patroluje dana jednostka.",
  judicial: "Okręg sądowy, do którego trafi sprawa.",
  location_booked: "Areszt lub komisariat, do którego przewieziono zatrzymanego.",
  evidence_booked: "Miejsce, w którym zdeponowano zabezpieczone dowody.",
  premises: "Rodzaj miejsca zdarzenia, np. dom jednorodzinny, sklep, parking.",
  point_entry: "Którędy sprawca dostał się do środka, np. tylne drzwi, okno.",
  point_exit: "Którędy sprawca opuścił miejsce zdarzenia.",

  // ── People and units ────────────────────────────────────────────
  serial: "Stały numer służbowy w departamencie (inny niż numer odznaki).",
  badge: "Numer odznaki noszonej na mundurze.",
  division: "Jednostka, w której służy ta osoba, np. komisariat lub remiza.",
  detail: "Zespół lub sekcja, w której służą zatrzymujący oficerowie.",
  watch: "Zmiana, na której pracuje oficer, np. dzienna lub nocna.",
  assignment: "Przydział oficera, np. patrol, drogówka.",
  fto: "Field Training Officer, czyli doświadczony oficer, który szkoli i ocenia rekruta.",
  officer_id: "Numer służbowy oficera, który sporządził raport.",
  preparer: "Oficer, który sporządził raport.",
  reviewer: "Przełożony, który sprawdził i zatwierdził raport.",
  watch_commander: "Dowódca zmiany lub oficer dowodzący na miejscu zdarzenia.",
  invest_div: "Wydział dochodzeniowy, który prowadzi sprawę.",
  clerk: "Pracownik administracji, który zarejestrował raport.",
  shop: "Numer radiowozu.",
  air_unit: "Kryptonim śmigłowca, który dołączył do pościgu (np. Air 12).",
  debrief: "Przełożony, który omówił pościg z jednostkami po akcji.",

  // ── Arrest and court ────────────────────────────────────────────
  charge: "Główny zarzut, z którym osoba trafia do aresztu.",
  bail: "Kwota kaucji, po wpłaceniu której zatrzymany może wyjść na wolność do czasu rozprawy.",
  arraign: "Pierwsze stawiennictwo przed sądem, na którym odczytuje się zarzuty.",
  admonition: "Oficer, który odczytał zatrzymanemu jego prawa (prawa Mirandy).",
  hold_for: "Gdy pojazd zatrzymanego ma zostać zabezpieczony: wydział detektywów lub jednostka, dla której go zatrzymano.",
  rap_sheet: "Kartoteka karna zatrzymanego: wcześniejsze aresztowania i wyroki.",
  juvenile_petition: "Wniosek o skierowanie sprawy nieletniego do sądu dla nieletnich.",
  descent: "Pochodzenie etniczne opisywanej osoby (desc., descent).",
  phy_odd: "Znaki szczególne: blizny, tatuaże, sposób chodzenia, wady wymowy.",
  aka: "Pseudonim lub inne nazwisko, którego używa ta osoba.",

  // ── Investigation ───────────────────────────────────────────────
  mo: "Modus operandi, czyli charakterystyczny sposób działania sprawcy, np. wybita szyba, użyte narzędzie.",
  canvass: "Szukanie świadków i śladów w okolicy zdarzenia: kogo pytano i co znaleziono.",
  last_uof: "Rodzaj siły, który ostatecznie pozwolił obezwładnić podejrzanego.",
  srd: "Secondary Restraint Device, czyli dodatkowy środek przymusu poza kajdankami, np. pas krępujący nogi (hobble).",
  srd_time: "Jak długo podejrzany był unieruchomiony dodatkowym środkiem przymusu, np. pasem krępującym nogi.",

  // ── Traffic ─────────────────────────────────────────────────────
  tow_away: "Czy któryś z pojazdów został odholowany z miejsca kolizji.",
  state_hwy: "Czy kolizja miała miejsce na drodze stanowej (highway).",
  dispatch_notified: "Czy o kolizji powiadomiono dyspozytornię (tak / nie / nie dotyczy).",
  pcf: "Ulica lub droga, kierunek jazdy, ograniczenie prędkości i PCF (Primary Collision Factor), czyli główna przyczyna kolizji, np. nadmierna prędkość.",

  // ── Pursuit ─────────────────────────────────────────────────────
  vit_damage: "Opis szkód w mieniu spowodowanych przez techniki zatrzymania auta (wypchnięcie radiowozem, kolczatka).",

  // ── Probation ───────────────────────────────────────────────────
  remediation: "Ile minut poświęcono na dodatkowe szkolenie naprawcze i czego dotyczyło (np. 30 min - pisanie raportów).",

  // ── EMS ─────────────────────────────────────────────────────────
  pcr_no: "Numer karty pacjenta (Patient Care Report).",
  ems_response: "Numer wyjazdu nadany przez dyspozytornię medyczną.",
  ems_agency: "Numer identyfikacyjny agencji ratowniczej.",
  call_sign: "Kryptonim jednostki używany w radiu, np. Medic 7.",
  unit_vehicle: "Numer karetki.",
  station: "Numer remizy, z której wyjechała jednostka.",
  t_psap: "Kiedy centrum powiadamiania 911 (PSAP) odebrało zgłoszenie.",
  t_ems_notified: "Kiedy zgłoszenie trafiło do dyspozytora medycznego.",
  t_unit_notified: "Kiedy jednostka dostała wezwanie.",
  t_enroute: "Kiedy jednostka ruszyła na miejsce.",
  t_transfer_care: "Kiedy opiekę nad pacjentem przejął inny zespół ratowniczy.",
  t_transfer_dest: "Kiedy pacjenta przekazano personelowi szpitala.",
  t_back_service: "Kiedy jednostka wróciła do gotowości do kolejnego wezwania.",
  intercept: "Agencja, która przejęła pacjenta po drodze, np. zespół z paramedykiem.",
  location_type: "Rodzaj miejsca zdarzenia, np. dom, ulica, sklep.",
  fac_id: "Kod placówki służby zdrowia, jeśli zdarzenie miało miejsce w takiej placówce (np. w szpitalu lub domu opieki). W innym przypadku pole zostaje puste.",
  odo_begin: "Stan licznika karetki przy wyjeździe.",
  odo_arrive: "Stan licznika karetki na miejscu zdarzenia.",
  odo_dest: "Stan licznika karetki po dojechaniu do szpitala.",
  odo_end: "Stan licznika karetki po powrocie.",

  // ── Fire inspection ─────────────────────────────────────────────
  jurisdiction: "Rejon i zmiana inspektora.",
  responsible_party: "Osoba odpowiedzialna za budynek, np. właściciel lub zarządca.",
  occupancy: "Do czego służy budynek, np. sklep, restauracja, magazyn.",
  construction: "Rodzaj konstrukcji budynku, od którego zależą wymagania przeciwpożarowe.",
  bldg_sqft: "Liczba budynków i ich powierzchnia w stopach kwadratowych.",
  reinspection: "Termin ponownej kontroli, do którego trzeba usunąć naruszenia.",

  // ── Cards ───────────────────────────────────────────────────────
  pay_regular: "Roczna pensja podstawowa.",
  pay_overtime: "Roczne wynagrodzenie za nadgodziny.",
  pay_other: "Dodatki i premie w skali roku.",
  pay_health: "Roczna wartość ubezpieczenia zdrowotnego opłacanego przez pracodawcę.",
  pay_retirement: "Roczne składki emerytalne opłacane przez pracodawcę.",
  tdd: "Telefon tekstowy dla osób niesłyszących, standard na wizytówkach amerykańskich urzędów.",
  clearance: "Poziom dostępu do informacji niejawnych.",
  background: "Wynik sprawdzenia przeszłości kandydata przy przyjęciu do pracy.",
  bulletin_no: "Numer ogłoszenia nadany przez wydział.",
  tip_line: "Numer, pod który można anonimowo przekazać informacje.",
  elapsed: "Jak długo trwa nagranie w chwili tego kadru.",
  device_label: "Nazwa urządzenia widoczna na nagraniu.",
};

window.GUMA_TERM_FIELDS = {
  // Case numbers
  dr_no: "dr",
  fid_no: "fid",
  inc_no: "inc",
  incident_no: "inc",
  booking_no: "booking",
  bkg_no: "booking",
  s_bkg: "booking",
  ucr_code: "ucr",
  ncic: "ncic",
  connected_reports: "connected",
  connecting_rpts: "connected",
  s_connected: "connected",
  warrant_no: "warrant",
  wpWarrant: "warrant",
  tape: "tape",
  case_no: "case_review",
  cf: "complaint_no",
  cc_no: "crime_class",

  // Places and areas
  rd: "rd",
  rd_init: "rd",
  rd_term: "rd",
  reporting_district: "rd",
  area_occurrence: "area",
  occ_div: "area",
  officer_area: "division",
  off_div: "division",
  beat: "beat",
  judicial_district: "judicial",
  location_booked: "location_booked",
  loc_bkd: "location_booked",
  evid_loc: "evidence_booked",
  evid_given: "supp_loss",
  res_bus: "res_bus",
  prop_marked: "prop_marked",
  category: "category",
  premises: "premises",
  point_entry: "point_entry",
  point_exit: "point_exit",

  // People and units
  serial: "serial",
  badge: "badge",
  division: "division",
  ar_detail: "detail",
  watch: "watch",
  assignment: "assignment",
  fto_name: "fto",
  officer_id: "officer_id",
  preparer_name: "preparer",
  reviewer_name: "reviewer",
  wc_name: "watch_commander",
  invest_div: "invest_div",
  clerk: "clerk",
  shop: "shop",
  air_desig: "air_unit",
  debrief_name: "debrief",

  // Arrest and court
  booking_charge: "charge",
  s_charge: "charge",
  bail: "bail",
  wpBail: "bail",
  arraign_date: "arraign",
  arraign_time: "arraign",
  admon_name: "admonition",
  hold_for: "hold_for",
  rap_sheet: "rap_sheet",
  juv_petition: "juvenile_petition",
  descent: "descent",
  v_desc: "descent",
  s_desc: "descent",
  phy_odd: "phy_odd",
  aka: "aka",
  wpAka: "aka",

  // Investigation
  mo: "mo",
  canvass: "canvass",
  last_uof: "last_uof",
  srd_device: "srd",
  srd_time: "srd_time",

  // Traffic
  tow_away: "tow_away",
  state_hwy_rel: "state_hwy",
  dispatch_notified: "dispatch_notified",
  street_info: "pcf",

  // Pursuit
  vit_synopsis: "vit_damage",

  // Probation
  remediation: "remediation",

  // EMS
  pcr_report_no: "pcr_no",
  ems_response_no: "ems_response",
  ems_agcy: "ems_agency",
  unit_callsign: "call_sign",
  unit_vehicle: "unit_vehicle",
  station_no: "station",
  t_psap: "t_psap",
  t_ems_notified: "t_ems_notified",
  t_unit_notified: "t_unit_notified",
  t_enroute: "t_enroute",
  t_transfer_care: "t_transfer_care",
  t_transfer_dest: "t_transfer_dest",
  t_back_service: "t_back_service",
  intercept_agency: "intercept",
  location_type: "location_type",
  incident_fac_id: "fac_id",
  odo_begin: "odo_begin",
  odo_arrive: "odo_arrive",
  odo_dest: "odo_dest",
  odo_end: "odo_end",

  // Fire inspection
  jurisdiction: "jurisdiction",
  responsible_party: "responsible_party",
  occupancy_type: "occupancy",
  construction_type: "construction",
  bldg_sqft: "bldg_sqft",
  reinspection_date: "reinspection",

  // Cards and in-game tools
  payRegular: "pay_regular",
  payOvertime: "pay_overtime",
  payOther: "pay_other",
  payHealth: "pay_health",
  payRetirement: "pay_retirement",
  bcBadge: "badge",
  bcTdd: "tdd",
  pfBgClearance: "clearance",
  pfBgStatus: "background",
  wpBulletinNo: "bulletin_no",
  wpTipLine: "tip_line",
  bcamTimer: "elapsed",
  bcamDevice: "device_label",
};

// ── Hint under the field ────────────────────────────────────────────────────
(function () {
  const GAP = 4; // px between the field and the hint
  const EDGE = 8; // px kept free at the viewport edges

  let hint = null;
  let anchor = null; // element the hint sits under
  let source = null; // input that carries the term (gets aria-describedby)
  let raf = 0;

  // Longest key first, so "rd_init" wins over "rd" and "fto_name" over a
  // shorter suffix.
  const keys = Object.keys(window.GUMA_TERM_FIELDS).sort((a, b) => b.length - a.length);

  /**
   * Explanation for one input, or null when the field has none.
   * @param {Element} el form input (the source input for a WYSIWYG field)
   * @returns {string|null}
   */
  function textFor(el) {
    const id = el && el.id;
    if (!id) return null;
    const key = keys.find((k) => id === k || id.endsWith("_" + k));
    return key ? window.GUMA_TERMS[window.GUMA_TERM_FIELDS[key]] || null : null;
  }

  // Mounted at load and hidden, so the Tailwind CDN has compiled its classes
  // before the first focus measures it.
  function mount() {
    if (hint) return hint;
    hint = document.createElement("div");
    hint.id = "gumaTermHint";
    hint.className = "guma-term-hint";
    hint.setAttribute("role", "note");
    hint.lang = "pl";
    document.body.appendChild(hint);
    return hint;
  }

  /**
   * The part of the screen where `el` can actually be seen: the viewport
   * minus the sticky page header, cut down by every scrolling or clipping
   * ancestor. The WYSIWYG document scrolls inside its own box, so a field
   * can leave that box while still being inside the viewport.
   */
  function visibleArea(el) {
    const area = { top: 0, bottom: window.innerHeight, left: 0, right: document.documentElement.clientWidth };
    const header = document.querySelector("guma-header header");
    if (header && getComputedStyle(header).position === "sticky") {
      area.top = Math.max(area.top, header.getBoundingClientRect().bottom);
    }
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (!/auto|scroll|hidden|clip/.test(cs.overflowX + " " + cs.overflowY)) continue;
      const pr = p.getBoundingClientRect();
      area.top = Math.max(area.top, pr.top);
      area.bottom = Math.min(area.bottom, pr.bottom);
      area.left = Math.max(area.left, pr.left);
      area.right = Math.min(area.right, pr.right);
    }
    return area;
  }

  // Below the field, left-aligned with it; above when there is no room.
  function place() {
    if (!anchor || !hint) return;
    const r = anchor.getBoundingClientRect();
    const area = visibleArea(anchor);
    // A field scrolled out of sight (or detached) takes its hint with it.
    if (!r.width || r.bottom <= area.top || r.top >= area.bottom || r.right <= area.left || r.left >= area.right) {
      hint.classList.remove("is-open");
      return;
    }
    hint.classList.add("is-open");
    const vw = document.documentElement.clientWidth;
    const w = hint.offsetWidth;
    const h = hint.offsetHeight;
    let top = r.bottom + GAP;
    // Flip above only when that does not run under the header either.
    if (top + h > window.innerHeight - EDGE && r.top - GAP - h >= area.top) top = r.top - GAP - h;
    hint.style.left = `${Math.max(EDGE, Math.min(r.left, vw - EDGE - w))}px`;
    hint.style.top = `${Math.max(EDGE, top)}px`;
  }

  function placeSoon() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(place);
  }

  /**
   * Shows the explanation of `src` under `anchorEl`. No-op for a field
   * without one (and hides any hint left from the previous field).
   * @param {Element} anchorEl what the hint sits under (input or editor box)
   * @param {Element} [src] input carrying the id to look up, default anchorEl
   * @returns {boolean} whether a hint is shown
   */
  function show(anchorEl, src) {
    const text = textFor(src || anchorEl);
    hide();
    if (!text) return false;
    mount().textContent = text;
    anchor = anchorEl;
    source = src || anchorEl;
    source.setAttribute("aria-describedby", hint.id);
    place();
    placeSoon(); // again once a first-time class is compiled
    return true;
  }

  function hide() {
    cancelAnimationFrame(raf);
    if (source) source.removeAttribute("aria-describedby");
    anchor = source = null;
    hint?.classList.remove("is-open");
  }

  // Form inputs: show on focus, hide on blur. The WYSIWYG editor is driven by
  // js/canvas-edit.js instead - its own input has no id and is ignored here.
  document.addEventListener("focusin", (e) => {
    const el = e.target;
    if (el.matches?.("input, select, textarea") && !el.closest(".guma-ce-editor") && textFor(el)) show(el);
  });
  document.addEventListener("focusout", (e) => {
    if (e.target === anchor) hide();
  });
  window.addEventListener("scroll", () => anchor && placeSoon(), { passive: true, capture: true });
  window.addEventListener("resize", () => anchor && placeSoon());

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  window.GumaGlossary = { textFor, show, hide, reposition: placeSoon };
})();
