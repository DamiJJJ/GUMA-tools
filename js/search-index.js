// Searchable index of every panel / generator in the app, plus the tiny
// matcher the command palette (<guma-search> in js/components.js) runs on it.
//
// This file is the single source of truth for "what tools exist". The nav
// dropdowns and the index.html tiles still carry their own markup, so when a
// generator is added or renamed it has to be added here too.
//
// ── Entry schema ────────────────────────────────────────────────────────────
//   id       stable key - the same value as data-generator-key (js/counters.js)
//   title    display name, worded exactly like the nav entry
//   url      page file relative to the site root, or null when unreleased
//   category group label shown as a chip in the results list
//   icon     assets/*.png shown next to the result, or null for a glyph
//   status   "available" | "soon"
//   summary  one sentence in Polish, mirrors the index.html tile description
//   aliases  other names people type for this tool - tool level only
//            (form fields and document wording are deliberately out of scope)
//   about    optional "?" hint (<guma-about> in js/components.js), shown on
//            the index tile and next to the page title. Written in Polish for
//            the community the app serves; tool, document, section and field
//            names stay in English, as they appear on the generated output:
//              who      who uses it (agencies / roles)
//              when     the situation it is made for
//              where    where the finished document goes
//              contains string[] - what goes into it, one line per item
//            Not searched - the matcher only reads the fields above.
//
// The shape is plain JSON on purpose: it can be dumped to a search-index.json
// and handed to an AI agent as a tool manifest, or embedded into a vector
// store, without touching the UI code. Keep it serialisable - no functions,
// no DOM references.
//
// Array order = the order shown for an empty query, so keep it in sync with
// the section order on index.html.

window.GUMA_SEARCH_INDEX = [
  // ── Card Generators ─────────────────────────────────────────────
  {
    id: "officer",
    title: "Officer Card Generator",
    url: "officer_generator.html",
    category: "Card Generators",
    icon: "assets/policeman.svg",
    status: "available",
    summary: "Generator karty oficera z danymi osobowymi, danymi frakcji, stopniami, wypłatami.",
    aliases: ["police card", "id card", "badge", "lspd", "lssd", "bcso", "sahp", "sadcr", "corrections"],
    about: {
      who: "Oficerów LSPD, LSSD, BCSO, SAHP, SADCR i każdej innej frakcji porządkowej.",
      when: "Gdy tworzysz nową postać do frakcji albo gdy postać awansowała lub zmieniła jednostkę.",
      where: "Na profilu postaci na Discordzie lub forum frakcji, w opisie historii postaci albo gdziekolwiek w grze.",
      contains: [
        "Karta postaci jako obrazek PNG z logo frakcji lub własnym",
        "Stopień, numer odznaki, numer służbowy, jednostka i rok przyjęcia",
        "Rysopis: wiek, płeć, pochodzenie, wzrost i waga",
        "Zarobki: pensja, nadgodziny, dodatki, ubezpieczenie i emerytura",
        "Zdjęcie postaci dopasowane do ramki",
      ],
    },
  },
  {
    id: "firefighter",
    title: "Firefighter Card Generator",
    url: "firefighter_generator.html",
    category: "Card Generators",
    icon: "assets/firefighter.svg",
    status: "available",
    summary: "Generator karty strażaka z danymi osobowymi, danymi frakcji, stopniami, wypłatami.",
    aliases: ["fire card", "paramedic card", "lsfd", "lscofd", "ems"],
    about: {
      who: "Strażaków i ratowników LSFD, LSCoFD lub każdej innej frakcji związanej z ratownictwem.",
      when: "Gdy tworzysz nową postać do frakcji albo gdy postać awansowała lub zmieniła jednostkę.",
      where: "Na profilu postaci na Discordzie lub forum frakcji, w opisie historii postaci albo gdziekolwiek w grze.",
      contains: [
        "Karta strażaka jako obrazek PNG z logo frakcji lub własnym",
        "Stopień, numer odznaki, numer służbowy, remiza i rok przyjęcia",
        "Rysopis: wiek, płeć, pochodzenie, wzrost i waga",
        "Zarobki: pensja, nadgodziny, dodatki, ubezpieczenie i emerytura",
        "Zdjęcie postaci dopasowane do ramki",
      ],
    },
  },
  {
    id: "business_card",
    title: "Business Card Generator",
    url: "business_card_generator.html",
    category: "Card Generators",
    icon: "assets/business_card.svg",
    status: "available",
    summary: "Generator wizytówek dla służb porządkowych, straży, cywilów i właścicieli biznesów.",
    aliases: ["contact card", "civilian card", "company card", "visit card"],
    about: {
      who: "Każdego, kto chce przygotować wizytówkę dla swojej postaci policjanta, detektywa, strażaka, prawnika czy właściciela biznesu.",
      when: "Zawsze, gdy postać chce zostawić komuś kontakt: na miejscu zdarzenia, na spotkaniu, evencie czy otwarciu biznesu.",
      where: "Wręczyć w grze, wrzucić na kanały frakcji lub biznesu na Discordzie, do ogłoszeń i profili na forum.",
      contains: [
        "Wizytówka PNG w jednym z dwóch układów",
        "Imię i nazwisko, tytuł, stopień i funkcja",
        "Telefon, komórka, telefon dla niesłyszących i e-mail",
        "Adres biura, posterunku lub firmy",
        "Nagłówek, motto i stopka z logo lub własną grafiką",
      ],
    },
  },
  {
    id: "personnel",
    title: "Personnel File Generator",
    url: "personnel_file_generator.html",
    category: "Card Generators",
    icon: "assets/file.png",
    status: "available",
    summary: "Generator oficjalnych akt osobowych pracownika z wyróżnieniami, karami dyscyplinarnymi, historią szkoleń i nie tylko.",
    aliases: ["employee file", "service record", "hr file", "personnel record"],
    about: {
      who: "Graczy chcących rozszerzyć historię swojej postaci.",
      when: "Gdy tworzysz nową postać do frakcji albo gdy postać awansowała lub zmieniła jednostkę lub gdy chcesz rozszerzyć jej historię.",
      where: "Na profilu postaci na Discordzie lub forum frakcji, w opisie historii postaci albo gdziekolwiek w grze.",
      contains: [
        "Poufne akta osobowe z nazwą agencji w nagłówku",
        "Dane osobowe, adres, status i poziom dostępu do informacji niejawnych",
        "Frekwencja: dni służby, spóźnienia i zwolnienia lekarskie",
        "Wynik sprawdzenia przeszłości przy przyjęciu",
        "Szkolenia, pochwały i kary dyscyplinarne",
        "Notatki o postaci",
      ],
    },
  },

  // ── Report Generators: Police ───────────────────────────────────
  {
    id: "firearm",
    title: "Firearm Discharge Report",
    url: "firearm_discharge.html",
    category: "Police Reports",
    icon: "assets/shooting.png",
    status: "available",
    summary: "Generator raportu z dochodzenia w sprawie oddania strzału przez funkcjonariusza.",
    aliases: ["ois", "officer involved shooting", "weapon discharge", "gun"],
    about: {
      who: "Sierżanta lub detektywa prowadzącego sprawę, na podstawie relacji funkcjonariuszy biorących udział w zdarzeniu.",
      when: "Po oddaniu strzału przez oficera: niezamierzony strzał (taktyczny lub nietaktyczny), strzał do zwierzęcia lub strzał ostrzegawczy.",
      where: "W przypadku śledztwa dot. użycia śmiercionośnej broni przez oficera. Notatkę można umieścić na Discordzie lub w MDT na serwerze.",
      contains: [
        "Raport na wzór formularza policji z Los Angeles",
        "Rodzaj zdarzenia: przypadkowy strzał, strzał do zwierzęcia lub ostrzegawczy",
        "Numery sprawy",
        "Data, godzina, miejsce i rejon zdarzenia",
        "Oficerowie zaangażowani, oficerowie świadkowie i świadkowie cywilni",
      ],
    },
  },
  {
    id: "traffic",
    title: "Traffic Collision Report",
    url: "traffic_collision_report.html",
    category: "Police Reports",
    icon: "assets/collision.png",
    status: "available",
    summary: "Generator raportu z kolizji drogowej.",
    aliases: ["crash", "accident", "car accident", "tc"],
    about: {
      who: "Oficerów patrolu lub drogówki obsługujących kolizję, zwykle LSPD, LSSD, BCSO lub SAHP.",
      when: "Po każdej kolizji drogowej, do której została zadysponowana jednostka.",
      where: "W MDT lub kanale do raportów na Discordzie, a na prośbę także dla uczestników i ubezpieczycieli.",
      contains: [
        "Raport na wzór formularza kalifornijskiej drogówki",
        "Numery raportu, rejon i data zdarzenia",
        "Miejsce kolizji: ulica, skrzyżowanie lub odległość od niego",
        "Okoliczności, liczba rannych i zabitych, holowanie",
        "Uczestnicy: kierowcy, piesi, rowerzyści i pojazdy",
        "Podpisy sporządzającego i sprawdzającego",
      ],
    },
  },
  {
    id: "arrest",
    title: "Arrest Report",
    url: "arrest_report.html",
    category: "Police Reports",
    icon: "assets/arrest.png",
    status: "available",
    summary: "Generator raportu z zatrzymania i formularzy bookingu.",
    aliases: ["booking", "custody", "charges", "detention"],
    about: {
      who: "Oficera lub oficerów dokonujący aresztowania, w dowolnej frakcji porządkowej.",
      when: "Za każdym razem, gdy osoba zostaje aresztowana i przeprowadzany jest jej booking, zanim sprawa trafi do sądu lub prokuratora.",
      where: "W MDT lub na kanale aresztowań / bookingu na Discordzie, również do akt sprawy i dokumentów sądowych.",
      contains: [
        "Raport na wzór formularza aresztowania policji z Los Angeles",
        "Numery aresztu, sprawy i zgłoszenia",
        "Dane zatrzymanego: nazwisko, płeć, data urodzenia, adres i telefon",
        "Data, godzina i miejsce zatrzymania oraz areszt, do którego trafił",
        "Główny zarzut",
        "Oficerowie dokonujący zatrzymania",
      ],
    },
  },
  {
    id: "investigative",
    title: "Investigative Report",
    url: "investigative_report.html",
    category: "Police Reports",
    icon: "assets/investigation.png",
    status: "available",
    summary: "Generator dwustronicowego raportu z dochodzenia, łączącego sekcje przestępstwa, dowodów i zatrzymania.",
    aliases: ["investigation", "detective", "crime report", "evidence"],
    about: {
      who: "Detektywów i oficerów prowadzących dochodzenie w sprawie karnej, od włamania po zabójstwo.",
      when: "Gdy przestępstwo wymaga pełnego dochodzenia: ofiara, podejrzani, dowody i ewentualne zatrzymanie w jednym dokumencie.",
      where: "Do akt sprawy w MDT lub na kanałach dot. śledztw na Discordzie, a potem również w paczce do prokuratury czy jako dowód w sądzie.",
      contains: [
        "Dwie strony: przestępstwo z dowodami oraz zatrzymanie",
        "Rodzaj przestępstwa i numery sprawy",
        "Ocena, czy sprawa ma szansę na wyjaśnienie",
        "Ofiara, sposób działania sprawcy, podejrzani i ich pojazd",
        "Spis dowodów i opis zdarzenia",
        "Zatrzymany, zarzuty, pouczenie o prawach i sąd",
        "Podpisy zatwierdzających",
      ],
    },
  },
  {
    id: "evaluation",
    title: "Probationary Evaluation",
    url: "probationary_evaluation.html",
    category: "Police Reports",
    icon: "assets/evaluation.svg",
    status: "available",
    summary: "Generator cotygodniowej oceny funkcjonariusza na okresie próbnym, wystawianej przez jego Field Training Officera.",
    aliases: ["fto", "probation", "recruit", "rookie", "training", "ppo", "weekly evaluation"],
    about: {
      who: "FTO i sierżantów oceniających rekrutów po okresie próbnym.",
      when: "Przeprowadzając egzamin kwalifikujący danego oficera lub robiąc cotygodniowe sprawdzenie.",
      where: "W MDT, na forum lub na Discordzie w kanałach dot. szkoleń i egzaminów dla rekrutów.",
      contains: [
        "Cotygodniowy arkusz oceny oficera na okresie próbnym",
        "Dane oficera, zmiana i okres oceny",
        "Oceny w skali 1-4: wygląd, postawa, wiedza, praca w terenie i kontakt z ludźmi",
        "Podsumowanie tygodnia",
        "Czas i temat dodatkowego szkolenia",
        "Podpisy opiekuna szkoleniowego, oficera i przełożonych",
      ],
    },
  },
  {
    id: "pursuit",
    title: "Vehicle Pursuit Report",
    url: "vehicle_pursuit_report.html",
    category: "Police Reports",
    icon: "assets/pursuit.svg",
    status: "available",
    summary: "Generator raportu z pościgu z przeglądem klasyfikacji jednostek i potwierdzeniami ustaleń (Findings Receipt).",
    aliases: ["pursuit", "chase", "vpr", "pit", "tdd", "spike strip", "air unit", "findings receipt"],
    about: {
      who: "Jednostek prowadzących pościg lub nadzorujących go przełożonych, z udziałem wszystkich jednostek, które w nim uczestniczyły.",
      when: "Po każdym pościgu, niezależnie od tego, jak się skończył: zatrzymaniem, zgubieniem podejrzanego, kolizją czy terminacją.",
      where: "Do przeglądu pościgów w departamencie, w MDT lub na kanale na Discordzie czy forum.",
      contains: [
        "Pakiet dokumentów z pościgu, każdą stronę dodajesz lub pomijasz",
        "Czas, dystans, prędkości, miejsce, kolizje i ranni",
        "Sposób zatrzymania auta: wypchnięcie radiowozem, kolczatka, śmigłowiec",
        "Jednostki biorące udział, pojazd podejrzanego i zarzut",
        "Ocena udziału każdej jednostki przez przełożonych",
        "Potwierdzenie zapoznania się z wynikami, omówienie i podpisy",
      ],
    },
  },
  {
    id: "uof",
    title: "Use of Force Report",
    url: "use_of_force_report.html",
    category: "Police Reports",
    icon: "assets/use_of_force.svg",
    status: "available",
    summary: "Generator trzystronicowego raportu z niekategorycznego użycia siły z diagramem ciała przód / tył do trafień z TASERA i beanbaga.",
    aliases: ["uof", "ncuof", "use of force", "force", "taser", "beanbag", "less lethal", "pepper spray", "oc spray", "body diagram"],
    about: {
      who: "Oficera, który użył siły nieśmiercionośnej oraz przełożonego badającego zdarzenie w dowolnej frakcji porządkowej.",
      when: "Po użyciu siły nieśmiercionośnej, czyli: obezwładnienia, TASER-a, beanbag-a, gazu pieprzowego lub innych środków nieśmiercionośnych.",
      where: "W przypadku śledztwa dot. użycia nieśmiercionośnej siły przez oficera. Notatkę można umieścić na Discordzie lub w MDT na serwerze.",
      contains: [
        "Trzy strony raportu z użycia siły bez broni palnej",
        "Strona 1: zdarzenie, podejrzany, oficerowie i świadkowie",
        "Strona 2: rodzaj użytej siły i diagram ciała z zaznaczonymi trafieniami",
        "Strona 3: opis zdarzenia i dochodzenie przełożonego",
      ],
    },
  },

  // ── Report Generators: Fire / Medical ───────────────────────────
  {
    id: "pcr",
    title: "Pre-Hospital Care Report",
    url: "prehospital_care_report.html",
    category: "Fire / Medical",
    icon: "assets/hospital.png",
    status: "available",
    summary: "Generator raportu z medycznych działań ratowniczych (EMS) przed przyjęciem do szpitala.",
    aliases: ["pcr", "ems report", "medical report", "patient care", "ambulance"],
    about: {
      who: "Ratowników medycznych LSFD, LSCoFD lub prywatnej firmy ambulansowej.",
      when: "Przy każdym wyjeździe zespołu, niezależnie od tego, czy pacjent jest transportowany, opatrzony na miejscu, czy odmawia pomocy.",
      where: "Przekazać w szpitalu razem z pacjentem i złożyć na kanale raportów EMS departamentu lub w MDT.",
      contains: [
        "Karta wyjazdu zespołu ratownictwa medycznego",
        "Numery raportu, jednostka, karetka i remiza",
        "Poziom opieki: podstawowy lub zaawansowany",
        "Rodzaj zgłoszenia, dojazd, opóźnienia i transport",
        "Czasy od zgłoszenia 911 do powrotu do gotowości",
        "Wynik interwencji, miejsce zdarzenia i stan licznika karetki",
      ],
    },
  },
  {
    id: "fire_inspection",
    title: "Fire Code Inspection Report",
    url: "fire_code_inspection_report.html",
    category: "Fire / Medical",
    icon: "assets/extinguisher.png",
    status: "available",
    summary: "Generator oficjalnego raportu z kontroli przeciwpożarowej z listą naruszeń, terminem ponownej kontroli i podpisem inspektora.",
    aliases: ["fire code", "inspection", "fire marshal", "fire prevention", "violation notice", "code enforcement", "lscofd", "lsfd"],
    about: {
      who: "Inspektorów przeciwpożarowych i funkcjonariuszy prewencji LSFD lub LSCoFD.",
      when: "Podczas rutynowej lub interwencyjnej (po skardze) kontroli przepisów przeciwpożarowych w firmie lub budynku.",
      where:
        "W grze - przekazać właścicielowi, sądowi czy innej instytucji oraz zachować w MDT lub na Discordzie w przypadku prowadzenia księgi kontroli przeciwpożarowych.",
      contains: [
        "Zawiadomienie z kontroli przeciwpożarowej",
        "Firma, adres, osoba odpowiedzialna i telefony",
        "Przeznaczenie i konstrukcja budynku, powierzchnia",
        "Lista naruszeń: ewakuacja, czujniki dymu, elektryka, gaśnice i inne",
        "Termin ponownej kontroli",
        "Dane i podpis inspektora",
      ],
    },
  },

  // ── In-Game Generators ──────────────────────────────────────────
  {
    id: "wanted",
    title: "Wanted Poster",
    url: "wanted_poster.html",
    category: "In-Game Generators",
    icon: "assets/wanted.svg",
    status: "available",
    summary: "Generator plakatów Wanted, BOLO i zaginionych osób w układzie biuletynu lub klasycznej ulotki, gotowych na tablice w grze i Discorda.",
    aliases: ["wanted", "poszukiwany", "list gończy", "bolo", "person of interest", "missing person", "most wanted", "fugitive", "bulletin", "flyer"],
    about: {
      who: "Detektywów, oficerów i rzeczników prasowych dowolnej frakcji porządkowej, albo bliskich szukających zaginionej osoby.",
      when: "Gdy za podejrzanym wystawiono nakaz, trzeba zidentyfikować osobę, której szuka policja, albo ktoś zaginął.",
      where: "Na tablicach w grze i na posterunkach, na publicznym Discordzie lub forum departamentu i w mediach społecznościowych w grze.",
      contains: [
        "Plakat w układzie biuletynu lub klasycznej ulotki",
        "Poszukiwany lub zaginiony, z własnym nagłówkiem",
        "Numery ogłoszenia, sprawy i nakazu",
        "Zdjęcie, pseudonim i rysopis",
        "Gdzie i kiedy ostatnio widziany, w co ubrany, jakim autem",
        "Za co poszukiwany, kaucja, nagroda i numer do zgłoszeń",
        "Pieczątka po zamknięciu sprawy, np. ujęty lub odnaleziony",
      ],
    },
  },
  {
    id: "bolo",
    title: "BOLO Status Board",
    url: "bolo_status_board.html",
    category: "In-Game Generators",
    icon: "assets/bolo.svg",
    status: "available",
    summary:
      "Generator tablicy BOLO na odprawę z maksymalnie 14 osobami: zdjęcia, SSN, data urodzenia, powód, czerwone oznaczenia i przekreślenie zatrzymanych.",
    aliases: ["bolo", "be on the lookout", "roll call", "briefing", "odprawa", "lookout board", "suspects", "mugshot board"],
    about: {
      who: "Dowódców zmian, sierżantów i detektywów prowadzących odprawy.",
      when: "Na odprawie (roll-call) przed zmianą, żeby pokazać wszystkie osoby, na które patrol ma zwracać uwagę.",
      where: "Pokazywana na odprawie w grze, w formie screena na telewizorze lub tablicy, wrzucana na kanał odpraw lub BOLO departamentu.",
      contains: [
        "Tablica osób poszukiwanych do pokazania na odprawie",
        "Do 14 osób ze zdjęciem, numerem ubezpieczenia, datą urodzenia i powodem",
        "Czerwone etykiety, np. uzbrojony i niebezpieczny",
        "Przekreślenie osób już zatrzymanych",
        "Nagłówek, data, logo i cytat na zakończenie",
      ],
    },
  },
  {
    id: "chardesc",
    title: "Character Description",
    url: "character_description.html",
    category: "In-Game Generators",
    icon: "assets/character.svg",
    status: "available",
    summary: "Generator /description postaci z kodami kolorów i stylów FiveM, podglądem na żywo na manekinie i gotową komendą do skopiowania.",
    aliases: ["description", "desc", "opis", "fivem description", "text formatting", "character card", "rp description"],
    about: {
      who: "Każdego gracza FiveM, cywila czy członka frakcji.",
      when: "Przy tworzeniu postaci albo gdy zmienia się jej wygląd: nowe ubranie, rana, tatuaż, mundur, zapach.",
      where: "Wklejany na czat w grze jako komenda /description, żeby inni gracze mogli go przeczytać w trakcie gry.",
      contains: [
        "Edytor opisu postaci do komendy /description",
        "Kolory i pogrubienia wybierane z listy",
        "Podgląd na żywo na manekinie postaci",
        "Gotowa komenda do skopiowania jednym kliknięciem",
      ],
    },
  },

  // ── Image Tools ─────────────────────────────────────────────────
  {
    id: "bodycam",
    title: "Bodycam Overlay",
    url: "bodycam_overlay.html",
    category: "Image Tools",
    icon: "assets/bodycam.png",
    status: "available",
    summary: "Generator nakładki kamery nasobnej na screena z gry: znacznik czasu, logo agencji, licznik REC i efekty obrazu jak z prawdziwej kamery.",
    aliases: ["bwc", "body worn camera", "hud", "screenshot overlay", "axon"],
    about: {
      who: "Funkcjonariuszy i graczy, którzy wrzucają screeny ze scen jako dowód albo do opowiedzenia historii lub pokazania klimatycznego screena.",
      when: "Gdy screen ma wyglądać jak nagranie z kamery nasobnej: dowód w raporcie, relacja ze sceny, post w mediach społecznościowych.",
      where: "W raportach i aktach spraw albo wrzucić na Discorda departamentu czy serwera, na forum i do mediów społecznościowych.",
      contains: [
        "Nakładka, dzięki której screen wygląda jak nagranie z kamery na mundurze",
        "Data, godzina i czas nagrania",
        "Logo kamery i agencji, numer oficera",
        "Wskaźnik nagrywania i bateria, przesuwane na obrazie",
        "Efekty obrazu jak z prawdziwej kamery",
      ],
    },
  },

  // ── Pages ───────────────────────────────────────────────────────
  {
    id: "home",
    title: "Home",
    url: "index.html",
    category: "Pages",
    icon: "assets/logo_short.png",
    status: "available",
    summary: "Wszystkie generatory kart, raportów i narzędzia do obrazów w jednym miejscu.",
    aliases: ["index", "start", "main page", "dashboard"],
  },
  {
    id: "about",
    title: "About",
    url: "about.html",
    category: "Pages",
    icon: null,
    status: "available",
    summary: "Czym jest GUMA Tools, kto je tworzy i jak się skontaktować.",
    aliases: ["contact", "author", "changelog", "info"],
  },
];

// ── Matcher ───────────────────────────────────────────────────────
// Small enough to stay honest: a dozen entries never need a fuzzy library,
// and an exact-substring match keeps the results predictable.
(function () {
  // Diacritics are stripped so a query typed on a Polish keyboard still
  // matches the English index.
  const normalize = (value) =>
    String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  // A hit in the title outranks the same hit in the summary.
  const FIELD_WEIGHTS = { title: 100, aliases: 70, category: 45, summary: 25 };

  // Where inside the field the hit landed: field start > word start > mid-word.
  const positionScore = (haystack, token) => {
    const at = haystack.indexOf(token);
    if (at < 0) return 0;
    if (at === 0) return 1;
    return /[\s/(-]/.test(haystack[at - 1]) ? 0.8 : 0.4;
  };

  // Normalised haystacks, built once per entry and cached on it.
  const haystacks = (entry) => {
    if (!entry._hay) {
      entry._hay = {
        title: normalize(entry.title),
        aliases: normalize((entry.aliases || []).join(" | ")),
        category: normalize(entry.category),
        summary: normalize(entry.summary),
      };
    }
    return entry._hay;
  };

  const tokenize = (query) => normalize(query).split(/\s+/).filter(Boolean);

  // Every token has to hit at least one field (AND), so "arrest report" does
  // not drag in every other report. The score is the sum of each token's best
  // field hit, which keeps title matches on top.
  const scoreEntry = (entry, tokens) => {
    const hay = haystacks(entry);
    let total = 0;

    for (const token of tokens) {
      let best = 0;
      for (const field in FIELD_WEIGHTS) {
        best = Math.max(best, FIELD_WEIGHTS[field] * positionScore(hay[field], token));
      }
      if (!best) return 0;
      total += best;
    }

    // Unreleased tools stay findable but never outrank a working one.
    return entry.status === "soon" ? total * 0.5 : total;
  };

  /**
   * Search the tool index.
   * @param {string} query   raw user input; empty returns the whole index
   * @param {number} [limit] max results
   * @returns {Array<Object>} matching entries, best first
   */
  const search = (query, limit = 20) => {
    const tokens = tokenize(query);
    const entries = window.GUMA_SEARCH_INDEX || [];
    if (!tokens.length) return entries.slice(0, limit);

    return entries
      .map((entry, index) => ({ entry, index, score: scoreEntry(entry, tokens) }))
      .filter((hit) => hit.score > 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, limit)
      .map((hit) => hit.entry);
  };

  window.GumaSearch = { search, tokenize, normalize };
})();
