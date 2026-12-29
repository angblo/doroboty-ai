# Restyle to the DoRoboty.ai design system

## Intent

Replace the Poster People visual direction (light paper, pink, Geist Serif, hand-drawn people) with the DoRoboty.ai design system (`docs/design-system/`, dark only: graphite, yellow `#FFC72C`, Inter + JetBrains Mono, pixel robots). **Restyle only**: routes, copy, interactions, data and workflows are unchanged.

## Done

- Removed the Poster People kit (`docs/design-system/agent-kit` and its guides), the `design-system:check` / `design-system:dev` scripts and their use in `npm run check`.
- `docs/design-system/` is now a versioned copy of the shared `doroboty-design-system` (see `VERSION`), including the v1.2 extended components (forms, dialogs, app shell, record/CV, timeline, Match Score, logo, map, confetti).
- Token layer: `tokens.css` keeps the `--gui-*` names and the `--pp-*` aliases in `src/app/marketplace-components.css`; values now come from the design system. The neutral scale is inverted for the dark theme.
- Fonts: Inter (variable) and JetBrains Mono through `@fontsource-variable/inter` and `@fontsource/jetbrains-mono` (bundled by Vite, no remote requests). Geist Serif and `people.png` removed.
- Base components: button (pill, outline/danger variants), badge (mono pill), checkbox, inputs (stronger field contour), company logo tile (light tile for logo contrast).
- Brand: new `BrandMark` (robot logo) and `src/app/icon.svg`. The people illustration is replaced by `RobotArt` (Build/Apply/Lead pixel robots); alt text updated to describe robots.
- Match Score keeps the red → green bands (decision 2026-12-28).
- e2e style assertions updated: body background `rgb(28, 31, 36)`, card radius 14px, contour colour `rgb(58, 64, 74)`.

## Behaviour register

FEATURES.md reviewed: no behaviour, route, role or data change, so no update needed. The only copy change is the illustration alt text.

## Acceptance (to be run on a machine with network access)

1. `npm install` (adds the two font packages and updates package-lock.json; commit the lock), then `npm run dev`.
2. Walk through: home, `/oferty` (list, filters, map, mobile filter dialog), offer, company, sign-in picker, candidate (profile, saved, apply, applications, detail), employer (jobs, editor, organisation, candidates), settings.
3. `./scripts/verify` (format, lint, types, unit, build, e2e).
4. Check desktop and ≈390 px, keyboard focus, dialogs, long titles, missing salary.

## Verification pass (2026-12-28, Windows, Node 26)

- `npm install` OK. Lint, typecheck, unit tests (27) and `vite build` pass. Prettier passes with `--end-of-line auto`; plain `format:check` reports every file because the Windows checkout is CRLF (`core.autocrlf=true`), not because of the restyle. `verify:packet` fails for the same reason (CSV compared with CRLF).
- E2E did **not** run: Playwright Chromium is not installed on this machine (not installed automatically, per AGENTS.md). Run `npx playwright install chromium` and `./scripts/verify` to complete the gate.
- Rendered in the in-app browser at desktop width and 390 px: home, `/oferty` (list, mobile filter dialog), offer, apply, sign-in picker, candidate (overview, profile, saved), employer (jobs, candidates, organisation). No horizontal page overflow on 12 routes at 390 px.
- Fixes: active sidebar item no longer turns solid yellow on hover (design-system recipe: soft accent, accent text, 3 px bar); `.prototype-section` now aligns with the header gutters (20/32 px, 1360 px); sidebar user card line-height.
- Not looked at: employer editor, candidate detail/process sheet, application-submitted record, company page, settings, keyboard focus order.

## Verification (2026-12-28)

Walked through in the running dev server (Browser pane, desktop width and ~750 px): home, offers list (filters, mobile filter dialog, map), offer, company, person picker, candidate (overview, profile, apply form, applications, application detail with answer/CV tabs and timeline), employer (offers, offer editor, organisation, candidates, candidate detail), settings, methodology. Fixes made from that pass: hero highlight (yellow bar behind text) → yellow text, heading weights in offer description, checkbox contour and checked-hover state, record footer background, timeline dots and tab underline in yellow, narrow-column heading size.

Not run: `./scripts/verify` (format check needs LF line endings on this Windows checkout, lint, unit tests, e2e). Not checked: operator page (`/app/case`), 404 page, keyboard/focus pass, widths below 390 px. A test application ("Test wizualny…") was submitted for Anna in the browser-local scenario; use Settings → Reset scenario to clear it.
