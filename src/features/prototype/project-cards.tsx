import { useState, type ReactNode } from "react";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cardAreaLabels, cardAreas, missingCardAreas, type Card } from "./model";

type Project = { card: Card; attached: boolean };

function ProjectCard({
  card,
  attached,
  defaultOpen = false,
  actions,
}: Project & { defaultOpen?: boolean; actions?: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  const incomplete = missingCardAreas(card).length > 0;
  const bodyId = `project-${card.id}`;
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-border bg-muted/35 p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <h4 className="text-lg font-semibold">{card.project}</h4>
        {(attached || incomplete) && (
          <div className="flex flex-wrap justify-end gap-2">
            {attached && <Badge variant="default">Dołączony do tego zgłoszenia</Badge>}
            {incomplete && <Badge variant="secondary">Karta niepełna</Badge>}
          </div>
        )}
      </div>
      <div id={bodyId} className="flex flex-col gap-3">
        {(open ? cardAreas : (["scope"] as const)).map((area) => (
          <div key={area}>
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              {cardAreaLabels[area]}
            </p>
            {card[area].trim() ? (
              <p className={open ? "text-sm" : "line-clamp-3 text-sm"}>{card[area]}</p>
            ) : (
              <p className="text-sm text-muted-foreground italic">Nie podano</p>
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen(!open)}
        >
          {open ? "Zwiń" : "Zobacz więcej"}
        </Button>
        {actions}
      </div>
    </li>
  );
}

/** Candidate projects as stacked cards; a card expands in place to show all five areas. */
export function ProjectCards({
  projects,
  defaultOpen = false,
  actions,
}: {
  projects: Project[];
  defaultOpen?: boolean;
  actions?: (card: Card) => ReactNode;
}) {
  return (
    <ul className="mt-6 grid list-none gap-4 p-0">
      {projects.map((project) => (
        <ProjectCard
          key={project.card.id}
          {...project}
          defaultOpen={defaultOpen}
          actions={actions?.(project.card)}
        />
      ))}
    </ul>
  );
}

/** Podgląd pełnej karty w oknie modalnym, bez opuszczania bieżącej strony. */
export function ProjectPreviewButton({ card }: { card: Card }) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={`Podgląd projektu: ${card.project}`}
          />
        }
      >
        <Eye aria-hidden="true" />
        Podgląd
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{card.project}</DialogTitle>
          <DialogDescription>
            Tak rekruter zobaczy ten projekt. Opis pochodzi od kandydata.
          </DialogDescription>
        </DialogHeader>
        {cardAreas.map((area) => (
          <div key={area}>
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              {cardAreaLabels[area]}
            </p>
            {card[area].trim() ? (
              <p className="text-sm whitespace-pre-wrap">{card[area]}</p>
            ) : (
              <p className="text-sm text-muted-foreground italic">Nie podano</p>
            )}
          </div>
        ))}
      </DialogContent>
    </Dialog>
  );
}
