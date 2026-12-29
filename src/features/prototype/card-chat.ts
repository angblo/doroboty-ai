import { cardAreas, cardAreaLabels, type Card, type CardArea, type Turn } from "./model";

type ChatKey = Turn["key"];
export const MIN_CLEAR_ANSWER_WORDS = 8;

/** Typy projektów, dla których asystent ma własne, bardziej konkretne pytania (symulacja, bez modelu). */
export type ProjectType = "assistant" | "redesign" | "research" | "integration" | "generic";

const keywords: Record<Exclude<ProjectType, "generic">, RegExp[]> = {
  assistant: [/asystent/, /chatbot/, /\bbot\b/, /\bllm\b/, /prompt/, /rag\b/, /obsług/, /model\b/],
  redesign: [
    /redesign/,
    /\bux\b/,
    /\bui\b/,
    /interfejs/,
    /ekran/,
    /przepływ/,
    /prototyp/,
    /makiet/,
    /design/,
    /proces zgłosze/,
  ],
  research: [
    /badani/,
    /wywiad/,
    /ankiet/,
    /analiz/,
    /raport/,
    /panel analit/,
    /dane\b/,
    /eksperyment/,
  ],
  integration: [
    /integracj/,
    /\bapi\b/,
    /płatnoś/,
    /wdroż/,
    /automatyz/,
    /klasyfikator/,
    /system/,
    /pipeline/,
  ],
};
const typeOrder = ["assistant", "redesign", "research", "integration"] as const;

/** Odpowiedzi kandydata znane do tej pory (nazwa projektu pierwsza); `seed` zastępuje ją przy uzupełnianiu karty. */
function context(turns: Turn[], scope: ChatScope) {
  const project =
    turns.find((x) => x.key === "project")?.answer.trim() || scope.seed?.project.trim() || "";
  const answers = [
    ...(scope.seed?.answers ?? []),
    ...turns.filter((x) => x.key !== "project").map((x) => x.answer),
  ];
  return { project, text: `${project} ${answers.join(" ")}`.toLowerCase() };
}

export function detectType(project: string, text: string): ProjectType {
  const own = project.toLowerCase();
  let best: ProjectType = "generic";
  let bestScore = 0;
  for (const type of typeOrder) {
    // nazwa projektu waży więcej niż reszta odpowiedzi
    const score = keywords[type].reduce(
      (sum, re) => sum + (re.test(own) ? 2 : 0) + (re.test(text) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      best = type;
      bestScore = score;
    }
  }
  return best;
}

/** Pierwszy fragment zdania, do ok. 10 słów, bez urwania w pół wyrażenia. */
function clause(value: string, words = 10) {
  const first = value
    .trim()
    .replace(/\s+/g, " ")
    .split(/[.;]|, (?:a|ale|natomiast) /)[0];
  return shorten(first, words);
}

function shorten(value: string, words = 12) {
  const parts = value.trim().replace(/\s+/g, " ").split(" ");
  const cut = parts
    .slice(0, words)
    .join(" ")
    .replace(/[.,;:!?…]+$/, "");
  return parts.length > words ? `${cut}…` : cut;
}

type Names = { inP: string; nameP: string };
type Bank = Record<CardArea, (n: Names) => string>;

const banks: Record<ProjectType, Bank> = {
  generic: {
    scope: ({ inP }) =>
      `Jaki był Twój zakres ${inP}, a jaki zespołu? Podaj swoją rolę i konkretne zadania.`,
    decisions: ({ inP }) =>
      `Jakie decyzje ${inP} były Twoje? Napisz, co wybrano zamiast czego i dlaczego.`,
    aiRole: ({ inP }) =>
      `Jak wyglądała Twoja współpraca z AI ${inP}? Do czego go użyto, a co zostało zrobione bez niego?`,
    worked: ({ inP }) =>
      `Co się udało ${inP}? Podaj rezultat, najlepiej z liczbą lub konkretnym efektem.`,
    failed: ({ inP }) =>
      `Co się nie udało ${inP} albo gdzie AI się pomyliło? Opisz konkretny przypadek.`,
  },
  assistant: {
    scope: ({ inP }) =>
      `${cap(inP)}: jaka część była Twoja (np. zakres funkcji, kryteria jakości odpowiedzi, plan wdrożenia), a jaka zespołu (np. prompty, integracja, dane)?`,
    decisions: ({ inP }) =>
      `Opisz konkretny przypadek ${inP}, w którym na podstawie rozmów z użytkownikami lub danych (np. z obsługi, typowych poprawek) rozstrzygnięto o zakresie funkcji. Co było Twoją decyzją i co wybrano zamiast czego?`,
    aiRole: ({ inP }) =>
      `Jak wyglądała praca z modelem ${inP}: kto pisał i poprawiał prompty, jak sprawdzano jakość odpowiedzi i co zostało zrobione bez AI?`,
    worked: ({ inP }) =>
      `Co się udało ${inP}? Podaj liczbę lub efekt, np. czas pierwszej odpowiedzi, odsetek błędnych odpowiedzi, odciążenie zespołu.`,
    failed: ({ inP }) =>
      `Opisz jedną sytuację ${inP}, gdy asystent się mylił albo gdy trzeba było ograniczyć zakres (koszty, jakość danych, ograniczenia techniczne). Co z tym zrobiono?`,
  },
  redesign: {
    scope: ({ inP }) =>
      `${cap(inP)}: które części były Twoje (np. badania, przepływy, ekrany, prototyp), a które zespołu?`,
    decisions: ({ inP }) =>
      `Opisz sytuację, gdy ${inP} zmieniono rozwiązanie po testach lub rozmowach z użytkownikami. Co o tym zdecydowało i co było alternatywą?`,
    aiRole: ({ inP }) =>
      `Czy i jak użyto AI ${inP} (np. w badaniach, pomysłach, prototypach)? Co zostało zrobione bez niego?`,
    worked: ({ nameP }) =>
      `Po czym wiadomo, że ${nameP} się udał? Podaj metrykę lub obserwację, np. liczbę kroków, czas, liczbę zgłoszeń.`,
    failed: ({ inP }) =>
      `Co ${inP} nie wyszło albo z czego trzeba było zrezygnować (czas, koszty, ograniczenia techniczne)? Opisz jeden przypadek.`,
  },
  research: {
    scope: ({ inP }) =>
      `${cap(inP)}: jakie były pytania badawcze, jaka próba i dane oraz które części analizy były Twoje?`,
    decisions: ({ nameP }) =>
      `Jaką decyzję produktową lub projektową umożliwiły wyniki: ${nameP}? Co dzięki nim zmieniono?`,
    aiRole: ({ inP }) =>
      `Do czego użyto AI ${inP} (np. synteza, kodowanie wypowiedzi, analiza) i jak sprawdzano jego wnioski?`,
    worked: ({ inP }) =>
      `Co się udało ${inP}? Podaj efekt, np. decyzję podjętą dzięki wynikom, liczbę objętych osób lub danych.`,
    failed: ({ inP }) =>
      `Jakie ograniczenia miały dane lub badanie ${inP} (próba, jakość danych, błędy) i co z nimi zrobiono?`,
  },
  integration: {
    scope: ({ inP }) =>
      `${cap(inP)}: które elementy były Twoje (np. architektura, integracja, testy), a które wykonał ktoś inny?`,
    decisions: ({ inP }) =>
      `Jaka decyzja techniczna lub zakresowa ${inP} była Twoja i dlaczego? Co było alternatywą i co zadecydowało (koszty, jakość danych, technika)?`,
    aiRole: ({ inP }) =>
      `Jak użyto AI ${inP} (np. kod, klasyfikacja, testy) i co sprawdzano ręcznie?`,
    worked: ({ inP }) =>
      `Co się udało ${inP}? Podaj efekt z liczbą, np. czas, liczbę obsłużonych zgłoszeń, spadek błędów.`,
    failed: ({ inP }) =>
      `Co ${inP} nie zadziałało albo gdzie AI się pomyliło? Opisz jeden przypadek i co z nim zrobiono.`,
  },
};
function cap(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export const questions: Record<ChatKey, string> = {
  project: "Jak nazywa się projekt, który chcesz opisać? Wystarczy krótka nazwa.",
  scope: banks.generic.scope({ inP: "w tym projekcie", nameP: "projekt" }),
  decisions: banks.generic.decisions({ inP: "w tym projekcie", nameP: "projekt" }),
  aiRole: banks.generic.aiRole({ inP: "w tym projekcie", nameP: "projekt" }),
  worked: banks.generic.worked({ inP: "w tym projekcie", nameP: "projekt" }),
  failed: banks.generic.failed({ inP: "w tym projekcie", nameP: "projekt" }),
};

export const followUps: Record<CardArea, string> = {
  scope: "Doprecyzuj: które zadania były Twoje, a które zespołu? Wymień dwa lub trzy konkretne.",
  decisions: "Doprecyzuj: jaką jedną decyzję pamiętasz najlepiej i co było alternatywą?",
  aiRole: "Doprecyzuj: jakiego narzędzia AI użyto i do jakiego konkretnego zadania?",
  worked: "Doprecyzuj: po czym wiadomo, że się udało? Podaj liczbę lub przykład.",
  failed: "Doprecyzuj: co dokładnie poszło źle i co z tym zrobiono?",
};

export type Prompt = { key: ChatKey; followUp: boolean; text: string };

/** Odpowiedź jest ogólnikowa, gdy ma mniej niż kilka słów; asystent dopytuje wtedy najwyżej raz. */
export function isVague(answer: string) {
  return answer.trim().split(/\s+/).filter(Boolean).length < MIN_CLEAR_ANSWER_WORDS;
}

/** Tekst bez kontekstu (starsze szkice bez zapisanego pytania). */
export function promptText(key: ChatKey, followUp: boolean) {
  return followUp && key !== "project" ? followUps[key] : questions[key];
}

export type ChatScope = {
  areas?: readonly CardArea[];
  skipProject?: boolean;
  /** Istniejąca karta, której obszary uzupełniamy: nazwa projektu i już podane odpowiedzi. */
  seed?: { project: string; answers: string[] };
};

/** Pytanie dopasowane do tego, co kandydat już napisał: typ projektu, nazwa, cytat z jego słów. */
function contextualQuestion(
  key: CardArea,
  followUp: boolean,
  turns: Turn[],
  scope: ChatScope,
  previous?: string,
) {
  const ctx = context(turns, scope);
  const type = detectType(ctx.project, ctx.text);
  const names: Names = {
    inP: ctx.project ? `w projekcie „${shorten(ctx.project, 8)}”` : "w tym projekcie",
    nameP: ctx.project ? `projekt „${shorten(ctx.project, 8)}”` : "projekt",
  };
  if (followUp) {
    const lead = previous?.trim()
      ? `Odpowiedź „${shorten(previous)}” jest dość ogólna. `
      : "Nie widzę jeszcze konkretu. ";
    return `${lead}${followUps[key]}`;
  }
  let lead = "";
  const quoteFrom: Partial<Record<CardArea, CardArea>> = { decisions: "scope", failed: "worked" };
  const from = quoteFrom[key];
  const quoted = from && turns.find((x) => x.key === from && !x.followUp)?.answer.trim();
  if (from && quoted && !isVague(quoted))
    lead = `W Twojej odpowiedzi o obszarze „${cardAreaLabels[from]}” pojawiło się: „${clause(quoted)}”. `;
  return `${lead}${banks[type][key](names)}`;
}

/** Kolejne pytanie albo `null`, gdy wszystkie obszary są omówione. Asystent niczego nie dopisuje.
 *  `scope` zawęża rozmowę do wybranych obszarów (uzupełnianie istniejącej karty, bez nazwy projektu). */
export function nextPrompt(turns: Turn[], scope: ChatScope = {}): Prompt | null {
  const areas = scope.areas ?? cardAreas;
  const keys: ChatKey[] = scope.skipProject ? [...areas] : ["project", ...areas];
  for (const key of keys) {
    const first = turns.find((x) => x.key === key && !x.followUp);
    if (!first || (key === "project" && !first.answer.trim()))
      return {
        key,
        followUp: false,
        text: key === "project" ? questions.project : contextualQuestion(key, false, turns, scope),
      };
    if (key === "project") continue;
    const asked = turns.some((x) => x.key === key && x.followUp);
    if (isVague(first.answer) && !asked)
      return {
        key,
        followUp: true,
        text: contextualQuestion(key, true, turns, scope, first.answer),
      };
  }
  return null;
}

/** Ile obszarów rozmowy jest już zamkniętych. */
export function completedAreas(turns: Turn[], scope: ChatScope = {}) {
  const areas = scope.areas ?? cardAreas;
  const current = nextPrompt(turns, scope);
  if (!current) return areas.length;
  return current.key === "project" ? 0 : areas.indexOf(current.key);
}

export function buildCard(turns: Turn[]): Omit<Card, "id"> {
  const join = (key: ChatKey) =>
    turns
      .filter((x) => x.key === key)
      .map((x) => x.answer.trim())
      .filter(Boolean)
      .join(" ");
  return {
    project: join("project"),
    scope: join("scope"),
    decisions: join("decisions"),
    aiRole: join("aiRole"),
    worked: join("worked"),
    failed: join("failed"),
  };
}

export function areaLabel(key: ChatKey) {
  return key === "project" ? "Projekt" : cardAreaLabels[key];
}
