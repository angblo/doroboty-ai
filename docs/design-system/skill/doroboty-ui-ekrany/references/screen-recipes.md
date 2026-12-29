# Przepisy na ekrany i bramki przeglądu

Dobieraj kompozycję do zadania. Przepisy rozszerzają kierunek wizualny, nie twierdzą, że każdy ekran został zbadany. Ekrany oznaczone „studium” mają zrzut; pozostałe to propozycje.

## Wejście / strona główna kandydata

Odniesienie: `landing/index.html` i `DESIGN.md` (hero z robotem i dymkami ofert). Brak zrzutu w tym skillu.

- Jedna wiadomość w dużej skali, wyszukiwanie lub CTA blisko niej, oferty widoczne wcześnie.
- Robot z pikseli i dymki ofert to istniejący język landingu. Nie dokładaj trzeciego motywu.
- Jedno CTA: „Załóż bezpłatny profil”.

## Lista ofert (studium, S01, S02, S04)

- Pas „Wyróżnione” + lista „Wszystkie oferty”. Wiersze ze stabilnymi pozycjami pól.
- Licznik wyników, aktywny filtr i reset, stan „brak wyników” (S05).
- Filtry kategorii w pigułkach z licznikami. Na telefonie filtry przewijają się poziomo.
- Testuj ok. 20 wierszy: oceń wysokość, szum znaczników, braki danych i łączną wagę ramek.
- Pasek wyróżnionych nie dopełnia się zwykłymi ofertami.

## Szczegóły oferty

Odniesienie: okno oferty (S03). Pełna strona szczegółów to propozycja bez zrzutu.

- Tytuł, firma i kluczowe warunki tworzą grupę orientacyjną. Czytelna kolumna treści + panel faktów i akcji, gdy szerokość pozwala.
- Jedno CTA „Załóż bezpłatny profil” (kandydat) i ta sama reguła co na liście: bez numeru dopasowania przed aplikacją.
- Nie kopiuj ocen, zniżek ani pilności z innych domen. Nie dopisuj faktów spoza briefu (widełki płacowe, liczba kandydatów).

## Profil firmy

Propozycja, bez zrzutu.

- Tożsamość firmy i fakty przed narracją; te same karty ofert jako lista.
- Roboty platformy pozostają drugorzędne wobec znaku firmy. Obsłuż brak logo (monogram), bez pustego dużego pola.

## Aplikowanie / profil / formularz

Landing: formularz profilu w `landing/index.html`. Propozycja rozszerzająca:

- Kompaktowy nagłówek, grupy pól na powierzchniach, widoczne labele, jedna dominująca akcja.
- Błędy mówią, co naprawić, i nie polegają na samym kolorze (koral to także kategoria Apply, patrz `visual-system.md`).
- Sukces potwierdza, co faktycznie się stało. W demo: komunikat, że dane nie zostały nigdzie wysłane.
- Mały robot tylko w stanie, który coś znaczy, nie przy każdym polu.

## Konto / ustawienia / panel pracodawcy

Propozycja. Zachowaj powłokę, kontrolki i typografię. Gęstość spokojna, bez robotów-ozdób na ekranach roboczych. Zbudowana ścieżka (ogłoszenia → aplikacje → szczegóły aplikacji z decyzją): `reference-implementation/panel-pracodawcy.html`, opis w `design.md`, sekcja 15 (niezweryfikowana wizualnie). Panel pracodawcy ma osobny kierunek w `landing 2` (HUD, Match Score); nie mieszaj go z listingiem kandydata.

## Przypadki skrajne

Używaj najpierw prawdziwej treści, potem tych przypadków.

| Przypadek | Test | Oczekiwane zachowanie |
| --- | --- | --- |
| Długi tytuł | Senior Product Designer / AI Experience Lead — narzędzia dla zespołów operacyjnych | Pełne zawijanie, stabilne pola, brak zmniejszania czcionki pojedynczej karty |
| Długi opis | 2 zdania zamiast jednego | W panelu ucięcie do 3 linii, w wierszu zawijanie |
| Brak opisu | Pole puste | Jawny tekst braku; nie ukrywaj pola ani nie wymyślaj treści |
| Brak firmy lub logo | Monogram | Bez zepsutego obrazka i pustej ramki |
| Wiele lokalizacji | Kilka miast + zdalnie | Dodatkowa linia, poprawna kolejność, brak przewijania poziomego |
| Dużo umiejętności | 7 znaczników | Priorytet lub „+N”; pokaż koszt gęstości |
| Mało wyróżnionych | 0, 1, 2 oferty | Pas skraca się lub znika, bez dopełniania |
| Pusty wynik | Kilka aktywnych filtrów | Wyjaśnij przyczynę i daj reset (robot neutralny + dymek) |
| Wąski kontener | Wiersz w ramce 340 px | Reguły oparte na szerokości kontenera, nie okna (błąd widoczny w S04) |

## Przegląd wyrenderowanego wyniku

Sprawdź pełny widok desktop, wąski widok, gęsty powtarzalny komponent i dolne partie strony. Użyj wymaganych kontroli projektu i nie wnioskuj o produkcyjnym sukcesie z samego statycznego renderu.

Pytania kontrolne:

- Czy interfejs jest rozpoznawalny bez dużych ilustracji (grafit, żółty, siatka kropek, mono-etykiety)?
- Czy tytuł oferty jest pierwszym, co widać, przed znacznikami i wyróżnieniami?
- Czy każda oferta, w panelu, wierszu i oknie, ma te same pola?
- Czy żółty jest jedynym kolorem interfejsu, a kolory kategorii występują tylko w ilustracjach i znacznikach?
- Czy jest jedno CTA, a numeru „dopasowanie” nie ma na ofertach?
- Czy dymek nie zasłania etykiet i tytułu na wąskim panelu?
- Czy tylko jeden efekt ruchu działa naraz i czy `prefers-reduced-motion` go wyłącza?
- Czy focus (2 px akcentu), stan aktywny, brak wyników, błąd walidacji i sukces działają tam, gdzie są zaimplementowane?
- Czy tabele i listy przewijają się we własnym obszarze, zamiast poszerzać stronę?

W podsumowaniu podaj, co faktycznie sprawdzono, i wskaż niezweryfikowane: kontrast tekstu na rastrze, wydajność animacji, fonty, tryb mobilny na prawdziwym urządzeniu, wdrożenie.
