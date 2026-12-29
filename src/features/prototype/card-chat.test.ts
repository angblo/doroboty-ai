import { describe, expect, it } from "vitest";
import { buildCard, completedAreas, detectType, isVague, nextPrompt } from "./card-chat";
import {
  canAskCardMatch,
  initialState,
  missingCardAreas,
  stateSchema,
  transition,
  type Turn,
} from "./model";

const clear =
  "Prowadziłam całość od zdefiniowania zakresu do wdrożenia i mierzyłam efekt co tydzień.";
const t = (key: Turn["key"], answer: string, followUp = false): Turn => ({
  key,
  followUp,
  answer,
});

describe("project chat", () => {
  it("asks for the project, then one question per area", () => {
    expect(nextPrompt([])?.key).toBe("project");
    expect(nextPrompt([t("project", "Asystent AI")])?.key).toBe("scope");
    expect(completedAreas([t("project", "Asystent AI")])).toBe(0);
  });
  it("follows up at most once and only for a vague answer", () => {
    const base = [t("project", "Asystent AI")];
    expect(isVague("Robiłam wszystko")).toBe(true);
    expect(nextPrompt([...base, t("scope", "Robiłam wszystko")])).toMatchObject({
      key: "scope",
      followUp: true,
    });
    expect(nextPrompt([...base, t("scope", clear)])?.key).toBe("decisions");
    const after = [...base, t("scope", ""), t("scope", "", true)];
    expect(nextPrompt(after)?.key).toBe("decisions");
    expect(completedAreas(after)).toBe(1);
  });
  it("builds a card only from the candidate's own answers", () => {
    const turns = [
      t("project", "Asystent AI"),
      t("scope", "Krótko"),
      t("scope", clear, true),
      t("decisions", clear),
      t("aiRole", ""),
      t("aiRole", "", true),
      t("worked", clear),
      t("failed", clear),
    ];
    expect(nextPrompt(turns)).toBeNull();
    const card = buildCard(turns);
    expect(card.scope).toBe(`Krótko ${clear}`);
    expect(card.aiRole).toBe("");
    expect(missingCardAreas({ id: "x", ...card })).toEqual(["aiRole"]);
  });
  it("saves a draft, publishes a card for the candidate and attaches it to an application", () => {
    let s = initialState();
    s = transition(s, { type: "select_person", id: "candidate-anna" });
    const turns = [t("project", "Asystent AI"), t("scope", clear)];
    s = transition(s, { type: "card_draft", turns });
    expect(s.people.find((x) => x.id === "candidate-anna")!.cardDraft?.turns).toHaveLength(2);
    s = transition(s, { type: "card_publish", card: { ...buildCard(turns) } }, undefined, "abc-1");
    const anna = s.people.find((x) => x.id === "candidate-anna")!;
    expect(anna.cards.map((x) => x.id)).toEqual(["card-abc-1"]);
    expect(anna.cardDraft).toBeUndefined();
    const job = s.jobs.find((x) => x.publicationStatus === "published")!;
    s = transition(
      s,
      {
        type: "submit",
        jobId: job.id,
        notes: "",
        generated: "",
        answer: clear,
        consent: true,
        cardIds: ["card-abc-1"],
      },
      undefined,
      "app-1",
    );
    expect(s.applications.find((x) => x.id === "app-1")!.cardIds).toEqual(["card-abc-1"]);
    expect(stateSchema.safeParse(s).success).toBe(true);
  });
  it("rejects a submission that attaches somebody else's card", () => {
    let s = initialState();
    s = transition(s, { type: "select_person", id: "candidate-anna" });
    const job = s.jobs.find((x) => x.publicationStatus === "published")!;
    expect(() =>
      transition(s, {
        type: "submit",
        jobId: job.id,
        notes: "",
        generated: "",
        answer: clear,
        consent: true,
        cardIds: ["card-oskar-1"],
      }),
    ).toThrow();
  });
  it("lets a candidate edit only their own project card", () => {
    let s = initialState();
    s = transition(s, { type: "select_person", id: "candidate-ewa" });
    const own = s.people.find((x) => x.id === "candidate-ewa")!.cards[0];
    s = transition(s, { type: "card_update", card: { ...own, worked: "" } });
    expect(s.people.find((x) => x.id === "candidate-ewa")!.cards[0].worked).toBe("");
    const foreign = initialState().people.find((x) => x.id === "candidate-oskar")!.cards[0];
    expect(() => transition(s, { type: "card_update", card: foreign })).toThrow();
  });
  it("lets the recruiter record whether the card matched the conversation, only after it", () => {
    const base = initialState();
    const ask = (x: (typeof base.applications)[number]) => canAskCardMatch(base, x);
    const ready = base.applications.find(ask)!;
    const early = base.applications.find(
      (x) => !x.events.some((e) => e.stage === "first_conversation_held") && x.cardIds.length > 0,
    )!;
    expect(ready).toBeDefined();
    expect(early).toBeDefined();
    let s = transition(base, { type: "select_person", id: "employer-brightlabs" });
    s = transition(s, { type: "card_match", applicationId: ready.id, value: "partly" });
    expect(s.applications.find((x) => x.id === ready.id)!.cardMatch).toBe("partly");
    expect(() =>
      transition(s, { type: "card_match", applicationId: early.id, value: "yes" }),
    ).toThrow();
    const other = transition(base, { type: "select_person", id: "employer-northstar" });
    expect(() =>
      transition(other, { type: "card_match", applicationId: ready.id, value: "yes" }),
    ).toThrow();
    expect(stateSchema.safeParse(s).success).toBe(true);
  });
  it("limits the conversation to the missing areas when completing an existing card", () => {
    const scope = { areas: ["aiRole", "failed"] as const, skipProject: true };
    expect(nextPrompt([], scope)?.key).toBe("aiRole");
    expect(completedAreas([], scope)).toBe(0);
    const turns = [t("aiRole", clear), t("failed", "Za krótko")];
    expect(nextPrompt(turns, scope)).toMatchObject({ key: "failed", followUp: true });
    const done = [...turns, t("failed", clear, true)];
    expect(nextPrompt(done, scope)).toBeNull();
    expect(completedAreas(done, scope)).toBe(2);
  });
  it("adapts questions to the project type and quotes the candidate's own words", () => {
    expect(detectType("Asystent do zgłoszeń", "")).toBe("assistant");
    expect(detectType("Redesign procesu zgłoszeń", "")).toBe("redesign");
    expect(detectType("Panel analityczny", "wywiady i analiza danych")).toBe("research");
    expect(detectType("Mój projekt", "")).toBe("generic");
    const assistant = [t("project", "Asystent do zgłoszeń")];
    const scopeQ = nextPrompt(assistant)!.text;
    expect(scopeQ.includes("Asystent do zgłoszeń")).toBe(true);
    expect(scopeQ.includes("prompty")).toBe(true);
    const redesign = [t("project", "Redesign procesu zgłoszeń")];
    expect(nextPrompt(redesign)!.text.includes("ekrany")).toBe(true);
    expect(nextPrompt([t("project", "Coś swojego")])!.text.includes("prompty")).toBe(false);
    const withScope = [...assistant, t("scope", clear)];
    const decisions = nextPrompt(withScope)!.text;
    expect(decisions.includes("Prowadziłam całość od zdefiniowania")).toBe(true);
    expect(decisions.includes("rozmów z użytkownikami")).toBe(true);
    const vague = [...assistant, t("scope", "Robiłam wszystko")];
    expect(nextPrompt(vague)!.text.includes("„Robiłam wszystko”")).toBe(true);
  });
});
