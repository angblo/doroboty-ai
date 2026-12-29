# Indeks zrzutów

Zrzuty pochodzą z **naszych własnych studiów** (nie z zewnętrznych serwisów) i są dowodem wyglądu, nie grafiką do wklejania w produkt. Wszystkie wykonane 2026-12-22 w panelu podglądu plików o szerokości 743 px i wysokości 1022 px. **Fonty Space Grotesk i JetBrains Mono nie były załadowane** (podgląd nie pobiera zasobów z sieci), więc tekst pokazany jest w zastępczym kroju systemowym. Poniżej 860 px pas wyróżnionych układa się w jedną kolumnę; układu 3-kolumnowego nie uchwycono.

| ID | Plik | Źródło | Co pokazuje | Na co patrzeć | Ograniczenia |
| --- | --- | --- | --- | --- | --- |
| S01 | `s01-listing-desktop.jpg` | `direction-listing-deep.html`, sekcja „Ekran desktop” | Nawigacja, H1, wyszukiwarka, filtry, pas „Wyróżnione” (3 panele jeden pod drugim) | Raster i gradient koloru kategorii, żółta poświata tylko na pierwszym panelu, dymek, komplet pól w każdym panelu | Układ wąski; dół strony (lista „Wszystkie oferty”) poza kadrem |
| S02 | `s02-rows-and-robots.jpg` | tamże, „Warianty karty” | Wiersz zwykły, wiersz z „Nową”, rodzina 4 robotów z podpisami | Awatar na tle koloru kategorii, pozycje pól, sylwetki robotów | Wiersze w szerokiej ramce 743 px |
| S03 | `s03-offer-dialog.jpg` | tamże, „Okno oferty” | Okno oferty z robotem, polami i jednym CTA | Jedno CTA, brak numeru dopasowania, model pól | Tylko szkic; w tle siatka kropek |
| S04 | `s04-phone.jpg` | tamże, „Telefon” | Ramka telefonu: nawigacja, H1, wyszukiwarka, filtry, jeden wyróżniony panel, jeden wiersz | **Dwa znane problemy:** dymek zasłania etykietę „Wyróżnione”; wiersz listy jest ściśnięty, bo reguły responsywne liczą szerokość okna, nie ramki | To zrzut błędów, nie wzorzec. Poprawki w `assets/components.css` nie były renderowane |
| S05 | `s05-states.jpg` | tamże, „Stany” | Brak wyników (robot neutralny + dymek) i opis „Mało wyróżnionych” | Neutralny robot, dymek z odzyskaniem | Stan „mało wyróżnionych” tylko opisany, bez makiety |

Przed użyciem zrzutu jako wzorca otwórz obraz. Nazwa pliku nie zastępuje obejrzenia. Nie wklejaj zrzutów do produktu ani nie kopiuj z nich elementów jako grafiki.

Brak zrzutów: strona główna kandydata, formularz profilu, szczegóły oferty (pełna strona), profil firmy, panel pracodawcy. Dla landingów patrz pliki w `DoRoboty.ai/landing*` i ich `DESIGN.md` (sekcje weryfikacji).
