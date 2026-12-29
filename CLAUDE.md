@AGENTS.md

Start with npm ci and npm run dev. Do not infer work from historical course material. Keep durable task notes in docs/tasks and review the actual diff before claiming completion.

## UI work is based on the DoRoboty.ai design system

The only visual authority is `docs/design-system/` (a versioned copy of the shared `doroboty-design-system`; see its `VERSION`). Read [GUI.md](GUI.md), then `docs/design-system/AGENTS.md`, `docs/design-system/design.md` and `docs/design-system/skill/doroboty-ui-ekrany/SKILL.md`. Copy tokens from `docs/design-system/skill/doroboty-ui-ekrany/assets/`; do not rewrite values from memory.

The earlier Poster People kit (paper, pink, Geist Serif, hand-drawn people) was removed on purpose. Do not restore it.

Restyle only: preserve hash routes, copy, Zod schemas, persona data, localStorage and all application/employer workflows. Missing components are added to the design system first (then copied here), never invented ad hoc in screens. Validate at desktop/mobile widths and with keyboard/state checks, run ./scripts/verify, update FEATURES.md only for behavior changes and report actual evidence.
