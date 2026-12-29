# Design system DoRoboty.ai (v1)

System wizualny i komponenty dla **listingu ofert, strony oferty i kolejnych ekranów w tym samym języku**. Wywodzi się z landingu projektu DoRoboty.ai: grafit + żółty `#FFC72C`, Inter i JetBrains Mono, siatka kropek, roboty z pikseli. Case jest fikcyjny (AI Product Heroes 3.0): firmy, oferty i liczby są wymyślone.

Zasady pracy z tym folderem dla agentów: [`AGENTS.md`](AGENTS.md).

## Co jest w środku

| Ścieżka | Co to jest | Kiedy tego użyć |
| --- | --- | --- |
| `design.md` | **Dokumentacja komponentów v1**: tokeny, typografia, układ, 14 rodzin komponentów, dostępność, otwarte kwestie | Zawsze pierwsze. Źródło prawdy o tym, jak wygląda i działa każdy komponent |
| `skill/doroboty-ui-ekrany/SKILL.md` | Skill „jak budować ekrany”: gramatyka, kompozycje, przegląd wyniku | Przy budowie każdego nowego ekranu |
| `skill/doroboty-ui-ekrany/references/` | System wizualny, przepisy na ekrany (z przypadkami skrajnymi), brief robotów, zrzuty referencyjne S01–S05 | Gdy potrzebujesz szczegółów do konkretnego ekranu lub robota |
| `skill/doroboty-ui-ekrany/assets/` | `tokens.css`, `components.css`, `robots.js`: gotowy fundament do skopiowania | Do kodu: **kopiuj, nie przepisuj wartości z pamięci** |
| `skill/doroboty-ui-ekrany.skill` | To samo co katalog `skill/doroboty-ui-ekrany/`, spakowane do zainstalowania w Claude | Tylko do instalacji skilla; nie edytuj, edytuj katalog |
| `skill/doroboty-ui-ekrany/assets/components-extended.css` | **Komponenty rozszerzone v1.2** (rodziny 16–25: formularze, okna, powłoka panelu, rekord z CV, oś procesu, Match Score, logo firmy, mapa, konfetti). Propozycja do akceptacji | Gdy ekran wymaga czegoś spoza listingu i oferty |
| `reference-implementation/` | Działający listing, strona oferty i **panel pracodawcy** (ogłoszenia → aplikacje → szczegóły) + źródła + `build.py` | Punkt startowy dla nowych ekranów; wzorzec zachowania komponentów |

## Jak otworzyć działający przykład

Otwórz `reference-implementation/oferty-listing.html` w przeglądarce. Karty prowadzą do `oferta.html#N` (N = numer oferty 0–23). Oba pliki muszą leżeć w jednym folderze. Fonty ładują się z Google Fonts, więc offline zobaczysz fonty zapasowe i inne proporcje tekstu.

## Jak przebudować przykład po zmianie

Źródła są w `reference-implementation/src/`:

- `offers-data.js` — dane ofert, kategorie (`CAT`), siatki robotów (`G`), funkcje pomocnicze;
- `employer-data.js` — ogłoszenia pracodawcy i aplikacje kandydatów (panel pracodawcy; wymaga `offers-data.js`);
- `listing.src.html` — listing;
- `oferta.src.html` — strona oferty;
- `panel.src.html` — panel pracodawcy (3 ekrany, routing po `#`).

W plikach `*.src.html` znacznik `/*@DATA*/` jest zastępowany treścią `offers-data.js`, a w panelu dodatkowo `/*@EDATA*/` treścią `employer-data.js`. Przebudowa:

```
cd reference-implementation
python build.py
```

Wynik: `oferty-listing.html`, `oferta.html`, `panel-pracodawcy.html` i `komponenty-rozszerzone.html` (podgląd rodzin 16–25 z działającymi stanami) (pliki wynikowe, nie edytuj ich ręcznie).

## Wersja i status

- **v1**, 2026-12-22. Status dokumentacji: wersja do oceny (nie zaakceptowana formalnie).
- Opisuje **prototyp**, nie produkt. Nie ma publicznego API komponentów.
- Otwarte decyzje (kolizja koralu Apply z kolorem błędu, kontrast obrysów, nazwa „Wyróżnione/Promowane”, wynagrodzenie) są na końcu `design.md`. Dopóki ich nie rozstrzygnięto, **nie wybieraj za Angelę**: zgłoś pytanie.

## Pochodzenie tej kopii

Wyciągnięte 2026-12-28 z `DoRoboty.ai/design-system/` jako samodzielny folder, z którego czerpią kolejne projekty (m.in. `doroboty-ai-fork-tydzien-3`). Oryginał w `DoRoboty.ai/` pozostał bez zmian. Pominięto materiały historyczne: `studies/` (w tym odrzucone kierunki), `research/` (moodboard, zrzuty serwisów). Są dalej w `DoRoboty.ai/design-system/`.
