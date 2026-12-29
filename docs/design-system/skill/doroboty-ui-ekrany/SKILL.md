---
name: doroboty-ui-ekrany
description: >-
  Buduje ekrany i komponenty DoRoboty.ai (listing ofert, pas wyróżnionych, karta oferty, okno oferty, stany puste, widok mobilny, kolejne ekrany w tym samym języku) w stylu ustalonym ze studium „listing w języku landingu”: grafit + żółty #FFC72C, Inter i JetBrains Mono, siatka kropek, roboty z pikseli w kolorach kategorii Build/Apply/Lead, komiksowa ekspresja tylko w pasie wyróżnionych. Zawiera system wizualny, przepisy na ekrany, brief postaci, tokeny, zrzuty i listę przeglądu. Używaj zawsze, gdy Angela prosi o ekran, widok, kartę, listę ofert, job board, makietę lub stronę DoRoboty.ai, o roboty-ilustracje, dymki, panele komiksowe albo o „ten styl z landingu”, nawet jeśli nie nazwie skilla.
---

# DoRoboty UI: ekrany w stylu „listing w języku landingu”

Buduj jedną spójną rodzinę ekranów: **konstrukcja z landingu DoRoboty.ai, ilustracje-roboty z pikseli, czytelne porównanie prawdziwych informacji**. Zachowaj produkt, tożsamość, treść i zakres, o który poprosiła użytkowniczka. Case jest fikcyjny (AI Product Heroes 3.0), więc firmy, oferty i liczby są zawsze wymyślone i tak oznaczone.

Odpowiadaj po polsku i krótko. Artefakty zapisuj w folderze projektu, nie w katalogu skilla. Stosuj konwencje kodu i dokumentacji projektu.

## Przeczytaj dowody, potem wybierz kompozycję

Przeczytaj [system wizualny](references/visual-system.md) i [indeks zrzutów](references/screenshots.md). Otwórz obrazy do zadania: S01 (lista), S02 (wiersze i roboty), a dla pracy responsywnej S04 (telefon, uwaga: zawiera znane błędy). Nie zastępuj oglądania obrazów samymi nazwami plików.

Przeczytaj [przepisy na ekrany i bramki przeglądu](references/screen-recipes.md) dla wymaganego typu ekranu. Przeczytaj [brief postaci](references/character-brief.md), gdy tworzysz, rozszerzasz lub zlecasz roboty.

Źródłami nadrzędnymi są pliki projektu, jeśli istnieją: `DoRoboty.ai/landing*/DESIGN.md`, `styles.css`, `oferty.html`, `LANDING_BRIEF.md`, `DR-CTX.md`. Gdy się różnią od tego skilla, wygrywają pliki projektu, a różnicę zgłoś jednym zdaniem.

Zrzuty w skillu to dowody z naszych studiów, nie grafika do produktu. Nie wklejaj ich do interfejsu.

## Ustal poziom ekspresji

Jeśli użytkowniczka go nie podała, użyj domyślnego i powiedz o tym:

- **Poziom 1, Spokojny:** układ jak `oferty.html`, tylko robot-awatar i znacznik kategorii.
- **Pośredni (domyślny):** pas „Wyróżnione” w panelach komiksowych + spokojna lista pod spodem.
- **Poziom 2, Ekspresyjny:** panele także w innych miejscach (strona główna, sekcje). Tylko na wyraźną prośbę.

## Zachowaj ciągłość

Przejrzyj istniejącą nawigację, komponenty, tokeny, zasoby i prawdziwą treść przed edycją. Użyj frameworka i wspólnych elementów projektu. Zmapuj kierunek na natywne tokeny, zamiast dodawać nowe wartości dla pojedynczego ekranu. Prośba o jeden ekran nie upoważnia do przebudowy całej aplikacji.

W nowym projekcie użyj domyślnych wartości ze skilla bez pytania o każdy token. [assets/tokens.css](assets/tokens.css) dostarcza zmienne (klasa `.doroboty-theme`), [assets/components.css](assets/components.css) punkt wyjścia dla pasa i wiersza, a [assets/robots.js](assets/robots.js) rodzinę robotów. To start, nie kompletna biblioteka. Kopiuj potrzebne zasoby do projektu i trzymaj ścieżki względne.

## Wspólna gramatyka

1. **Konstrukcja niesie charakter.** Grafit (nigdy czerń), nieprzezroczyste powierzchnie, ramki 1 px, promienie z landingu (karta 14 px, pigułki 999 px, tag 6 px), siatka kropek w tle. Głębia z odcieni i linii, bez ciężkich cieni.
2. **Ekspresja poza powtarzalnymi faktami.** Komiksowa warstwa (raster, dymek, kolorowy robot) tylko w pasie wyróżnionych i stanach pustych. Wyniki, szczegóły, formularze i konto mają spokojną gęstość.
3. **Jedna hierarchia koloru.** Żółty `#FFC72C` to jedyny kolor interfejsu: CTA, aktywny filtr, światło krawędzi. Kolory kategorii (Build, Apply, Lead) występują tylko w ilustracjach, rastrze paneli, kropkach filtrów i znacznikach.
4. **Jedna rodzina bezszeryfowa + mono.** Inter do treści i nagłówków, JetBrains Mono do etykiet. Osobowość z skali i kompozycji, nie z ozdobnego kroju.
5. **Roboty to autorskie postacie, nie tło.** Trzy sylwetki w kolorach kategorii, żółte oczy, bez konturów i połysku. Umieszczaj je w panelach wyróżnionych, awatarach i stanach, nie przy każdym polu.
6. **Porównuj informacje przed obrazami.** Każda oferta, w panelu, wierszu i oknie, ma te same pola: stanowisko, opis (1 zdanie), firma · miasto · tryb · poziom, kategoria, 2–3 umiejętności, świeżość. Pozycje pól są stałe.
7. **Zachowaj pełne tytuły i uczciwe braki.** Długi tytuł się zawija, nie zmniejszaj czcionki pojedynczej karty. Brak danych pokazuj tekstem, nie wymyślaj wartości.
8. **Tłumacz zasady produktu, nie tylko wygląd.** Brak numeru „dopasowanie” na ofertach (Match Score ocenia aplikację, a nie ofertę). Jedno CTA „Załóż bezpłatny profil” na stronie kandydata. Brak widełek płacowych (nie ma ich w briefie). Nie wymyślaj „najczęściej wybierane” ani opinii jako dowodu. Etykieta „Wyróżnione” jest neutralna; jeśli płatne, nazwij uczciwie „Promowane”.

Te zasady to wybrany kierunek z praktycznymi domyślnymi wartościami, nie oficjalne tokeny. Konkretne kolory kategorii, układ paneli i dymek były propozycjami studium i nie zostały indywidualnie zatwierdzone. Rób spójne wybory w obrębie kierunku i krótko wskaż istotne odstępstwa.

## Zbuduj wskazany ekran

Wybierz kompozycję z zadania, nie z gotowego szkicu:

| Zadanie | Przydatna kompozycja | Rola robotów |
| --- | --- | --- |
| Zaprosić i zorientować | Duży komunikat, wyszukiwarka lub CTA blisko niego, oferty wcześnie | Robot z landingu i dymki ofert (istniejący język) |
| Porównać wyniki | Pas „Wyróżnione” + stabilne wiersze, filtry kategorii | Awatary w wierszach, duże roboty w panelach |
| Ocenić ofertę | Okno lub kolumna treści + panel faktów i akcji | Awatar obok tytułu |
| Poznać firmę | Tożsamość firmy, fakty, oferty jako te same karty | Roboty drugorzędne wobec znaku firmy |
| Założyć profil lub edytować | Zwarta powłoka, grupy pól, jedna akcja | Mały robot w sensownym stanie, jeśli pomaga |

Na wąskich ekranach przebuduj kompozycję zamiast skalować desktop. Pas zwija się do jednej karty, filtry przewijają się poziomo, wiersze mają reguły oparte na szerokości kontenera (nie okna), a dymek nie zasłania etykiet.

Wdrożenie ma działające kontrolki. Jeśli artefakt jest tylko studium wizualnym, oznacz propozycje i niedziałające próbki. Nie zmieniaj zachowania domeny tylko po to, żeby ekran wyglądał jak szkic.

## Przejrzyj wyrenderowany wynik

Sprawdź zamierzony układ desktop i wąski, w tym dolne partie i gęsty powtarzalny komponent. Porównaj z zrzutami S01–S05: hierarchię koloru, geometrię, tytuł oferty, rolę robotów i strefę tekstu. Użyj prawdziwej treści i przypadków skrajnych z [przepisów](references/screen-recipes.md) (długi tytuł z polskimi znakami, brak opisu, wiele umiejętności, 0–2 wyróżnione, brak wyników). Te przypadki mają zmieniać zawijanie i wysokość, nie wymuszać mniejszej czcionki ani poziomego przewijania.

Zweryfikuj kontrolki i stany potrzebne w przepływie: fokus, aktywny, wyłączony, ładowanie, brak wyników, błąd walidacji, odzyskanie, sukces. Znaczenie oceniaj osobno od koloru. Zrzuty nie dowodzą dostępności, konwersji, animacji ani pełnego trybu mobilnego.

Gdy podgląd wizualny nie działa albo fonty się nie ładują, powiedz wprost, co sprawdziłaś, a czego nie.

Oddając wynik, wskaż w 2–3 zdaniach: co powstało, jakie wybory trzymają ekran w tej rodzinie, co faktycznie sprawdzono, jakie są istotne luki i jaką decyzję musi podjąć użytkowniczka (np. kolizja koralu z kolorem błędu, kryterium „Wyróżnione”, nowe pole opisu w formularzu publikacji).
