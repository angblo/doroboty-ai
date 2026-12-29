import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Bot, Mic, SendHorizontal, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  areaLabel,
  buildCard,
  completedAreas,
  nextPrompt,
  promptText,
  type ChatScope,
} from "./card-chat";
import { randomAnswer } from "./card-chat-samples";
import {
  cardAreaLabels,
  cardAreas,
  currentPerson,
  missingCardAreas,
  type Card,
  type Turn,
} from "./model";
import { ProjectCards } from "./project-cards";
import { usePrototype } from "./store";

type Context = "profile" | "application";

function Bubble({ from, children }: { from: "assistant" | "me"; children: ReactNode }) {
  if (from === "me")
    return (
      <div className="max-w-[80%] self-end rounded-2xl rounded-br-sm bg-primary/20 px-4 py-2.5 text-sm whitespace-pre-wrap">
        {children}
      </div>
    );
  return (
    <div className="flex max-w-[85%] items-start gap-2 self-start">
      <span
        aria-hidden="true"
        className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"
      >
        <Bot className="size-4" />
      </span>
      <div className="rounded-2xl rounded-tl-sm bg-muted/60 px-4 py-2.5 text-sm">{children}</div>
    </div>
  );
}

/** Rozmowa z asystentem, z której powstaje karta projektu. Prototyp: stałe pytania, bez modelu;
 *  asystent niczego nie dopisuje, odpowiedzi zapisują się po każdym kroku. */
export function ProjectChat({
  context,
  existing,
  onDone,
}: {
  context: Context;
  /** Uzupełnianie istniejącej karty: rozmowa dotyczy tylko jej pustych obszarów. */
  existing?: Card;
  onDone: () => void;
}) {
  const { state, run } = usePrototype();
  const person = currentPerson(state)!;
  const [local, setLocal] = useState<Turn[]>([]);
  const [scope] = useState<ChatScope>(() =>
    existing
      ? {
          areas: missingCardAreas(existing),
          skipProject: true,
          seed: {
            project: existing.project,
            answers: cardAreas.map((area) => existing[area]).filter(Boolean),
          },
        }
      : {},
  );
  const areaCount = scope.areas?.length ?? cardAreas.length;
  const turns = existing ? local : (person.cardDraft?.turns ?? []);
  const setTurns = (next: Turn[]) => {
    if (!existing) return run({ type: "card_draft", turns: next });
    setLocal(next);
    return true;
  };
  const prompt = nextPrompt(turns, scope);
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const done = completedAreas(turns, scope);
  const card = buildCard(turns);
  const preview: Card = existing
    ? { ...existing, ...Object.fromEntries((scope.areas ?? []).map((area) => [area, card[area]])) }
    : { id: "draft", ...card };
  const missing = missingCardAreas(preview);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns.length]);

  function send(skip = false) {
    if (!prompt) return;
    const text = skip ? "" : answer.trim();
    if (prompt.key === "project" && !text) {
      setNote("Podaj nazwę projektu.");
      return;
    }
    if (!skip && !text) {
      setNote("Napisz odpowiedź albo pomiń ten obszar.");
      return;
    }
    const next: Turn[] = [
      ...turns,
      { key: prompt.key, followUp: prompt.followUp, answer: text, question: prompt.text },
    ];
    if (setTurns(next)) {
      setAnswer("");
      setNote("");
    }
  }
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send();
  }
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }
  function undo() {
    setTurns(turns.slice(0, -1));
    setNote("");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-3 border-b px-6 py-2 text-xs text-muted-foreground">
        <span>
          {prompt
            ? `${prompt.key === "project" ? "Start" : `Obszar ${done + 1} z ${areaCount}`}`
            : "Koniec rozmowy"}
          {prompt && prompt.key !== "project" && ` · ${areaLabel(prompt.key)}`}
        </span>
        <progress className="h-1 flex-1" value={done} max={areaCount} aria-label="Postęp rozmowy" />
      </div>
      <div
        ref={scroller}
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-6 py-4"
        aria-live="polite"
      >
        <Bubble from="assistant">
          {existing
            ? `Uzupełnimy projekt „${existing.project}”. Brakuje: ${(scope.areas ?? []).map((area) => cardAreaLabels[area]).join(", ")}. Zapytam tylko o te obszary, a Twoje odpowiedzi dopiszą się do karty. Rekruter zobaczy dokładnie to, co napiszesz. Niczego od siebie nie dopisuję.`
            : "Cześć! Opowiedz mi o jednym projekcie, a z Twoich odpowiedzi przygotuję kartę do profilu. To 5–7 minut. Odpowiedzi zapisują się na bieżąco, więc możesz zamknąć okno i wrócić później. Rekruter zobaczy dokładnie to, co napiszesz, a puste obszary oznaczą kartę jako niepełną. Niczego od siebie nie dopisuję."}
        </Bubble>
        {turns.map((turn, index) => (
          <div key={index} className="flex flex-col gap-3">
            <Bubble from="assistant">{turn.question ?? promptText(turn.key, turn.followUp)}</Bubble>
            <Bubble from="me">{turn.answer || "Pomijam ten obszar."}</Bubble>
          </div>
        ))}
        {prompt ? (
          <Bubble from="assistant">{prompt.text}</Bubble>
        ) : (
          <>
            <Bubble from="assistant">
              To już wszystkie pytania. Z Twoich odpowiedzi przygotowałem kartę projektu, widoczną
              poniżej. Jeśli jest dobrze, zapisz ją.
              {missing.length > 0 &&
                ` Brakuje obszarów: ${missing.map((area) => cardAreaLabels[area]).join(", ")}. Rekruter zobaczy je jako „Nie podano”, a kartę jako niepełną.`}
            </Bubble>
            <div className="self-stretch">
              <ProjectCards defaultOpen projects={[{ card: preview, attached: false }]} />
            </div>
          </>
        )}
      </div>
      {prompt ? (
        <form onSubmit={onSubmit} className="space-y-2 border-t px-6 py-3">
          <div className="flex items-end gap-2 rounded-2xl border border-border bg-muted/30 p-2">
            <Textarea
              aria-label="Twoja odpowiedź"
              rows={2}
              maxLength={4000}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Napisz wiadomość… (Enter wysyła, Shift+Enter nowa linia)"
              className="max-h-32 min-h-0 flex-1 resize-none border-0 bg-transparent shadow-none"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Podyktuj"
              onClick={() =>
                setNote("Dyktowanie jest w prototypie tylko zasymulowane. Wpisz odpowiedź tekstem.")
              }
            >
              <Mic aria-hidden="true" />
            </Button>
            <Button type="submit" variant="outline" size="icon-sm" aria-label="Wyślij wiadomość">
              <SendHorizontal aria-hidden="true" />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-1 text-xs">
            {prompt.key !== "project" && (
              <Button type="button" variant="ghost" size="xs" onClick={() => send(true)}>
                Pomiń ten obszar
              </Button>
            )}
            {turns.length > 0 && (
              <Button type="button" variant="ghost" size="xs" onClick={undo}>
                Cofnij ostatnią odpowiedź
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              size="xs"
              className="ml-auto"
              onClick={() =>
                setAnswer(
                  randomAnswer(prompt.key, turns.find((x) => x.key === prompt.key)?.answer ?? ""),
                )
              }
            >
              <Shuffle aria-hidden="true" />
              Uzupełnij losowo
              <span className="text-[10px] font-normal opacity-70">(na potrzeby prototypu)</span>
            </Button>
          </div>
          {note && (
            <p role="status" className="text-xs text-muted-foreground">
              {note}
            </p>
          )}
        </form>
      ) : (
        <div className="space-y-2 border-t px-6 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              onClick={() => {
                if (
                  existing
                    ? run({ type: "card_update", card: preview })
                    : run({ type: "card_publish", card })
                )
                  onDone();
              }}
            >
              {existing
                ? "Zapisz uzupełnienia"
                : context === "application"
                  ? "Zapisz projekt i dołącz do aplikacji"
                  : "Zapisz projekt w profilu"}
            </Button>
            <Button type="button" variant="outline" onClick={undo}>
              Cofnij ostatnią odpowiedź
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="ml-auto"
              onClick={() => (existing ? setLocal([]) : run({ type: "card_discard" }))}
            >
              Zacznij od nowa
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            {existing
              ? "Zamknięcie okna anuluje uzupełnianie: nic nie zapisze się w projekcie."
              : "Zamknięcie okna nie kasuje odpowiedzi. Karta zostanie jako szkic."}
          </p>
        </div>
      )}
    </div>
  );
}

/** Przycisk i okno modalne: czat tworzy projekt bez opuszczania bieżącej strony. */
export function AddProjectButton({ context }: { context: Context }) {
  const { state } = usePrototype();
  const person = currentPerson(state)!;
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        {person.cardDraft?.turns.length ? "Dokończ rozpoczętą kartę" : "Dodaj projekt"}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex h-[min(85vh,760px)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl">
          <DialogHeader className="px-6 py-4 pr-14">
            <DialogTitle style={{ fontSize: "1.125rem", lineHeight: 1.3, letterSpacing: 0 }}>
              Nowy projekt: rozmowa z asystentem
            </DialogTitle>
            <DialogDescription className="text-xs">
              {context === "application"
                ? "Projekt zapisze się na Twoim profilu i dołączy do tej aplikacji. Zostajesz na tej stronie."
                : "Projekt zapisze się na Twoim profilu."}
            </DialogDescription>
          </DialogHeader>
          <ProjectChat context={context} onDone={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
