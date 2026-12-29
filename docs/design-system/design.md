# DoRoboty.ai — dokumentacja komponentów · v1

**Status:** wersja do oceny. **Data analizy:** 2026-12-22. **Zakres:** listing ofert i strona oferty (demo kursowe AI Product Heroes 3.0; firmy i oferty są wymyślone).

## Materiały źródłowe i pokrycie

| ID | Materiał | Co z niego wzięto |
| --- | --- | --- |
| S1 | `reference-implementation/src/listing.src.html` (buduje `oferty-listing.html`) | CSS i markup listingu: nawigacja, wyszukiwarka, filtry, pas „Wyróżnione”, wiersz, paginacja, stan pusty, okno |
| S2 | `reference-implementation/src/oferta.src.html` (buduje `oferta.html`) | CSS i markup strony oferty: okruszki, nagłówek, treść, panel faktów, karta firmy, podobne oferty, „nie znaleziono” |
| S3 | `reference-implementation/src/offers-data.js` | Model oferty, kategorie, siatki robotów, 24 oferty testowe |
| S4 | Zrzuty z podglądu panelu (743 px, **zastępcze fonty systemowe**, tylko pierwszy ekran) | Kontrola układu: listing w kilku stanach, oferta z długim tytułem, bez opisu, „nie znaleziono”, dół strony |
| S5 | Obliczenia kontrastu (WCAG, wzór luminancji względnej) z wartości hex z S1/S2 | Tabela w sekcji Dostępność |

**Charakter źródeł.** Dokumentacja opisuje **prototyp w kodzie**, a nie produkt. Wartości z CSS są dokładne dla prototypu, ale nie dowodzą, że istnieje biblioteka komponentów ani publiczne API. Nazwy komponentów i właściwości to **nazwy robocze** (z klas CSS lub moje).

**Pokrycie.** 2 strony, 14 rodzin komponentów, 3 kategorie ofert. Nie obejmuje: strony głównej kandydata, panelu pracodawcy, formularza aplikowania, profilu firmy, trybu jasnego (nie istnieje w materiałach). Nie sprawdzano: układu ≥ 900 px w podglądzie, hover/focus w przeglądarce, czytnika ekranu.

### Legenda oznaczeń

- **[K]** potwierdzone w kodzie prototypu (dokładna wartość z S1/S2/S3)
- **[S]** szacunek lub obliczenie pochodne (np. wysokość z paddingu i interlinii)
- **[R]** rekomendacja (propozycja, nie istniejąca zasada zespołu)
- **[?]** do potwierdzenia (brak danych lub konflikt)
- **[T]** do testu we wdrożeniu

### Indeks rodzin

| # | Rodzina | Przeznaczenie | Źródło |
| --- | --- | --- | --- |
| 0 | Fundament: tokeny, typografia, układ | wspólne wartości | S1, S2 |
| 1 | Nawigacja górna | marka, linki, CTA | S1, S2 |
| 2 | Przycisk | akcja główna i drugorzędna | S1, S2 |
| 3 | Znacznik (pill) i chip | status, kategoria, umiejętność | S1, S2 |
| 4 | Pole wyszukiwania | szukanie ofert | S1 |
| 5 | Filtr kategorii | zawężanie listy | S1 |
| 6 | Pas „Wyróżnione” i panel oferty | promowane oferty | S1 |
| 7 | Wiersz oferty | oferta na liście i w „podobnych” | S1, S2 |
| 8 | Robot i awatar | ilustracja kategorii | S3, S1, S2 |
| 9 | Paginacja | przechodzenie po wynikach | S1 |
| 10 | Stan pusty i „nie znaleziono” | brak wyników / brak oferty | S1, S2 |
| 11 | Okno (dialog) | profil kandydata (demo) | S1 |
| 12 | Panel faktów, status i karta firmy | fakty o ofercie, CTA | S2 |
| 13 | Okruszki i nagłówek oferty | orientacja i tytuł | S2 |
| 14 | Sekcja treści oferty i lista punktowana | opis roli | S2 |

---

## 0. Fundament

### Tokeny

Nazwy poniżej to **nazwy z kodu [K]**. Prototyp zadeklarował je jako zmienne CSS `--dr-*`.

| Rola | Token | Wartość | Uwagi |
| --- | --- | --- | --- |
| Tło strony | `--dr-bg` | `#1C1F24` | grafit; nigdy czerń. Na tle siatka kropek: `radial-gradient(rgba(166,173,184,.10) 1.2px, transparent 1.5px)`, rozmiar 28 px [K] |
| Tło pomocnicze | `--dr-bg-2` | `#22262C` | zadeklarowane, w S1/S2 nieużyte [K] |
| Powierzchnia (karta) | `--dr-surface` | `#2A2F37` | |
| Powierzchnia podniesiona (hover) | `--dr-surface-2` | `#30363F` | |
| Linia / obrys | `--dr-line` | `#3A404A` | `--dr-border: 1px solid var(--dr-line)` |
| Tekst główny | `--dr-text` | `#EDEAE3` | ciepła biel |
| Tekst pomocniczy | `--dr-muted` | `#A2A8B1` | |
| Akcent (jedyny kolor interfejsu) | `--dr-accent` | `#FFC72C` | hover `--dr-accent-hover` `#FFD45C`; tło miękkie `--dr-accent-soft` `rgba(255,199,44,.14)`; tekst na akcencie `--dr-on-accent` `#1C1F24` |
| Błąd | `--dr-error` | `#FF8A6B` | tylko w S1; **ta sama wartość co kolor Apply** (kolizja, sekcja 8) |
| Kategorie | `--dr-cat-build` / `-apply` / `-lead` | `#7CC8FF` / `#FF8A6B` / `#6EE0B0` | tylko w S1; S2 bierze kolory z danych (`CAT[x].c`) [K] |
| Promienie | `--dr-radius-card` / `-panel` / `-dialog` / `-chip` / `-pill` | 14 / 10 / 18 / 6 / 999 px | `-panel` tylko w S1 |
| Odstępy | `--dr-gutter` 16 px, `--dr-card-padding` 16 px, `--dr-gap-rows` 10 px, `--dr-gap-strip` 8 px, `--dr-nav-h` 68 px | | `--dr-gap-*` tylko w S1 |
| Focus | `--dr-focus` `2px solid var(--dr-accent)`, `--dr-focus-offset` 3 px | | globalnie `:focus-visible` [K] |
| Easing | `--dr-ease` | `cubic-bezier(.2,.7,.2,1)` | |

**Wartości zapisane na sztywno, bez tokenu [K]:** `#cfd2d8` (tekst drugorzędny w opisach, listach), `#4a515c` (obrys wiersza przy hover), `rgba(28,31,36,.78)` (tło chipa), `rgba(28,31,36,.88)` (tło nawigacji). **[R]** nazwać je (np. `--dr-text-2`, `--dr-line-hover`, `--dr-chip-bg`, `--dr-nav-bg`), żeby oba pliki nie rozjeżdżały się.

**Różnica między S1 i S2 [K]:** S2 deklaruje węższy zestaw tokenów (bez `--dr-error`, `--dr-cat-*`, `-panel`, `--dr-gap-*`). Dla listingu i oferty te same role mają więc dwie definicje.

### Typografia

Fonty: **Inter** (400/500/600/700; zmiana 2026-12-28, wcześniej Space Grotesk) i **JetBrains Mono** (400/500), ładowane z Google Fonts [K]. Zapasowe: `system-ui…` i `ui-monospace…`. **[T]** zrzuty S4 pokazują zapasowe fonty, więc proporcje tekstu w docelowym kroju nie były oglądane.

| Rola | Font | Rozmiar | Waga | Interlinia | Tracking | Uwagi |
| --- | --- | --- | --- | --- | --- | --- |
| Tekst bazowy | Sans | 17 px | 400 | 1.6 | — | `body` [K] |
| H1 listingu | Sans | `clamp(30px, 5vw, 52px)` | 700 | 1.1 | −.02em | akcent: `<em>` w kolorze akcentu |
| H1 oferty | Sans | `clamp(28px, 4.4vw, 44px)` | 700 | 1.1 | −.02em | zawija się, nie maleje |
| H2 treści oferty / „Podobne” | Sans | 1.35rem | 700 | 1.1 | −.02em | |
| Nagłówek sekcji listingu (`h2.mono`) | Mono | 11.5 px | 500 | 1.4 | .08em | WERSALIKI, kolor akcentu |
| Etykieta mono (`.mono`, kicker) | Mono | 11.5 px | 500 | 1.4 | .08em | WERSALIKI |
| Tytuł oferty w wierszu | Sans | 17 px | 700 | 1.1 | −.02em | |
| Tytuł oferty w panelu | Sans | 19 px | 700 | 1.1 | −.02em | |
| Opis oferty (wiersz / panel) | Sans | 14 px / 13.5 px | 400 | dziedziczona (1.6) | — | `#cfd2d8` |
| Meta (firma · miasto · tryb · poziom) | Sans | 13.5 px / 13 px | 400 | | | `--dr-muted` |
| Lead oferty | Sans | 1.1rem | 400 | | | maks. 62ch |
| Tekst treści / punkty | Sans | 17 px | 400 | | | `#cfd2d8`, maks. 62ch |
| Pill | Mono | 10.5 px | 500 | 1.5 | .08em | WERSALIKI |
| Chip | Sans | 12 px (13 px w sekcji „Umiejętności”) | 400 | | | |
| Przycisk | Sans | 1rem (`--sm` .9rem) | 600 | 1.1 | — | |
| Filtr | Sans | .95rem | 500 (wybrany 600) | | | licznik: Mono .72rem |
| Dt w panelu faktów | Mono | 11 px | 500 | | .08em | WERSALIKI, `--dr-muted` |

Brak limitów znaków w materiałach **[?]**. Obsługa długiego tytułu jest pokazana: zawijanie bez zmniejszania czcionki (S4, oferta nr 10).

### Układ

- Kontener `.wrap`: maks. **1160 px**, margines boczny 16 px [K].
- Oferta: siatka `minmax(0,1fr) 340px`, odstęp 28 px; poniżej **900 px** jedna kolumna [K, media query na oknie].
- Pas „Wyróżnione”: 3 kolumny; poniżej **860 px** jedna [K, media query na oknie].
- Wiersz oferty: zmiana układu wg **szerokości kontenera** (container query, próg 480 px) [K].
- Nawigacja: linki znikają poniżej 640 px [K].
- Progi 380 / 560 / 640 / 860 / 900 px są jawnie w kodzie [K]; **[?]** nie ma udokumentowanego zestawu breakpointów, to wartości lokalne.

---

## 1. Nawigacja górna

**Przeznaczenie i wybór.** Stały pasek z marką, dwoma linkami i jednym CTA. Używaj na każdej stronie. Nie dodawaj drugiego CTA w pasku [R] (zasada produktowa: jedno CTA „Załóż bezpłatny profil”).

**Anatomia.**

| Część | Wymagana? | Źródło | Uwagi |
| --- | --- | --- | --- |
| Marka (robot 32 px + „DoRoboty.ai”, `.ai` w akcencie) | tak | S1, S2 | link do listingu |
| Linki „Oferty”, „Dla pracodawców” | tak | S1, S2 | aktywny: `aria-current="page"`, kolor tekstu głównego |
| Przycisk CTA (`btn--sm btn--line`) | tak | S1, S2 | otwiera okno profilu (listing) lub komunikat demo (oferta) |

**Warianty.** Szerokość: pełna (≥ 640 px) / zwinięta (linki ukryte < 640 px) [K]. Różnica między stronami [K]: marka w S1 → `#top`, w S2 → `oferty-listing.html`; „Dla pracodawców” w S1 → stopka, w S2 → `oferty-listing.html#pracodawcy`.

**Właściwości (obserwowane).** Aktywny link; tekst CTA. Typ i API: **[?]**.

**Tokeny.** Tło `rgba(28,31,36,.88)` z `backdrop-filter: blur(8px)`, dolny obrys `--dr-border`, wysokość `--dr-nav-h` 68 px, `position: sticky; top: 0; z-index: 20` [K].

**Wymiary.** Odstęp między elementami 18 px; link: padding 8×12 px, promień 8 px [K].

**Zachowanie.** Hover linku zmienia kolor na tekst główny [K]. Poniżej 380 px CTA zmniejsza czcionkę do .8rem i padding [K]. W podglądzie 390 px CTA zawinął się do dwóch linii [S4] — **[R]** skrócić etykietę w pasku („Załóż profil”) lub utrzymać jedną linię.

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| Jedno CTA „Załóż bezpłatny profil” | „Zaloguj”, „Dla firm”, „Publikuj” jako przyciski obok | Jedna ścieżka dla kandydata [R] |
| Zwinięcie linków na telefonie | Hamburger z dodatkowymi pozycjami | W zakresie dwa linki; menu nie jest potrzebne [R] |

**Dostępność.** Skip link „Przejdź do treści” istnieje [K]. `nav` z `aria-label="Nawigacja"` [K]. Sticky 68 px może zasłaniać element z focusem przy przewijaniu klawiaturą (WCAG 2.4.11) — **[R]** `scroll-padding-top` ≥ 76 px; **[T]** sprawdzić.

**Źródła i luki.** S1, S2. Brak stanu menu mobilnego, bo linki są po prostu ukryte **[?]** (czy użytkownik telefonu ma dojść do „Dla pracodawców”).

---

## 2. Przycisk

**Przeznaczenie i wybór.** `btn` (wypełniony akcentem) dla głównej akcji; `btn--line` dla akcji drugorzędnej. Na ekranie jedna akcja wypełniona [R].

**Anatomia.** Etykieta, opcjonalna strzałka `→` (w `aria-hidden`), `gap` .5em [K].

**Warianty.**

| Oś | Wartość | Kiedy | Co się zmienia | Źródło |
| --- | --- | --- | --- | --- |
| Hierarchia | wypełniony | CTA, „Szukaj”, „← Wszystkie oferty” | tło akcent, tekst `--dr-on-accent` | [K] |
| Hierarchia | `btn--line` | pasek nawigacji, „Wyczyść filtry” | przezroczysty, obrys `inset 0 0 0 1.5px --dr-line`, tekst główny | [K] |
| Rozmiar | domyślny | | padding .9em 1.5em, 1rem | [K] |
| Rozmiar | `btn--sm` | pasek, wyszukiwarka | padding .6em 1.1em, .9rem | [K] |
| Układ | `btn--block` | panel faktów, okno | szerokość 100% | [K] |
| Stan | hover | | tło `--dr-accent-hover`, `translateY(-1px)`, cień `0 8px 28px -10px rgba(255,199,44,.55)`; line: tło `rgba(255,199,44,.06)`, tekst i obrys akcent | [K] |
| Stan | focus | | globalny `:focus-visible` (2 px akcent, offset 3 px) | [K] |

**Nie pokazano w materiałach [?]:** stany disabled, loading i błędu przycisku. W paginacji istnieje disabled (opacity .4), ale to osobny komponent.

**Właściwości (obserwowane).** Etykieta; hierarchia; rozmiar; blok; strzałka. **[R]** model dla projektantów: `Hierarchia = Primary | Line`, `Rozmiar = M | S`, `Szerokość = Auto | Fill`, `Strzałka = on/off`.

**Wymiary [S].** Wysokość `btn--sm` ≈ 33 px, domyślnego ≈ 46 px (z paddingu i interlinii 1.1; nie mierzone w przeglądarce).

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| „Załóż bezpłatny profil →” na panelu oferty | „Aplikuj teraz” | Aplikowanie wymaga profilu, a demo nie podłącza aplikacji [R] |
| Strzałka jako ozdoba (`aria-hidden`) | Strzałka w nazwie dostępnej | Nazwa ma być zwięzła |

**Dostępność.** Kontrast: `--dr-on-accent` na akcencie **10.59:1**, na hoverze **11.66:1** (S5); tekst `btn--line` na tle 13.75:1. Obrys `btn--line` `#3A404A` na tle 1.58:1 — nie jest jedynym nośnikiem identyfikacji, bo jest etykieta (SC 1.4.11 **[?]** do oceny audytora). Rozmiar celu ≈ 33 px ≥ 24 px (SC 2.5.8, AA) **[S]**; **[T]** zmierzyć. Animacja hover (`translateY`) nie jest osłonięta `prefers-reduced-motion` **[R]** dopisać.

---

## 3. Znacznik (pill) i chip

**Przeznaczenie.** Pill: status lub kategoria (mono, wersaliki, 4 px). Chip: umiejętność (sans, 6 px). Nie mieszaj ich ról [R].

**Anatomia.** Sam tekst, obrys 1 px w kolorze znaczenia.

**Warianty.**

| Wariant | Kiedy | Wygląd | Źródło |
| --- | --- | --- | --- |
| `pill--new` | oferta z `d = 0` | tło akcent, tekst `--dr-on-accent` | [K] |
| `pill--when` | świeżość „Wczoraj”, „N dni temu” | obrys `--dr-line`, tekst muted | [K] |
| `pill--feat` | oferta wyróżniona | obrys `rgba(255,199,44,.5)`, tekst akcent | [K] |
| Pill kategorii | Build / Apply / Lead | tekst w kolorze kategorii, obrys kolor + `88` (≈53% alfa) | [K] |
| `chip` | umiejętność | tło `rgba(28,31,36,.78)`, obrys 1 px, promień 6 px | [K] |
| `chip--more` | nadmiar umiejętności „+N” | tekst muted | [K] |
| `.when.is-new` (w wierszu) | „Nowa” po prawej | tło akcent, tekst on-accent, 4 px | [K] |
| `tag-demo` | oznaczenie treści przykładowej | akcent, obrys `rgba(255,199,44,.45)` | [K] |

**Różnice między stronami [K]:** chip w listingu 12 px / padding 1×8; chip w sekcji „Umiejętności” 13 px / padding 2×10 (w wierszach „podobnych” znów 12 px). **[R]** ujednolicić do dwóch rozmiarów i nazwać je.

**Limity.** Na liście pokazuje się do 3 chipów + „+N” [K, kod]; w sekcji „Umiejętności” wszystkie.

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| Pill kategorii z opisem kategorii obok (panel faktów) | Sama etykieta „Apply” bez wyjaśnienia | Kandydat nie rozumiał kategorii (ustalenie z konsultacji) |
| Kolor kategorii tylko w pillu, robocie, kropce filtra | Kolor kategorii na przyciskach lub linkach | Żółty jest jedynym kolorem interfejsu [R] |

**Dostępność.** Kontrast tekstu kategorii na `--dr-surface`: Build **7.41**, Apply **5.83**, Lead **8.30**; muted na surface **5.62** (S5) — spełnia 4.5:1 (SC 1.4.3). Znaczenie kategorii niesie tekst, nie sam kolor (SC 1.4.1). Mały rozmiar 10.5 px **[R]** nie zmniejszać dalej.

---

## 4. Pole wyszukiwania

**Przeznaczenie.** Jedno pole tekstowe dla stanowiska, firmy, umiejętności i miasta (`role="search"`).

**Anatomia.** Ikona lupy 20 px (decor.), pole `type="search"`, przycisk `btn btn--sm` „Szukaj”. Etykieta „Szukaj ofert” jest widoczna tylko dla czytników (`sr-only`) [K].

**Wartości i stany.** Zwykły: obrys `--dr-line`; focus-within: obrys akcent, a sam input ma `outline: none` [K]. Placeholder: „Stanowisko, firma, umiejętność, miasto…”, kolor muted. Błąd, loading, disabled: nie pokazano [?].

**Wymiary.** Kapsuła 999 px; padding 6/6/6/18 px; margines 22 px u góry, 14 px u dołu [K]. W podglądzie 390 px placeholder był ucięty [S4].

**Zachowanie.** Zapytanie stosuje się po „Szukaj”/Enter; wyczyszczenie pola resetuje wynik [K, kod].

**Dostępność.** Obrys pola `#3A404A` na `#1C1F24` = **1.58:1** — to jedyna granica pola; wymóg 3:1 dla granic komponentów (SC 1.4.11, AA) prawdopodobnie **niespełniony** **[?]/[T]**. **[R]** podnieść obrys do ≥ 3:1 (np. `#6B7280` ≈ 3.5:1 na tle) lub dać tło `--dr-surface`. Etykieta w nazwie dostępnej istnieje. Brak komunikatu o liczbie wyników w regionie live? Jest: `#count` ma `aria-live="polite"` [K].

---

## 5. Filtr kategorii

**Przeznaczenie.** Przełączniki Wszystkie / Build / Apply / Lead zawężają listę (jeden aktywny naraz). Grupa `role="group"` z etykietą „Filtruj według kategorii”.

**Anatomia.** Kropka 8×8 px w kolorze kategorii (poza „Wszystkie”), etykieta, licznik (mono .72rem w kapsule) [K].

**Stany [K].**

| Stan | Wygląd |
| --- | --- |
| Domyślny | tło `--dr-bg`, obrys `--dr-line`, tekst muted |
| Hover | tekst główny, obrys muted |
| Wybrany (`aria-pressed="true"`) | tło akcent, tekst on-accent, waga 600; licznik `rgba(28,31,36,.18)` |

**Powiązane elementy.** Opis aktywnej kategorii (`catdesc`, .95rem, `aria-live="polite"`): pod filtrami. Linia „Aktywne: …” z pillem, chipem zapytania i linkiem „Wyczyść filtry” [K].

**Zachowanie.** Zmiana filtra: strona 1, licznik i pas wyróżnionych aktualizują się; pas zwija się do liczby pasujących paneli (1, 2 lub 3) lub znika [K, S4]. Poniżej 640 px rząd przewija się poziomo, przyciski nie zawijają się [K].

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| Opis kategorii pod filtrami („Budowanie rozwiązań AI…”) | Sama nazwa „Lead” | Kategorie są szerokie, trzeba je wyjaśnić |
| Licznik z liczbą ofert | Filtr bez informacji, ile wyników | Użytkownik wie, że nie trafi w pustą listę [R] |

**Dostępność.** Wzorzec: przycisk przełączany (APG „Button”, `aria-pressed`) [K]. Wysokość ≈ 38 px **[S]** (≥ 24 px dla SC 2.5.8; poniżej 44 px zalecanych). Kontrast niewybranego: muted na bg **6.90**; wybranego: on-accent na akcencie **10.59**. Obrys niewybranego `#3A404A`: jak wyżej **[?]**. **[T]** czy czytnik ogłasza stan po zmianie filtra.

---

## 6. Pas „Wyróżnione” i panel oferty

**Przeznaczenie.** Jedyne miejsce o podwyższonej ekspresji (komiksowy panel). Pokazuje do 3 ofert wyróżnionych. Nie używaj tego komponentu do zwykłych ofert [R] — tam jest wiersz (rodzina 7).

**Anatomia panelu.**

| Część | Wymagana? | Szczegóły |
| --- | --- | --- |
| Pill statusu (Nowa / świeżość) + „Wyróżnione” | tak | górny rząd |
| Tytuł (`h3`, 19 px, maks. 72% szerokości) | tak | zawija się |
| Opis (3 linie, `line-clamp: 3`, maks. 68%) | tak; przy braku: „Brak opisu oferty.” | |
| Meta (firma · miasto · tryb · poziom; maks. 75%) | tak | brak poziomu → „Poziom nieokreślony” |
| Chipy (pill kategorii + do 3 umiejętności + „+N”) | tak | |
| Robot kategorii (104 px, prawy dolny róg, `right/bottom: 8px`) | tak | animacja unoszenia 6 s, tylko przy `prefers-reduced-motion: no-preference` |
| Dymek „Nowa!” | tylko pierwszy panel i oferta z `d = 0` | `right: 14px; bottom: 122px`, tło tekst główny, tło strzałki 5 px |
| Raster | zawsze | siatka kropek 10 px w kolorze kategorii, opacity .32, maska `linear-gradient(140deg, transparent 40%, #000)`; dodatkowa poświata `linear-gradient(160deg, color-mix 20%…)` |

**Układ pasa [K].** Siatka 3 kolumn, odstęp i padding 8 px, tło `--dr-line` (tworzy „szwy” komiksowych kadrów), promień 16 px; panel: promień 10, padding 14, min-wysokość 236 px. `data-n="1"|"2"` zmienia liczbę kolumn. < 860 px: 1 kolumna. Pierwszy panel (`.first`): obrys `inset 0 0 0 1px rgba(255,199,44,.55)` i poświata `0 0 26px -8px rgba(255,199,44,.55)`; **poświata tylko na jednym panelu** [R, zasada].

**Warianty.**

| Oś | Wartość | Uwagi |
| --- | --- | --- |
| Kategoria | Build / Apply / Lead | zmienia kolor rastra, robota i kropek (`--c`) |
| Pozycja | pierwszy / kolejne | tylko pierwszy: poświata i ewentualny dymek |
| Liczba | 1 / 2 / 3 | zależna od filtrów |

**Właściwości (obserwowane).** `tytuł`, `opis` (nullable), `firma`, `miasto`, `tryb`, `poziom` (nullable), `kategoria`, `umiejętności[]`, `dni od publikacji`, `wyróżniona`. **[R]** nazwy polskie w modelu dla projektantów.

**Zachowanie.** Cały panel to link `<a>` do `oferta.html#N`, `aria-label` = „tytuł, otwórz ofertę” [K]. Hover: tło `--dr-surface-2`. Kryterium „Wyróżnione” **[?]** (płatne czy redakcyjne): jeśli płatne, uczciwa etykieta to „Promowane” [R].

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| Te same pola co w wierszu | Panel tylko z tytułem | Oferty w panelach ginęły bez opisu i firmy (poprawka z konsultacji) |
| Poświata żółta na jednym panelu | Poświata na wszystkich | Rozmywa hierarchię [R] |
| Dymek tylko dla świeżej oferty | Dymek jako ozdoba na każdym panelu | Ekspresja nie może powtarzać się przy każdej karcie [R] |

**Dostępność.** Tekst na rastrze: raster pod tekstem jest maskowany do prawego dolnego rogu, ale kontrastu tekstu **nad kropkami nie mierzono** **[?]/[T]**. Dymek: ciemny tekst na `#EDEAE3` = **13.75:1**. `aria-label` zastępuje nazwę z treści (widoczny tytuł zawiera się w nazwie — SC 2.5.3) — opis i meta nie są w nazwie **[T]**. Animacja: zatrzymana przy `prefers-reduced-motion: reduce` [K].

---

## 7. Wiersz oferty

**Przeznaczenie.** Standardowa oferta na liście wszystkich i w „Podobnych ofertach”. Jedna komponent dla obu miejsc [K].

**Anatomia.** Awatar-robot (64 px) · tytuł (`h3`, 17 px) · opis (14 px) · meta (13.5 px) · chipy · kolumna po prawej: świeżość (mono 11 px) i strzałka `→` (akcent, 20 px).

**Układ [K].** Siatka `64px 1fr auto`, odstęp 14 px, padding 16 px, promień 14 px, obrys `--dr-border`. Container query: ≤ 480 px kontenera → `52px 1fr`, kolumna boczna przechodzi do drugiego wiersza pod treścią (świeżość i strzałka obok siebie, wyrównane do lewej); awatar 52 px.

**Warianty.** Kategoria (kolor robota i tło awatara `kolor + 24` ≈ 14% alfa); „Nowa” (wypełniony znacznik) vs zwykła świeżość; z opisem / bez opisu; z poziomem / bez. Nie pokazano stanu focus/zaznaczenia w zrzutach **[T]**.

**Zachowanie treści [K, S4].** Długi tytuł zawija się w całości; 7 umiejętności → 3 chipy + „+4”; długie miasto wypisane w meta; brak opisu → „Brak opisu oferty.” (kursywa, muted).

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| Zdanie opisu pod tytułem („Wdrażasz asystentów AI u klientów B2B…”) | Tylko tytuł + tagi | Odpowiada na pytanie „co to za praca” |
| Brak danych jako tekst („Poziom nieokreślony”) | Puste miejsce lub „—” | Użytkownik nie zgaduje, czy dane się nie załadowały |
| Bez liczbowej oceny dopasowania | Procent „dopasowania” na ofercie | Match Score dotyczy aplikacji, nie oferty (brief) |

**Dostępność.** Cały wiersz jest linkiem (`aria-label` = tytuł + „otwórz ofertę”) [K]. Kontrast tytułu 11.20, opisu `#cfd2d8` 8.89, meta 5.62 (na `--dr-surface`); strzałka akcentu 8.63. Przy hoverze obrys `#4a515c`. Kolejność focusu: DOM = wizualna [K].

---

## 8. Robot i awatar

**Przeznaczenie.** Ilustracja kategorii oraz neutralna ilustracja stanów pustych. To jedyny element „komiksowy” poza panelem; nie dodawaj postaci ludzkich ani GTA-podobnych motywów (palmy, skyline, różowo-fioletowa paleta) [R].

**Anatomia.** Siatka 12×12, każdy piksel to `<rect>` 1.02×1.02 (zapobiega szparom), `shape-rendering: crispEdges`. Klucz kolorów: `b` = kolor kategorii, `d` = `#1C1F24` (wizjer), `y` = `#FFC72C` (oczy, antena), `w` = `#EDEAE3`.

| Robot | Kategoria | Rozpoznawalny element | Kolor |
| --- | --- | --- | --- |
| A | Build | wizjer + antena | `#7CC8FF` |
| B | Apply | kwadratowa głowa z „uszami” | `#FF8A6B` |
| C | Lead | flaga na antenie | `#6EE0B0` |
| A neutralny | stany puste | jak A | `#EDEAE3` |

**Rozmiary [K].**

| Miejsce | Awatar (kontener) | Robot (SVG) |
| --- | --- | --- |
| Marka w nawigacji | — | 32 px (osobne SVG, kontur) |
| Wiersz | 64 / 52 px | 46 / 38 px |
| Panel (ozdoba) | — | 104 px |
| Nagłówek oferty | 88 / 56 px (≤ 560 px) | 64 / 40 px |
| Stan pusty (listing) | — | 72 px |
| „Nie znaleziono” | — | 80 px |

Tło awatara: kolor kategorii z alfą `24` (heks), promień 12 (wiersz) / 16 (nagłówek) [K].

**Dymek [K].** Tło `--dr-text`, tekst `--dr-on-accent`, 12 px/700 w panelu; w stanach pustych `.say` 0.98rem/600, promień 12 px.

**Kolizja kolorów [?].** Kolor Apply `#FF8A6B` jest identyczny z `--dr-error` (S1). W formularzach i walidacji kolor nie powie, czy to błąd, czy kategoria. **[R]** zmienić jeden z nich albo odróżnić błąd ikoną i tekstem.

**Zasady dodawania [R].** Nowa poza = ta sama siatka 12×12 i ten sam klucz kolorów; kolor kategorii tylko w ilustracji i znaczniku; nowa kategoria = nowy robot i kolor o kontraście ≥ 4.5:1 na `--dr-surface`.

**Dostępność.** Ilustracje są dekoracyjne (`aria-hidden="true"`) [K]; kategoria jest podana tekstem. Animacja unoszenia osłonięta `prefers-reduced-motion`.

---

## 9. Paginacja

**Przeznaczenie.** Strony wyników po 10 ofert. Ukryta, gdy jest jedna strona [K].

**Anatomia.** Przyciski ← / numery / →; kapsuły 44×min 44 px (min-width 44, wysokość 44), promień 999, odstęp 8 px, wyśrodkowane, margines górny 26 px [K].

**Stany.** Domyślny (tło `--dr-bg`, obrys line), bieżąca strona (`aria-current="page"`, tło akcent, tekst on-accent, waga 600), disabled (opacity .4, dla ← na 1. stronie i → na ostatniej) [K]. Hover/focus: tylko globalny focus **[T]**.

**Zachowanie.** Zmiana strony przewija do początku listy. Pas „Wyróżnione” widoczny tylko na stronie 1 [K, kod].

**Ograniczenia.** Dla wielu stron wszystkie numery są wypisane (brak skracania „1 … 8”) **[?]** — przy 24 ofertach to 3 numery. Pokazano tylko stronę 1 [S4]; strona 2 nie była oglądana.

**Dostępność.** Cel 44 px (SC 2.5.5 AAA spełniony wizualnie). Nazwy: „Strona N”, „Poprzednia/Następna strona” [K]. Nawigacja w `nav` z etykietą „Strony wyników” [K]. Brak wzorca paginacji w APG — wzorzec `nav` + przyciski; **[T]** sprawdzić ogłaszanie zmiany strony (aktualizuje się `#count` w `aria-live`).

---

## 10. Stan pusty i „nie znaleziono”

**Przeznaczenie.** Dwa stany z neutralnym robotem i dymkiem: brak wyników wyszukiwania (listing) i brak oferty pod adresem (strona oferty).

| Stan | Komunikat | Akcja | Wygląd |
| --- | --- | --- | --- |
| Brak wyników | „Nic nie znaleziono dla „…” w kategorii X. Spróbuj innej frazy albo wyczyść filtry.” | „Wyczyść filtry” (`btn--line btn--sm`) | karta `--dr-surface`, padding 22, robot 72 px |
| Nie znaleziono oferty | „Nie ma takiej oferty. Mogła wygasnąć albo adres jest nieprawidłowy.” | „← Wszystkie oferty” (`btn`) | karta, padding 26, robot 80 px, `role="alert"`; okruszki „Oferty / Nie znaleziono” |

**Zachowanie [K, S4].** Przy braku wyników znika pas „Wyróżnione” i paginacja; licznik pokazuje „0 wyników”.

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| Powtórzyć frazę i kategorię w komunikacie | „Brak wyników” bez kontekstu | Użytkownik widzi, co wyklucza wynik |
| Jedna akcja wyjścia | Kilka równorzędnych przycisków | Prostota stanu [R] |

**Nie pokazano [?]:** stanu błędu ładowania, stanu loading. Dymek: ciemny tekst na `#EDEAE3` 13.75:1. `role="alert"` ogłasza się od razu **[T]**.

---

## 11. Okno (dialog)

**Przeznaczenie.** W prototypie służy wyłącznie do demo „Profil kandydata” po kliknięciu CTA na listingu. Strona oferty **nie** używa okna (komunikat demo).

**Anatomia [K].** Natywny `<dialog>`: przycisk zamknięcia 36 px (prawy górny róg, „×”), kicker „Oferta przykładowa”, nagłówek z awatarem (robot A neutralny), tytuł „Profil kandydata”, nagłówek CTA, przypis demo, `btn--block`, komunikat statusu.

**Wymiary [K].** Szerokość `min(460px, 100vw − 32px)`, promień 18 px, padding 26/24/24 px; tło tła `rgba(10,12,15,.7)`.

**Zachowanie [K].** Zamknięcie: ×, kliknięcie w tło, Esc (natywnie). Komunikat „Demo – rejestracja nie jest podłączona…” pojawia się po kliknięciu CTA (`role="status"`, pole `hidden` zdejmowane).

**Dostępność.** Wzorzec APG „Dialog (Modal)”; natywny `showModal()` zapewnia pułapkę focusa i zwrot focusa **[T]** (zachowanie zależy od przeglądarki). Komunikat statusu przez zdjęcie `hidden` może nie być ogłoszony (SC 4.1.3) — **[R]** wstawiać treść do istniejącego regionu live, **[T]** sprawdzić.

---

## 12. Panel faktów, status i karta firmy

**Przeznaczenie.** Prawa kolumna oferty (na telefonie — pod nagłówkiem, przed treścią): fakty, jedno CTA, informacja o firmie.

**Anatomia.**

| Część | Szczegóły | Źródło |
| --- | --- | --- |
| Lista faktów (`dl`) | siatka `110px 1fr`, odstęp 10 px, padding wiersza 10 px, rozdzielacz 1 px `--dr-line` | [K] |
| Pola | Firma, Lokalizacja, Tryb pracy, Poziom, Kategoria (kolor + opis), Opublikowano, Wynagrodzenie | [K] |
| Brak danych | „Nieokreślony” (poziom), „Nie podano” (wynagrodzenie): kursywa, muted | [K] |
| CTA | `btn btn--block` „Załóż bezpłatny profil →”, margines góry 14 px | [K] |
| Przypis | „Żeby aplikować, potrzebujesz profilu kandydata. To demo…” (.88rem, muted) | [K] |
| Status | `role="status"`, lewy pasek 2 px akcentu, tło `--dr-accent-soft`; domyślnie `hidden` | [K] |
| Karta firmy | monogram 36 px (mono, akcent) + nazwa + opis (lub „Brak opisu firmy.”) | [K] |

**Układ.** Od 900 px: kolumna 340 px, `position: sticky; top: nav + 16 px`. Poniżej 900 px: kolejność panel faktów → treść → karta firmy → podobne oferty (osiągnięta przez `display: contents` i `order`) [K, S4].

**Zachowanie.** CTA na stronie oferty pokazuje komunikat demo w panelu; w pasku nawigacji, gdy panelu nie ma, pojawia się komunikat przy dolnej krawędzi na 4 s [K, kod].

**Wynagrodzenie.** Zawsze „Nie podano”: w briefie nie ma widełek **[?]**; po ich dodaniu pole trzeba przeprojektować (kwota + okres razem).

**Praktyki.**

| Zalecane | Niewskazane | Powód |
| --- | --- | --- |
| Jedno CTA w panelu | CTA także pod treścią | Spójna ścieżka [R] |
| Opis kategorii pod jej nazwą | Sama nazwa kategorii | Rozwiązuje niejasność Build/Apply/Lead |

**Dostępność.** `aside` z etykietą „Fakty o ofercie i akcja”; `dl` semantycznie [K]. Sticky panel + sticky nawigacja: ryzyko zasłonięcia focusa (SC 2.4.11) **[T]**. Status: patrz sekcja 11.

---

## 13. Okruszki i nagłówek oferty

**Okruszki.** `nav` z `aria-label="Okruszki"`; separator `/` w `aria-hidden`; ostatni element `aria-current="page"`; tytuł skracany w JS do 46 znaków + „…” (nazwa dostępna też skrócona) [K]. Linki muted → hover akcent.

**Nagłówek.** Siatka `88px 1fr`, odstęp 18 px; ≤ 560 px: `56px 1fr`. Zawiera: robot-awatar, rząd pilli (Nowa/świeżość, „Wyróżnione” jeśli dotyczy, kategoria), `h1`, wiersz „**Firma** · miasto” [K]. Długi tytuł zawija się do 3 linii, bez zmniejszania [S4].

**Praktyki.** Zalecane: pełny tytuł w `h1` i `document.title`; niewskazane: obcinanie tytułu w nagłówku. **[R]** nie skracać nazwy w okruszku dla czytników (użyć pełnej nazwy z wizualnym ucięciem CSS).

---

## 14. Sekcja treści oferty i lista punktowana

**Anatomia.** Oznaczenie „Treść przykładowa” (`tag-demo`) · „O roli” (lead 1.1rem + akapit) · „Czym się zajmiesz” · „Czego szukamy” · „Umiejętności” (chipy). Szerokość tekstu maks. 62ch [K].

**Lista punktowana.** Znacznik: kwadrat 8×8 px, promień 2 px, kolor kategorii (`--c`), lewy padding 22 px, odstęp 10 px [K].

**Zachowanie treści.** Brak listy → „Brak informacji w tej ofercie.”; brak „o roli” → akapit pomijany; brak opisu → „Brak opisu oferty.” [K, S4].

**Praktyki.** Zalecane: jawny komunikat o braku; niewskazane: ukrywanie pustej sekcji (użytkownik nie wie, czy treść się nie załadowała) [R].

---

## Dostępność — podsumowanie

**Platforma i cel.** Web; **cel proponowany [R]: WCAG 2.2 AA** (materiały nie deklarują celu). Numeracja kryteriów wg znanej mi wersji 2.2; **nie otwierałam w tej sesji** strony Quick Reference ani wzorców APG, więc numery i progi warto potwierdzić przed audytem (https://www.w3.org/WAI/WCAG22/quickref/, https://www.w3.org/WAI/ARIA/apg/patterns/).

### Kontrast (obliczony z hex, S5)

| Para | Współczynnik | Kryterium | Wynik |
| --- | --- | --- | --- |
| Tekst główny na tle / powierzchni | 13.75 / 11.20 | 1.4.3 (4.5) | spełnia |
| Tekst drugorzędny `#cfd2d8` na powierzchni | 8.89 | 1.4.3 | spełnia |
| Muted na tle / powierzchni / powierzchni-2 | 6.90 / 5.62 / 5.08 | 1.4.3 | spełnia |
| On-accent na akcencie / hoverze | 10.59 / 11.66 | 1.4.3 | spełnia |
| Akcent na tle / powierzchni | 10.59 / 8.63 | 1.4.3 | spełnia |
| Build, Apply, Lead na powierzchni | 7.41 / 5.83 / 8.30 | 1.4.3 | spełnia |
| Build, Apply, Lead na tle | 9.10 / 7.16 / 10.19 | 1.4.3 | spełnia |
| Dymek (ciemny na `#EDEAE3`) | 13.75 | 1.4.3 | spełnia |
| **Obrys `#3A404A` na tle / powierzchni** | **1.58 / 1.29** | 1.4.11 (3:1), gdy obrys jest jedyną granicą (pole wyszukiwania, filtry, przyciski `line`) | **prawdopodobnie nie spełnia [?]** |
| Tekst na rastrze panelu | nie mierzono | 1.4.3 | **[T]** |

Metoda: wzór WCAG na luminancję względną z wartości hex; nie uwzględnia półprzezroczystych warstw, rastra ani gradientów, więc dla panelu wynik jest tylko dla tła bazowego.

### Zestawienie

| Obszar | Ustalenie | Status | Kryterium / wzorzec | Jak sprawdzić |
| --- | --- | --- | --- | --- |
| Skip link, `lang="pl"`, tytuł strony aktualizowany | Są | [K] | 2.4.1, 3.1.1, 2.4.2 | skan automatyczny + ręcznie |
| Focus widoczny | Globalny kontur 2 px akcent (kontrast 10.59 na tle) | [K] | 2.4.7 | Tab przez wszystkie rodziny |
| Focus niezasłonięty | Sticky nawigacja 68 px i sticky panel | [T] | 2.4.11 | Tab przy przewijaniu; **[R]** `scroll-padding-top` |
| Nazwa dostępna | Linki-karty mają `aria-label` z tytułem; opis i meta poza nazwą | [K]/[T] | 4.1.2, 2.5.3 | czytnik ekranu |
| Stan filtra | `aria-pressed` | [K] | APG Button (toggle) | czytnik ekranu |
| Komunikaty statusu | `aria-live` na liczniku i opisie kategorii; status „demo” przez zdjęcie `hidden` | [K]/[T] | 4.1.3 | czytnik ekranu |
| Rozmiar celu | filtr ≈ 38 px, `btn--sm` ≈ 33 px, paginacja 44 px, `dlg__x` 36 px | [S] | 2.5.8 (24 px) | pomiar w przeglądarce |
| Reflow | jedna kolumna < 900 px, kontener ≤ 480 px | [K], brak testu 320 px | 1.4.10 | okno 320 px, zoom 400% |
| Ruch | animacja robota osłonięta; hover `translateY` i `scroll-behavior: smooth` nie | [K] | 2.3.3 (AAA, praktyka) | **[R]** dopisać reguły |
| Niezależność od koloru | Kategoria ma nazwę tekstem | [K] | 1.4.1 | — |
| Treść dekoracyjna | Roboty i strzałki `aria-hidden` | [K] | 1.1.1 | — |

---

## Otwarte kwestie do właściciela systemu

1. **Kolizja kolorów:** Apply `#FF8A6B` = `--dr-error`. Zmienić który?
2. **Obrysy 1.58:1** na polu wyszukiwania i filtrach: podnieść do 3:1 czy świadomie zostawić (etykiety są tekstem)?
3. **Dwa zestawy tokenów** (S1 vs S2) i wartości na sztywno (`#cfd2d8`, `#4a515c` itd.): scalić w jednym pliku?
4. **„Wyróżnione” vs „Promowane”:** kryterium i nazwa; czy wyróżnione oferty mają znikać z listy poniżej (obecnie się powtarzają).
5. **Wynagrodzenie:** czy widełki pojawią się w produkcie (dziś zawsze „Nie podano”).
6. **Pole opisu oferty** (jedno zdanie) wymaga nowego pola w formularzu publikacji.
7. **Prawdziwe ilustracje robotów:** kto rysuje, licencja, więcej póz i stanów; dziś to szkice z siatki pikseli.
8. **Breakpointy:** progi 380/560/640/860/900 px są lokalne; potrzebny zestaw?
9. **Nie pokazano:** stanów disabled/loading/błędu przycisku i pola, trybu jasnego, menu mobilnego, strony 2 paginacji, układu ≥ 900 px (szerokie okno).
10. **Czy dokumentować również** stronę główną kandydata i panel pracodawcy (z landingów w `DoRoboty.ai/landing*`)? Nie weszły w zakres tej wersji.

---

## 15. Panel pracodawcy (ścieżka z aplikacjami) · v1.1, propozycja

Dodane 2026-12-22 jako **nowa ścieżka na istniejących rodzinach**, bez nowego stylu. Plik: `reference-implementation/panel-pracodawcy.html` (źródła: `src/panel.src.html`, `src/employer-data.js`). Wszystko poniżej to **[K] kod prototypu**, ale ekran **nie był oglądany w renderze** (podgląd niedostępny) i nie ma jeszcze zrzutów: ocena wizualna **[T]**. Układ i kolejność wynikają z przepisów (`screen-recipes.md`: panel pracodawcy ma spokojną gęstość, bez robotów-ozdób).

**Ścieżka (3 ekrany, routing po `#`):** `#/` Twoje ogłoszenia → `#/o/N` Aplikacje do ogłoszenia → `#/a/N/K` Szczegóły aplikacji z decyzją.

| Ekran | Zawartość | Użyte rodziny |
| --- | --- | --- |
| Twoje ogłoszenia | nagłówek + jedyne CTA „Opublikuj ogłoszenie” (w demo komunikat), 3 liczby (aktywne ogłoszenia, nowe aplikacje, wszystkie aplikacje), wiersze ogłoszeń (robot kategorii jako awatar, forma i termin, liczba aplikacji, „N nowe”) | nawigacja, przycisk, pill, wiersz (wariant „ogłoszenie”) |
| Aplikacje do ogłoszenia | okruszki, tytuł, notka o Match Score, filtry statusu z licznikami, sortowanie (domyślnie **najnowsze**), wiersze aplikacji, stany pusty i „brak aplikacji o statusie” | okruszki, filtr, wiersz (wariant „aplikacja”), stan pusty |
| Szczegóły aplikacji | nagłówek kandydata (monogram), odpowiedź kandydata, doświadczenie, umiejętności; kolumna: Match Score ze składowymi, decyzja, fakty; poprzednia/następna | panel faktów, okruszki, chip, przycisk |

**Nowe warianty i elementy (propozycje):**

- **Wiersz aplikacji:** monogram (inicjały w kółku `surface-2`) zamiast robota; Match Score po prawej (liczba 1.7rem/700 + „/100” + pasek 4 px w kolorze tekstu), status jako pill z etykietą, data zgłoszenia. W wąskim kontenerze (≤ 520 px) kolumna boczna przechodzi pod treść.
- **Wiersz ogłoszenia:** jak wiersz oferty, ale w prawej kolumnie liczba aplikacji i „N nowe”.
- **Match Score:** skala koloru wg rodziny 21 (zmiana v1.2; w v1.1 był neutralny), bez domyślnego sortowania po nim, z podpisem „ocena modelu na podstawie tekstów, nie prawdopodobieństwo zatrudnienia”. Wagi składowych z `DR-CTX.md`: umiejętności 35%, zadania 30%, poziom 20%, warunki 15%. Wynik całkowity w kodzie liczony ze składowych. Składowe konkretnych kandydatów to **dane przykładowe**.
- **Statusy:** Nowa, Przejrzana, Zaproszona na rozmowę, Odrzucona: zawsze tekst; „Nowa” = `pill--new`, pozostałe `pill--st` (obrys `--dr-muted`). Nie używaj koloru koralowego dla „Odrzucona” (kolizja Apply/błąd).
- **Decyzja:** „Zaproś na rozmowę” (wypełniony) i „Odrzuć” (`btn--line`); po decyzji komunikat `role="status"` i „Cofnij”. W demo zapis tylko w pamięci strony. Otwarcie aplikacji zmienia status „Nowa” na „Przejrzana” (**zachowanie demo, do potwierdzenia**).
- **Select sortowania:** natywny `<select>` w pigułce (obrys `--dr-line`; ten sam problem kontrastu obrysu 1.58:1 co pole wyszukiwania).

**Otwarte kwestie tej ścieżki [?]:** (1) czy Match Score ma być widoczny na liście, czy dopiero w szczegółach (wg supersprintu jego moc spadła; tu bez wpływu na kolejność); (2) czy „Przejrzana” ma ustawiać się automatycznie; (3) pole „odpowiedź napisana z pomocą asystenta” jest daną przykładową; czy ma być widoczne dla rekrutera; (4) formy publikacji (30 dni / pakiet / No Limit) pokazane bez cen (brak w briefie); (5) brak formularza publikacji i profilu firmy w tej ścieżce; (6) wyszukiwanie i filtr po umiejętnościach poza zakresem.

---

## 16–25. Komponenty rozszerzone · v1.2, propozycja

Dodane 2026-12-28 na potrzeby aplikacji (fork „tydzień 3”), której ekrany wymagają rodzin spoza v1. **Wszystko poniżej to [R] propozycja**: zbudowana na istniejących tokenach i rodzinach, bez nowego stylu, oglądana w renderze tylko na stronie `reference-implementation/komponenty-rozszerzone.html` (zrzut pierwszego ekranu, nie pełny przegląd na urządzeniach). Kod: `skill/doroboty-ui-ekrany/assets/components-extended.css` (prefiks klas `dr-`). **Tylko ciemny motyw**; jasnego nie ma w systemie.

| # | Rodzina | Klasy | Uwagi |
| --- | --- | --- | --- |
| 16 | Pola formularzy | `dr-field`, `dr-label`, `dr-hint`, `dr-error-msg`, `dr-input`, `dr-textarea`, `dr-select` (`--pill`), `dr-check`, `dr-fieldset`, `dr-counter` | Etykieta nad polem. Stany: hover (obrys `#4B5260`), focus (obrys akcent + `--dr-focus`), invalid (`aria-invalid`: obrys i pasek z lewej w `--dr-error` + ikona „!” + tekst), disabled (opacity .5), readonly (obrys kreskowany, tło `--dr-bg-2`). Wysokość pola 46 px (min), promień 10 px |
| 17 | Okno potwierdzenia, arkusz, szkielet, separator, warianty przycisku | `dr-overlay`, `dr-dialog` (`__title/__desc/__body/__foot/__head`, `--sheet`), `dr-skeleton`, `dr-sep`, `btn--danger`, `btn--ghost`, `btn--icon`, stan `:disabled` | Okno = rodzina 11 z rolą `alertdialog` i stopką akcji. `btn--danger` to obrys koralowy bez wypełnienia (nigdy wypełniony). ≤ 640 px arkusz dosuwa się do dołu |
| 18 | Powłoka panelu, nagłówek strony, panel, komunikaty, stopka publiczna | `dr-app`, `dr-sidebar`, `dr-brand`, `dr-wsl`, `dr-avatar`, `dr-nav`, `dr-nav-link`, `dr-topbar`, `dr-main`, `dr-mobile-header`, `dr-page-head`, `dr-panel`, `dr-notice` (`--error`), `dr-footer`, `dr-skip` | Sidebar 264 px; ≤ 850 px znika, a nawigacja otwiera się pod paskiem mobilnym (`[data-open=true]`). Aktywna pozycja: `aria-current="page"` (tło `--dr-accent-soft`, tekst akcent, pasek 3 px z lewej). Komunikat `role="status"`; błąd `role="alert"` |
| 19 | Rekord z zakładkami i załącznik CV | `dr-record`, `dr-tabs`, `dr-tab`, `dr-record__*`, `dr-file`, `dr-cv-preview`, `dr-cv-text` | Zakładka aktywna: `aria-selected="true"` (tekst akcent + linia 2 px). Podgląd PDF w ramce na białym tle (dokument nie jest przemalowywany). Zapisana treść CV bez pliku: `dr-cv-text` |
| 20 | Oś procesu | `dr-timeline` | `ol`; bieżący etap `aria-current="step"` (żółty punkt z poświatą), wcześniejsze puste z obrysem; data w `time` (mono) |
| 21 | Match Score | `dr-score` (`--inline`), `data-score-band` | Fakt o **aplikacji**, nie CTA. **Skala czerwony → pomarańczowy → żółty → zielony** (decyzja właścicielki 2026-12-28; tak było w aplikacji): `< 40` red, `40–59` orange, `60–79` yellow, `≥ 80` green. Karta: pasek z lewej i pasek postępu w kolorze pasma; w linii: pigułka wypełniona kolorem pasma, tekst `--dr-on-accent` (kontrast 6.0–13.0:1). Liczba zawsze widoczna. Kolory skali tylko dla tego wskaźnika. Podpis „ocena modelu na podstawie tekstów” w wariancie z notką. Zastępuje zapis „neutralnie” z sekcji 15 |
| 22 | Link „wstecz” | `dr-back` | Strzałka + etykieta; hover: tło `--dr-accent-soft`, strzałka 2 px w lewo (wyłączone przy `prefers-reduced-motion`) |
| 23 | Logo firmy i monogram | `dr-logo` (`--lg`), `dr-avatar` | 56 / 80 px, promień 10 / 14 px, tło `--dr-surface-2`; obraz `object-fit: cover`; brak obrazu = inicjały. Ozdoba (`aria-hidden`) |
| 24 | Mapa ofert | `dr-map-layout`, `dr-map`, `dr-pin` | Kontur kraju w `--dr-surface` na siatce kropek; znacznik = pigułka z liczbą ofert; wybrany `aria-pressed="true"` (akcent + poświata). Panel szczegółów obok (≥ 900 px) lub pod mapą |
| 25 | Konfetti po wysłaniu aplikacji | `dr-confetti` | Tylko akcent, kolor tekstu i jedna kropka koloru Build; 30 elementów, 900 ms; `aria-hidden`; wyłączone przy `prefers-reduced-motion`. Uruchamiane wyłącznie po udanym wysłaniu |

### Nowe tokeny v1.2 (w `tokens.css`)

| Token | Wartość | Rola |
| --- | --- | --- |
| `--dr-line-strong` | `#4B5260` | obrys pól formularzy, punktów osi, znaczników mapy, ikon wyboru |
| `--dr-error-soft` | `rgba(255,138,107,.10)` | tło komunikatu błędu, hover `btn--danger` |
| `--dr-backdrop` | `rgba(14,16,19,.72)` | tło pod oknem |
| `--dr-score-red/orange/yellow/green` | `#FF6B79` / `#FFB15C` / `#FFE45B` / `#00C853` | wyłącznie skala Match Score |

### Decyzje właścicielki (2026-12-28)

1. **Tylko tryb ciemny.** Jasnego nie będzie.
2. **Match Score w skali czerwony → zielony**, jak w aplikacji (patrz rodzina 21).
3. **`btn--danger`:** obrys w `--dr-error` zostaje na razie; kolizja z kolorem kategorii Apply nadal otwarta.
4. Trzy wartości bez tokenu dostały nazwy (tabela wyżej).

### Otwarte kwestie tej wersji [?]

1. **`btn--danger`.** Obrys w `--dr-error` (`#FF8A6B`) to ten sam kolor co kategoria Apply (otwarta kwestia v1, punkt 1). Etykieta zawsze nazywa czynność.
2. **Obrys pól `#3A404A`** ma kontrast 1.58:1 z tłem; pola mają dodatkowo mocniejszy obrys `--dr-line-strong` (`#4B5260`, ok. 2.1:1, nadal poniżej 3:1 z SC 1.4.11) **[T]** do decyzji audytora.
3. Nie sprawdzono: czytnika ekranu, nawigacji klawiaturą w oknach (pułapka fokusu realizowana w aplikacji przez Base UI), układu na urządzeniach mobilnych.
