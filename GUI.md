# GUI — DoRoboty.ai design system

The required visual direction is the **DoRoboty.ai design system**: graphite background, yellow `#FFC72C` as the only interface color, Inter + JetBrains Mono, dot grid, pixel robots in Build/Apply/Lead category colors. It lives in [docs/design-system/](docs/design-system/README.md).

## Read

1. [docs/design-system/AGENTS.md](docs/design-system/AGENTS.md): rules and reading order.
2. [docs/design-system/design.md](docs/design-system/design.md): tokens, typography, layout and component families.
3. [docs/design-system/skill/doroboty-ui-ekrany/](docs/design-system/skill/doroboty-ui-ekrany/SKILL.md): screen recipes, robots, `tokens.css`, `components.css`, `robots.js`.
4. `docs/design-system/reference-implementation/`: working listing, offer and employer panel (run `python build.py` there to rebuild).

## Implement in this app

- Restyle only: keep React/TypeScript/Vite, hash routes, Base UI `render` composition, Zod/local data operations, copy and workflows unchanged.
- Map the design-system tokens into the host token layer (`tokens.css`, `src/app/globals.css`) and adapt the Base UI variants together. Do not build a parallel button/card library.
- Fonts are served locally (no remote font requests).
- A missing component is added to `docs/design-system/` (and the shared `doroboty-design-system`) first, marked as a proposal, then used.
- Check desktop/mobile, long content, keyboard focus, dialogs and recovery. Run ./scripts/verify and report what actually ran.
