# AGENTS.md — design system DoRoboty.ai

Instrukcja dla agentów (Claude, Codex i inne) korzystających z tego design systemu. Odpowiadaj po polsku i krótko.

## 1. Kontekst

DoRoboty.ai to **fikcyjny** polski portal pracy dla osób pracujących z AI (case kursowy AI Product Heroes 3.0). Każda osoba, firma, oferta i liczba jest wymyślona. Nigdy nie mieszaj tego z faktami o prawdziwych portalach bez oznaczenia źródła.

Kontekst (firma, kategorie Build/Apply/Lead, słownik: np. **aplikacja** = zgłoszenie kandydata) jest w `DR-CTX.md` i `DR-GUIDE.md` w projekcie `DoRoboty.ai` (tylko do odczytu). Rozróżniaj obserwację, deklarację, hipotezę i cel.

## 2. Mapa folderu

To jest **samodzielny folder design systemu**, wspólne źródło dla projektów DoRoboty.ai. Projekty (np. `DoRoboty.ai`, `doroboty-ai-fork-tydzien-3`) czerpią z niego style i komponenty. **Nie edytuj tu nic na potrzeby jednego projektu**: zmiany w systemie robimy tylko świadomie (sekcja 8) i podbijamy `VERSION`. Opis zawartości: `README.md`.

## 3. Design system: obowiązkowe wejście

**Każdy ekran, komponent lub makieta DoRoboty.ai poza landingami musi być zbudowany na tym design systemie.** Nie wymyślaj nowego stylu, kolorów, fontów ani odstępów. Nie przepisuj wartości z pamięci: kopiuj z plików.

### Kolejność pracy (nie pomijaj kroków)

1. **Przeczytaj `design.md`** (dokumentacja komponentów). Najpierw „Indeks rodzin” i „Fundament” (tokeny, typografia, układ), potem karty rodzin, których dotyczy zadanie. Oznaczenia `[K] [S] [R] [?] [T]` mówią, co jest potwierdzone w kodzie, a co propozycją lub luką.
2. **Przeczytaj `skill/doroboty-ui-ekrany/SKILL.md`**, potem z `references/`: `visual-system.md`, `screen-recipes.md` (przepis na dany typ ekranu i przypadki skrajne) oraz `character-brief.md`, jeśli dotykasz robotów. **Obejrzyj** zrzuty S01–S05 z `references/screenshots/` (nazwy plików nie wystarczą).
3. **Sprawdź, czy komponent już istnieje** w `design.md`. Jeśli tak, użyj go i nie twórz drugiej wersji. Jeśli nie, złóż go z istniejących tokenów i rodzin.
4. **Zacznij od kodu, który działa.** Skopiuj potrzebne pliki z `skill/doroboty-ui-ekrany/assets/` (`tokens.css`, `components.css`, `robots.js`) i wzoruj się na `reference-implementation/` (listing, oferta, dane). Korzystaj z tych samych klas i zmiennych `--dr-*`. Ścieżki w projekcie trzymaj względne.
5. **Użyj prawdziwych danych testowych** z `reference-implementation/src/offers-data.js` (24 oferty fikcyjne, w tym przypadki skrajne: długi tytuł, brak opisu, brak poziomu). Nie wpisuj danych „na sztywno” w HTML.
6. **Zbuduj ekran** wg przepisu ze `screen-recipes.md`. Domyślny poziom ekspresji: **pośredni** (komiksowe panele tylko w pasie „Wyróżnione”, spokojna lista pod spodem). Wyższy poziom tylko na wyraźną prośbę.
7. **Zweryfikuj** (sekcja 6) i **zdaj raport** (sekcja 7).

### Pierwszeństwo źródeł

1. Pliki landingów w projekcie `DoRoboty.ai` (`landing*/DESIGN.md`, `styles.css`, `LANDING_BRIEF.md`) są nadrzędne **dla landingów i dla wspólnych tokenów** (kolory, fonty, promienie). Jeśli `styles.css` landingu różni się od `skill/doroboty-ui-ekrany/assets/tokens.css`, wygrywa landing: zgłoś różnicę jednym zdaniem i zaproponuj aktualizację dokumentacji.
2. W pozostałych sprawach (listing, oferta, panele, wiersze, filtry, roboty-awatary, stany puste) wygrywa ``.
3. Jeśli `design.md` i skill różnią się między sobą, wygrywa `design.md` (jest nowsza i opiera się na kodzie), a różnicę zgłoś.

## 4. Zasady, które obowiązują zawsze

- **Kolory:** jedyny kolor interfejsu to żółty `#FFC72C`. Kolory kategorii (Build `#7CC8FF`, Apply `#FF8A6B`, Lead `#6EE0B0`) wolno użyć **tylko** w ilustracjach robotów, rastrze paneli, kropkach filtrów i znacznikach kategorii. Nie koloruj nimi przycisków, linków ani tekstu interfejsu. Tło to grafit `#1C1F24`, nigdy czerń.
- **Fonty:** Inter (treść) + JetBrains Mono (etykiety, wersaliki). Żadnych innych.
- **Ekspresja komiksowa** (raster, dymek, duży robot, poświata) tylko w pasie „Wyróżnione” i stanach pustych. Poświata żółta tylko na pierwszym panelu. Wyniki, szczegóły, formularze i konto są spokojne.
- **Ta sama struktura oferty wszędzie** (panel, wiersz, okno, strona): stanowisko, opis (1 zdanie), firma · miasto · tryb · poziom, kategoria, umiejętności, świeżość. Brak danych pokazuj tekstem („Brak opisu oferty.”, „Poziom nieokreślony”, „Nie podano”), nie pomijaj pól.
- **Długie tytuły zawijaj, nie zmniejszaj czcionki.** Żadnego poziomego przewijania strony.
- **Zasady produktowe:**
  - nie pokazuj liczby ani procentu „dopasowanie” na ofercie (Match Score ocenia **aplikację**, nie ofertę);
  - jedno CTA „Załóż bezpłatny profil” na stronie kandydata;
  - nie wymyślaj widełek płacowych ani statystyk typu „najczęściej wybierane”;
  - etykieta „Wyróżnione” jest neutralna; jeśli to płatna promocja, nazwij ją „Promowane”.
- **Dane i marki:** wszystko fikcyjne i oznaczone („Oferta przykładowa”, „Treść przykładowa”, stopka demo). Nie używaj prawdziwych firm ani znaków.
- **Bez podobieństwa do GTA VI:** nie dodawaj palm, zachodów słońca, skyline'u, trójki różowy-fiolet-turkus ani oznaczeń „VI”. 
- **Nie używaj** kierunków odrzuconych przez Angelę (papier/tusz, gradienty/szkło; materiały zostały w `DoRoboty.ai/design-system/studies/rejected/`) ani stylu z kursowego skilla `poster-people-ui` (jasny papier, różowe CTA, ludzkie ilustracje). Z tamtego skilla przejęta jest wyłącznie **struktura pracy**, nie wygląd.
- **Roboty:** siatka 12×12, trzy sylwetki A/B/C w kolorach kategorii + neutralny A (`#EDEAE3`) w stanach pustych. Nowa poza lub robot tylko wg `character-brief.md`. Ilustracje są dekoracyjne (`aria-hidden`).

## 5. Decyzje nierozstrzygnięte (nie decyduj samodzielnie)

Zgłoś je Angeli i poczekaj, jeśli zadanie ich dotyka:

1. Kolor Apply `#FF8A6B` jest identyczny z `--dr-error`. Przy formularzach i walidacji kolor nie odróżni błędu od kategorii.
2. Obrysy `#3A404A` mają kontrast 1.58:1 z tłem (pole wyszukiwania, filtry): prawdopodobnie poniżej 3:1 (WCAG 1.4.11).
3. Nazwa i kryterium „Wyróżnione” vs „Promowane”; czy wyróżnione oferty znikają z listy poniżej.
4. Wynagrodzenie: dziś zawsze „Nie podano”.
5. Pole opisu oferty (1 zdanie) wymaga nowego pola w formularzu publikacji.
6. Docelowe ilustracje robotów (kto rysuje, licencja, więcej póz).

Pełna lista: ostatnia sekcja `design.md`.

## 6. Weryfikacja przed oddaniem

Sprawdź wyrenderowany wynik, nie sam kod:

- desktop (≥ 1024 px) i wąski ekran (≈ 390 px), **także dolne partie strony**;
- przypadki skrajne z `screen-recipes.md`: długi tytuł z polskimi znakami, brak opisu, brak poziomu, wiele umiejętności, 0–2 wyróżnione oferty, brak wyników, nieistniejąca oferta;
- stany kontrolek potrzebne w przepływie: fokus, aktywny, wyłączony, brak wyników, błąd;
- fokus widoczny i niezasłonięty przez sticky nawigację; `prefers-reduced-motion` dla animacji;
- kontrast nowych par kolorów (≥ 4.5:1 dla tekstu, ≥ 3:1 dla granic komponentów); nie opieraj się na samym kolorze;
- jeśli zmieniasz dane lub komponenty: `python reference-implementation/build.py` i sprawdź, że oba pliki wynikowe się budują; `node --check` na skrypcie wbudowanym w HTML.

Nie deklaruj zgodności z WCAG na podstawie statycznego przeglądu. Gdy podgląd nie ładuje fontów (zapasowe fonty zmieniają proporcje) albo czegoś nie dało się sprawdzić, napisz to wprost.

## 7. Raport końcowy (2–4 zdania)

Podaj: co powstało, które komponenty z design systemu użyto, co faktycznie sprawdzono (a czego nie), oraz decyzję, którą musi podjąć Angela. Nie opisuj każdego kroku.

## 8. Utrzymanie design systemu

- Zmieniasz lub dodajesz komponent: zaktualizuj w jednym zadaniu (a) kod w `reference-implementation/src/` i `assets/`, (b) kartę w `design.md` (z oznaczeniem `[K]` dopiero, gdy wartość jest w kodzie), (c) `screen-recipes.md`, jeśli zmienia się przepis.
- Nowa wartość wizualna bez tokenu jest błędem: najpierw token w `tokens.css` i w dokumentacji, potem użycie. Wartości zapisane na sztywno w prototypie (`#cfd2d8`, `#4a515c`, `rgba(28,31,36,.78)`) są znanym długiem: nie powielaj ich w nowym kodzie, użyj tokenu lub zaproponuj nazwę.
- Nie edytuj plików wynikowych `oferty-listing.html` i `oferta.html` ręcznie, tylko `src/`.
- Skill `.skill` jest kopią do instalacji. Edytuj katalog `skill/doroboty-ui-ekrany/`, a paczkę odnów dopiero na prośbę.
- Nie wysyłaj dokumentacji ani zasobów do Figmy ani innych narzędzi bez prośby.
- Landingi i pliki kontekstu (`DR-CTX.md`, `DR-GUIDE.md`) leżą poza tym folderem; zmieniaj je tylko na wyraźną prośbę.

## 9. Gdy czegoś brakuje

Brak danych lub niejasna zasada: napisz, czego brakuje, i zaproponuj opcję oznaczoną jako propozycja. Nie zgaduj tokenów, nazw ani zasad. Jeśli zadanie wymaga ekranu spoza zakresu dokumentacji (strona główna kandydata, profil firmy, formularz aplikowania, panel pracodawcy), zbuduj go z istniejących rodzin i **oznacz nowe elementy jako propozycje do dopisania** do dokumentacji.
