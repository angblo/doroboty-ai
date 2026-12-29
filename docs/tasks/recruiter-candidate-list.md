# Recruiter candidate list: many candidates, filters, grouping

Context: prototype test of EXP-4 (card in candidate profile). Step 1 shows how a recruiter handles a larger pipeline before the project card is added. Stan: wykonane 2026-12-28, bez kroków 2 i 3.

## What changed

- Data: two extra BrightLabs offers (`ux-designer-asystenci-ai` Apply/Design, `ai-engineer-integracje-llm` Build/Engineering), 15 fictional candidates (`people.json`, flag `demo`), 15 seeded applications (`data/pipeline.json`; stage path per application, `cardStatus`).
- Model: `cardStatus` (`complete` / `incomplete` / `none`, default `none`) on applications; `demo` flag hides seeded candidates from the person picker.
- UI (`ApplicationsPage`, recruiter mode): grouped by offer with counts, filters (offer, category, stage, card status), sort (Match Score, newest, oldest), clear filters, result count.

## Notes

- `cardStatus` is only a placeholder for step 2 (the real project card). New applications submitted by candidates get `none`.
- Saved browser state is not overwritten: use Settings → Reset scenario to load the seed (the old save has two candidates).
- `npm test` and Playwright were not run in the sandbox (native binaries); `tsc --noEmit` passed and the seed was validated against the schema.

## Step 2: project profile in the application record

- Model: `cards` on the person (project + `scope`, `decisions`, `aiRole`, `worked`, `failed`; empty = not provided); the application only holds `cardIds` of the candidate's own cards (validated). Status (`complete`, `incomplete`, `none`) is derived by `applicationCardStatus` from the attached cards.
- UI: Projects tab (first) in `ApplicationRecord`: the whole profile, attached projects first and marked, `Nie podano` for empty areas; status badge in the recruiter header and list. No summary (removed by decision, Angela).
- Seed: `data/cards.json` (9 candidates, 18 cards, some incomplete); `data/pipeline.json` has `cardIds`. Settings → Reset scenario loads them.
- Not run in the sandbox: `npm test`, Playwright. `tsc` passed; seed, ownership validation and ordering checked with a compiled script.

## Seed version

- `SEED_VERSION` in `storage.ts`: a save written under another version is ignored on load, so changed seed data shows after a plain refresh (no manual reset). Bump it whenever seed data changes. Local edits made on the old version are dropped (export first in Settings if needed).
- Not run in the sandbox: `npm test`.

## Step 3: candidate chat creates a project card

- `card-chat.ts`: fixed questions per area, one follow-up for a vague answer (under 8 words), `nextPrompt`, `buildCard` (only the candidate's own answers).
- Model: `person.cardDraft` (turns), actions `card_draft`, `card_discard`, `card_publish` (new id `card-<id>`), `submit.cardIds` (validated against the candidate's own cards).
- UI: `project-chat.tsx` (`AddProjectButton` opens the chat in a modal, no route), mic icon on Dictate (stub), `card-chat-samples.ts` for the Fill randomly test button, My projects section in the profile, project picker in the application form (a card created there is attached automatically). No cards: the application can still be sent (decision A, with a notice).
- Not run in the sandbox: `npm test`; logic tests (`card-chat.test.ts`, `model.test.ts`) passed with a Node shim for `vitest`, except one assertion using a matcher the shim lacks.

## Step 4: card vs conversation question

- Model: `application.cardMatch` (`yes` / `partly` / `no`, optional), action `card_match` (own company's employer only; allowed after `first_conversation_held` and only with an attached card), helper `canAskCardMatch`.
- UI: question block in `RecruitingApplication` above the recruiting note. Seed data has no answers.
- Not run in the sandbox: `npm test`; logic checked with the Node shim for `vitest`.

## Edit modal: complete in a conversation

- `ProjectChat` takes `existing` (a card): the conversation is limited to its empty areas (`ChatScope` in `card-chat.ts`, `nextPrompt`/`completedAreas` with `areas`, `skipProject`), answers live in local state and are merged with `card_update` on Save.
- UI: `project-edit.tsx` shows a banner with the button when the form has empty areas; the chat replaces the form in the same modal.

## Questions adapted to the answers (simulated)

- `card-chat.ts`: `detectType` (keywords; the project name weighs more), banks of questions per type (`assistant`, `redesign`, `research`, `integration`, `generic`), `contextualQuestion` quotes a clause of the earlier answer (decisions quote the scope, failed quotes worked) and the vague answer in the follow-up. No model, key or network call; unknown projects fall back to generic questions with the project name.
- The asked question is stored in the turn (`turn.question`, optional), so the history shows the exact wording after reload.
- Not run in the sandbox: `npm test`; logic checked with the Node shim for `vitest`.

