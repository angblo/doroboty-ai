# Brief postaci: roboty DoRoboty.ai

## Co ustala studium

Roboty to jedyny nośnik „komiksowości” w tym kierunku. Są potomkami robota z pikseli z landingu (`landing/DESIGN.md`, rewizje 2–4: 15×18 pikseli, białe, szare i żółte). Studium dodało rodzinę trzech sylwetek 12×12 w kolorach kategorii. Zobacz S01, S02, S04.

Zaobserwowane cechy (z naszych zrzutów): płaskie wypełnienia bez konturu, ciemny wizjer z żółtymi oczami, anteny i uszy jako rozpoznawalne różnice między sylwetkami, ostre krawędzie pikseli (`crispEdges`).

Propozycja (nie zatwierdzona przez użytkowniczkę): trzy sylwetki, przypisanie do kategorii, kolory kategorii, dymki.

## Rodzina

| Kategoria | Sylwetka | Kolor | Charakter (propozycja) |
| --- | --- | --- | --- |
| Build | A: wizjer i antena | `#7CC8FF` | Konstruktor, spokojny, skupiony |
| Apply | B: kwadratowa głowa z uszami | `#FF8A6B` | Praktyk, otwarty, rozmowny |
| Lead | C: antena z flagą | `#6EE0B0` | Przewodnik, pewny, patrzy do przodu |
| Neutralny | A w `#EDEAE3` | biel | Stany puste, błędy, komunikaty systemowe |

Kod: `assets/robots.js`.

## Reguły dla nowych postaci i póz

- Ten sam język: siatka pikseli (12×12 dla ikon i awatarów, większa dla scen), 3–4 kolory, żółte oczy `#FFC72C`, ciemny wizjer `#1C1F24`. Bez konturu, gradientów, połysku i 3D.
- Różnicuj sylwetką (antena, uszy, flaga), nie tylko kolorem, żeby kategorie dało się odróżnić także bez koloru.
- Dodawaj stany przez oczy i usta, nie przez zmianę stylu: neutralne, mrugnięcie, zdziwienie (brak wyników), zadowolenie (potwierdzenie), zmęczenie lub zakłopotanie (błąd). Kolor błędu nie zastępuje etykiety.
- Nowa sylwetka musi czytelnie wyglądać w 46 px (awatar) i 104 px (panel). Sprawdź w rzeczywistym rozmiarze.
- Bez tekstu, logo i ikon interfejsu w grafice. Tekst renderuj w UI.
- Bez cech GTA VI ani żadnej innej rozpoznawalnej postaci: palmy, zachód słońca, ludzkie postacie w pozach z okładek.

## Użycie wg zadania

| Zastosowanie | Kompozycja |
| --- | --- |
| Panel wyróżnionej oferty | Robot kategorii 104 px, prawy dolny róg, strefa tekstu po lewej |
| Awatar w wierszu listy | Robot 46 px w kwadracie z tłem koloru kategorii (ok. 14% krycia) |
| Okno oferty | Awatar 64 px obok tytułu |
| Brak wyników | Robot neutralny + dymek z podpowiedzią odzyskania |
| Potwierdzenie | Mały gest zadowolenia + tekst mówiący, co się stało |
| Pierwszy panel wyróżnionych | Dymek (maks. 3–4 słowa), jedyny w pasie |
| Powtarzalne karty i pola formularza | Zwykle bez dodatkowej ilustracji poza awatarem |

Minimalny zestaw: trzy roboty kategorii + neutralny + dwa stany (zdziwienie, zadowolenie). Nie generuj dużej biblioteki, zanim ekran jej nie potrzebuje.

## Ponowne użycie, generowanie, zlecanie

Najpierw sprawdź istniejące zasoby (`landing/assets/logo.svg`, robot z pikseli w `landing/main.js`). Jeśli pasują, użyj ich. Do nowych póz najprościej rozszerzyć siatki w `assets/robots.js`. Do większych scen użyj dostępnego narzędzia do obrazów lub zleć ilustrację.

Przykładowy brief do generatora (dostosuj):

> Original pixel-art robot character sprite for a job board, [category] robot, [pose/state]. Flat colors only, no outline, no gradients, no gloss, no 3D. Dark visor with two small yellow (#FFC72C) square eyes, body in [category colour], [distinguishing feature: antenna / ear panels / flag]. Crisp square pixels on a 12×12 grid, transparent background. No text, no logo, no interface elements.

Jeśli wynik jest rastrem, nie nazywaj go wektorem. Zachowaj źródło i eksporty w strukturze zasobów projektu.

Obejrzyj zapisany wynik w rzeczywistym rozmiarze na desktopie i wąskim układzie: czytelność sylwetki, kontrast wizjera, paleta, spójność z resztą rodziny.
