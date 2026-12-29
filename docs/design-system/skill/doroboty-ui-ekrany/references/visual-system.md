# System wizualny

## Zamysł i status dowodów

Kierunek to ciemny, nowoczesny listing pracy z AI w języku Waszych landingów (`DoRoboty.ai/landing`, `landing 2`, `landing 3`), z komiksową warstwą ograniczoną do pasa wyróżnionych ofert: kolorowe roboty z pikseli, raster, jeden dymek. Studium z 2026-12-22 (pliki `direction-listing-deep.html`, `direction-landing-evolved.html`) rozwinęło go z landingu po odrzuceniu dwóch wcześniejszych kierunków: papierowo-retro (grube kontury, nieprzyjemnie „stare”) i gładkiego gradientowego (szkło, pastelowe gradienty, „nie ten vibe”).

Trzymaj trzy kategorie osobno:

- **Zmierzone:** wartości odczytane z kodu (`landing/styles.css`, `landing/DESIGN.md`) dla nazwanych elementów. To czytanie plików, nie pomiar wyrenderowanej strony.
- **Zaobserwowane:** to, co widać na zrzutach S01–S05 (nasze studium, nie zewnętrzny serwis).
- **Propozycja:** wszystko, co dołożyło studium (kolory kategorii, panele, dymek, raster, układ wiersza). To startowe decyzje, nie zatwierdzone przez użytkowniczkę poszczególne wartości.

Zrzuty w `references/screenshots/` powstały w panelu podglądu o szerokości 743 px, **bez pobranych fontów** (Inter i JetBrains Mono zastąpione fontami systemowymi) i nie pokazują układu 3-kolumnowego pasa (poniżej 860 px panele układają się jeden pod drugim). Patrz `screenshots.md`.

## Pomiary źródłowe (z kodu landingu)

| Element | Wartość |
| --- | --- |
| Tło, powierzchnie | `#1C1F24` / `#22262C` / `#2A2F37` / hover `#30363F` |
| Linie | `#3A404A`, ramki 1 px |
| Tekst, tekst wtórny | `#EDEAE3` / `#A2A8B1` |
| Akcent | `#FFC72C`, hover `#FFD45C`, tekst na akcencie `#1C1F24` |
| Błąd | `#FF8A6B` |
| Karta oferty | promień 14 px, padding 16 px, ramka 1 px linii |
| Przycisk i filtr | promień 999 px |
| Tag umiejętności | promień 6 px |
| Okno, formularz | promień 18 px |
| Fonty | Inter (treść, nagłówki), JetBrains Mono (etykiety, wersaliki, tracking +0.08em) |
| Rozmiary | gutter 16 px; sekcja `clamp(88px,12vw,160px)`; nawigacja 68 px |
| Tło | siatka kropek `rgba(166,173,184,.10)` co 28 px |

## Domyślne ustawienia implementacyjne

Używaj, gdy projekt nie ma zgodnego systemu ani wyraźnej decyzji. Plik `assets/tokens.css` odzwierciedla te role, ale niczego nie stosuje automatycznie.

| Rola | Wartość startowa | Uwagi |
| --- | --- | --- |
| Tło strony | `--dr-bg` grafit, nigdy czerń | Z landingu |
| Powierzchnie | `--dr-surface` | Karty, okna, pola |
| Akcja główna | `--dr-accent` + ciemny tekst | Jedyny kolor interfejsu: CTA, aktywny filtr, światło krawędzi |
| Kolory kategorii | Build `#7CC8FF`, Apply `#FF8A6B`, Lead `#6EE0B0` | **Propozycja.** Tylko ilustracje, raster paneli, kropki filtrów, znaczniki `pill` |
| Aktywny filtr | Wypełnienie akcentem | Taki sam sygnał jak CTA, więc nie mieszaj z „wybranym” w innych miejscach |
| Cień | Brak; poświata tylko na pierwszym panelu wyróżnionych | Głębia z odcieni grafitu i linii |
| Focus | Obrys 2 px akcentu, odstęp 3 px | Z landingu |
| Siatka kropek | Tło sekcji | W panelach przechodzi w raster w kolorze kategorii (10 px) |

**Kolizja kolorów (nierozstrzygnięta):** koral Apply `#FF8A6B` to ten sam kolor co `--dr-error`. Nie używaj koralu jako koloru błędu w tym samym widoku co kategoria Apply, dopóki użytkowniczka nie wybierze rozwiązania (np. brzoskwinia dla Apply albo inny odcień błędu).

Nie dawaj każdej kategorii osobnego nasyconego tła karty. Kolor kategorii pozostaje drugorzędny wobec akcji i stanu. Status biznesowy zawsze ma etykietę tekstową, sam kolor go nie tłumaczy.

## Typografia i rytm

Jedna rodzina bezszeryfowa (Inter) plus mono do etykiet. Nie zastępuj jej fontem ozdobnym. Zakres rozmiarów z landingu: H1 `clamp(2.6rem,7.5vw,6.5rem)`, H2 `clamp(2rem,5vw,4rem)`, treść 17–18 px, etykiety mono 12 px.

| Rola na listingu | Rozmiar | Waga |
| --- | --- | --- |
| H1 strony listingu | `clamp(30px,5vw,52px)` | 700 |
| Tytuł oferty w panelu | 19 px | 700 |
| Tytuł oferty w wierszu | 17 px | 700 |
| Opis (1 zdanie) | 13.5–14 px | 400 |
| Meta (firma · miasto · tryb · poziom) | 13–13.5 px | 400, kolor wtórny |
| Znaczniki | 12 px; kategoria mono 10.5 px | 400–500 |

Odstępy: karta 16 px, między wierszami 10 px, szczelina pasa 8 px. Nie ściskaj pojedynczego długiego tytułu, żeby wyrównać wysokości kart.

## Gramatyka komponentów

### Karta oferty (panel i wiersz)

Te same pola wszędzie (zob. `SKILL.md`). Trzy strefy: tożsamość obiektu (robot-awatar w kolorze kategorii), dominujący tytuł z opisem i metą, znaczniki. Wiersz ma po prawej świeżość i strzałkę. Kategoria to znacznik obok umiejętności, nie zamiast opisu. Braki pokazuj tekstem (np. „Brak informacji o poziomie”), nie pustym miejscem.

### Pas „Wyróżnione”

Trzy równe panele w jednej szczelinie. Panel: raster 10 px w kolorze kategorii, gradient koloru kategorii 20% → przezroczysty, robot 104 px w prawym dolnym rogu, treść po lewej (≈72% szerokości). Tylko pierwszy panel: żółta poświata i dymek robota. Etykieta sekcji w mono. Jeśli wyróżnionych jest mniej niż trzy, pokaż tyle, ile jest; przy zerze pas znika.

### Kontrolki i formularze

Wyszukiwarka i filtry w pigułkach, przycisk główny żółty, obrysowy dla akcji drugorzędnych. Natywne komponenty projektu pozostają nadrzędne. Aktywny filtr, nawigacja i CTA mają osobne, czytelne sygnały. Pola: stały label, błąd obok pola, jedna czytelna kolejna akcja, dane zachowane przy błędach.

### Okno oferty

Klik w ofertę otwiera `<dialog>` z robotem, polami modelu i jednym CTA „Załóż bezpłatny profil”. Szczegóły oferty poza modelem nie są częścią demo.

### Ekspresja i obraz

Roboty to autorskie postacie w pikselach, nie wypełniacz tła. Ekspresja skupia się w pasie wyróżnionych i stanach pustych. Lista pod spodem pozostaje spokojna.

## Rozpoznawalny dryf

Popraw, gdy ekran staje się:

- ogólnym „miękkim dashboardem”: szkło, gradient na każdej powierzchni, pastelowe tła (to był nasz odrzucony wariant „Smooth Robo”),
- papierowo-retro: grube kontury i twarde cienie (nasz odrzucony wariant „Robo-Comic Panel”),
- GTA-podobny: róż, fiolet, zachód słońca, palmy, logo „VI”, pozy postaci,
- przeładowany: kolorowy raster i dymki na każdej karcie, kilka efektów ruchu naraz,
- bez kolorów: roboty szare albo brak kategorii, co niszczy identyfikację.

Tożsamość ma przetrwać po usunięciu dużych ilustracji: grafit, żółty akcent, siatka kropek, mono-etykiety i pigułki.
