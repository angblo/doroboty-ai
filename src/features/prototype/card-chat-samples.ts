import type { Turn } from "./model";

/** Przykładowe odpowiedzi do szybkiego testowania czatu w prototypie (przycisk „Uzupełnij losowo”). */
const samples: Record<Turn["key"], string[]> = {
  project: [
    "Panel analityczny dla rekruterów",
    "Asystent do zgłoszeń",
    "Redesign procesu zgłoszeń",
    "Integracja płatności z systemem faktur",
  ],
  scope: [
    "Mój zakres to definicja problemu, kryteria jakości i plan wdrożenia. Implementację wykonał zespół inżynierii.",
    "Odpowiadałem za badania z użytkownikami i prototypy w Figmie. Prompty i integrację przygotował zespół danych.",
  ],
  decisions: [
    "Zdecydowano, że asystent odpowiada tylko na pytania z bazy wiedzy, a resztę przekazuje człowiekowi, zamiast odpowiadać na wszystko.",
    "Wybrałam prosty przepływ w trzech krokach zamiast rozbudowanego kreatora, bo testy pokazały, że użytkownicy gubili się przy pięciu krokach.",
  ],
  aiRole: [
    "Model generował pierwsze wersje odpowiedzi, a zespół oceniał próbki po każdej zmianie promptu. Priorytety ustalałem sam.",
    "Używałam AI do klasyfikowania zgłoszeń i szkicowania treści, a decyzje o zakresie i jakości podejmowałam bez niego.",
  ],
  worked: [
    "Czas pierwszej odpowiedzi spadł o 38%, a odsetek błędnych odpowiedzi w próbce z 12% do 4%.",
    "Po wdrożeniu liczba zgłoszeń wymagających ręcznej obsługi spadła o jedną czwartą w ciągu dwóch miesięcy.",
  ],
  failed: [
    "Pierwsza wersja zmyślała nazwy procedur i wycofaliśmy ją po tygodniu pilotażu. Nie udało się obsłużyć trzech języków.",
    "Model mylił podobne kategorie zgłoszeń, więc dodaliśmy ręczną weryfikację. Nie udało się w pełni zautomatyzować priorytetów.",
  ],
};

export function randomAnswer(key: Turn["key"], avoid = "") {
  const pool = samples[key].filter((x) => x !== avoid);
  return pool[Math.floor(Math.random() * pool.length)] ?? samples[key][0];
}
