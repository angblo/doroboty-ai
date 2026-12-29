import { useState, type FormEvent } from "react";
import { Bot, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cardAreaLabels, cardAreas, missingCardAreas, type Card } from "./model";
import { ProjectChat } from "./project-chat";
import { usePrototype } from "./store";

/** Edycja projektu z profilu w oknie modalnym: formularz albo, dla pustych obszarów, rozmowa z asystentem. */
export function EditProjectButton({ card }: { card: Card }) {
  const { run } = usePrototype();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"form" | "chat">("form");
  const [draft, setDraft] = useState(card);
  const [error, setError] = useState("");
  const missing = missingCardAreas(draft);

  function save(e: FormEvent) {
    e.preventDefault();
    if (!draft.project.trim()) {
      setError("Podaj nazwę projektu.");
      return;
    }
    if (run({ type: "card_update", card: draft })) setOpen(false);
  }

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        aria-label={`Edytuj projekt: ${card.project}`}
        onClick={() => {
          setDraft(card);
          setError("");
          setMode("form");
          setOpen(true);
        }}
      >
        <Pencil aria-hidden="true" />
        Edytuj
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex h-[min(85vh,760px)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl">
          <DialogHeader className="px-6 py-4 pr-14">
            <DialogTitle style={{ fontSize: "1.125rem", lineHeight: 1.3, letterSpacing: 0 }}>
              {mode === "chat" ? "Uzupełnij projekt: rozmowa z asystentem" : "Edytuj projekt"}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Zmiany zapiszą się w Twoim profilu. Rekruterzy zobaczą je od razu, także przy
              wysłanych już aplikacjach.
            </DialogDescription>
          </DialogHeader>
          {mode === "chat" ? (
            <ProjectChat context="profile" existing={draft} onDone={() => setOpen(false)} />
          ) : (
            <form onSubmit={save} className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
                {missing.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/50 p-4 text-sm">
                    <p>
                      Brakuje:{" "}
                      <strong>{missing.map((area) => cardAreaLabels[area]).join(", ")}</strong>.
                      Asystent może o to zapytać w krótkiej rozmowie.
                    </p>
                    <Button type="button" variant="outline" onClick={() => setMode("chat")}>
                      <Bot aria-hidden="true" />
                      Uzupełnij w rozmowie z asystentem
                    </Button>
                  </div>
                )}
                <label className="block space-y-1">
                  <span className="text-sm font-semibold">Nazwa projektu</span>
                  <Input
                    value={draft.project}
                    maxLength={200}
                    onChange={(e) => setDraft({ ...draft, project: e.target.value })}
                  />
                </label>
                {cardAreas.map((area) => (
                  <label key={area} className="block space-y-1">
                    <span className="text-sm font-semibold">{cardAreaLabels[area]}</span>
                    <Textarea
                      rows={3}
                      maxLength={4000}
                      value={draft[area]}
                      onChange={(e) => setDraft({ ...draft, [area]: e.target.value })}
                    />
                  </label>
                ))}
                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
              </div>
              <div className="flex gap-3 border-t px-6 py-3">
                <Button type="submit">Zapisz zmiany</Button>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Anuluj
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
