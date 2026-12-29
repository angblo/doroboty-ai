# Plan wydania: powrót do poprzedniej wersji, odzyskanie działania i wykrywanie błędów

Aplikacja jest statyczną stroną (bez serwera i bazy danych) z zmyślonymi danymi, publikowaną na Netlify lub podobnym hostingu. Osobą odpowiedzialną jest właścicielka projektu.

## 1. Powrót do poprzedniej wersji

- Każda publikacja na hostingu zapisuje się jako osobne wdrożenie, a poprzednie pozostają na liście wdrożeń. **Powrót to ponowne ustawienie wcześniejszego wdrożenia jako aktualnego** (w panelu hostingu), albo ponowna publikacja wcześniejszego commita z Git. Dokładne kliknięcia sprawdzimy w aktualnej dokumentacji hostingu przy publikacji.
- Nie ma bazy danych, więc nie ma danych serwera do cofania.
- Zapisy odwiedzających są tylko w ich przeglądarkach. Po powrocie do wersji ze starszymi danymi scenariusza (`SEED_VERSION` w `src/features/prototype/storage.ts`) zapis z nowszej wersji jest ignorowany, a scenariusz zaczyna się od początku. Dane są zmyślone, więc to akceptowalne.
- Punkt wyjścia w Git: commit `f25ecb7` (kod gotowy do publikacji), gałąź `gotowosc-do-publikacji`.

## 2. Plan odzyskania działania (gdy strona nie działa)

1. Otwórz adres w oknie prywatnym przeglądarki i na innym urządzeniu (czy to nie problem tylko Twojej przeglądarki).
2. W panelu hostingu sprawdź status ostatniego wdrożenia i jego log (wskaże błąd budowania).
3. Jeśli problem zaczął się po ostatniej publikacji: wróć do poprzedniego wdrożenia (punkt 1) i sprawdź stronę według `docs/smoke-plan.md`.
4. Jeśli nie pomaga lub hosting nie działa: opublikuj ponownie z repozytorium (`npm ci`, `npm run build`, wgraj folder `dist`) albo poczekaj na przywrócenie usługi przez hosting.
5. Poinformuj prowadzącego szkolenia, jeśli link jest potrzebny do oddania zadania.

## 3. Wykrywanie błędów (minimum)

- Aplikacja nie ma narzędzia do raportowania błędów i **nie zapisuje tekstów wpisanych przez użytkowników** (zasada projektu: nie logować prywatnego tekstu). Nie dodajemy zewnętrznych narzędzi, bo wymagałyby konta, mogłyby kosztować i wysyłałyby dane poza hosting.
- Błędy wykrywamy trzema sposobami: (a) lista kontrolna `docs/smoke-plan.md` po każdej publikacji, (b) log wdrożenia w panelu hostingu (pokazuje błędy budowania), (c) zgłoszenia od odwiedzających do właścicielki projektu.
- Dla prototypu szkoleniowego z kilkoma odwiedzającymi to wystarcza. Przy prawdziwych użytkownikach trzeba by dodać monitoring i alert do konkretnej osoby.
