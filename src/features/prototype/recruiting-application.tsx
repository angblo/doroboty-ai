import { useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ApplicationRecord } from "./application-record";
import {
  applicationCardStatus,
  canAskCardMatch,
  cardMatchLabels,
  cardMatchValues,
  nextStages,
  profileProjects,
  stageLabels,
  type Application,
} from "./model";
import { usePrototype } from "./store";

export function RecruitingApplication({ application }: { application: Application }) {
  const { state, run } = usePrototype();
  const [note, setNote] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const statusRef = useRef<HTMLSpanElement>(null);
  const pendingFocus = useRef(false);
  const company = state.companies.find((item) => item.id === application.companyId);
  const availableStages = nextStages[application.stage];

  useLayoutEffect(() => {
    if (pendingFocus.current) {
      statusRef.current?.focus();
      pendingFocus.current = false;
    }
  }, [application.stage]);

  return (
    <>
      <ApplicationRecord
        application={application}
        companyName={company?.name ?? ""}
        audience="employer"
        history={application.events}
        projects={profileProjects(state, application)}
        cardStatus={applicationCardStatus(state, application)}
        statusRef={statusRef}
        footer={
          availableStages.length > 0 ? (
            <>
              <p className="record-caption">Notatka zapisze się w historii po zmianie etapu.</p>
              <div className="record-actions">
                {availableStages.map((stage) => (
                  <Button
                    key={stage}
                    variant={stage === "rejected" ? "outline" : "default"}
                    onClick={() => {
                      if (run({ type: "stage", applicationId: application.id, stage, note })) {
                        setNote("");
                        setAnnouncement(`Zapisano etap: ${stageLabels[stage]}.`);
                        pendingFocus.current = true;
                      }
                    }}
                  >
                    {stageLabels[stage]}
                  </Button>
                ))}
              </div>
            </>
          ) : (
            <p className="record-caption">
              {stageLabels[application.stage]}. Brak kolejnych działań w tym procesie.
            </p>
          )
        }
      >
        {canAskCardMatch(state, application) && (
          <section aria-labelledby="card-match-title" className="mb-8">
            <h3 id="card-match-title">Czy karta projektu zgadzała się z rozmową?</h3>
            <p className="record-caption" id="card-match-hint">
              Jedno pytanie, widoczne tylko pracodawcy. Pomaga ocenić, czy karta oddaje to, co
              kandydat faktycznie zrobił.
            </p>
            <div className="flex flex-wrap gap-3" role="group" aria-describedby="card-match-hint">
              {cardMatchValues.map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant={application.cardMatch === value ? "default" : "outline"}
                  aria-pressed={application.cardMatch === value}
                  onClick={() => {
                    if (run({ type: "card_match", applicationId: application.id, value }))
                      setAnnouncement(`Zapisano odpowiedź: ${cardMatchLabels[value]}.`);
                  }}
                >
                  {cardMatchLabels[value]}
                </Button>
              ))}
            </div>
          </section>
        )}
        {availableStages.length > 0 ? (
          <>
            <h3>
              <label htmlFor="recruiting-note">Notatka rekrutacyjna</label>
            </h3>
            <p className="record-caption" id="recruiting-note-hint">
              Widoczna tylko pracodawcy w tym scenariuszu.
            </p>
            <Textarea
              id="recruiting-note"
              aria-label="Notatka rekrutacyjna (widoczna pracodawcy)"
              aria-describedby="recruiting-note-hint"
              maxLength={12000}
              rows={4}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Co warto sprawdzić w rozmowie?"
            />
          </>
        ) : null}
      </ApplicationRecord>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
