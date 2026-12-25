# AGENTS.md — start here

Next agent: this project is a **finished v1** handed to the owner. Read in this order:

1. `README.md` — stack, commands, structure
2. `docs/design/DESIGN_SYSTEM.md` — the visual/motion language (binding for any UI change)
3. `docs/agent/PROJECT_STATE.md` — current state, what's placeholder, what's next
4. `docs/agent/WORKLOG.md` — how it was built

## Rules (from the owner's master charter, binding)

- Verify, never guess. Never invent facts, stats, clients or dates — content
  gaps are listed in PROJECT_STATE.md, the owner fills them.
- No placeholders in shipped UI text; drafts are marked in docs, not in the UI.
- Every tuned animation number lives in `lib/motion-config.ts` with a citation
  comment. Do not hardcode timings elsewhere.
- Keep the interaction catalogue closed: no new interactions beyond the
  researched set (see DESIGN_SYSTEM.md) without the owner's ask.
- Keep the current file layout. Additive changes only, unless the owner approves
  a restructure in writing.
- English code/comments/commits; UI copy in English (product language).
- Secrets never in the repo. Deploy credentials live in the environment.

## Conventions

- Sections are React components under `components/app/`; pages stay thin.
- Animation side-effects own their cleanup (`gsap.context().revert()`); re-binding
  happens per route in `AppShell` (Barba-like lifecycle).
- CSS: one file, token-first; BEM-ish `.block__element` names; media gates at
  900/840/720/540px; `--container-pad` / `--section-pad` drive rhythm.
- Prefers-reduced-motion must keep working: check every new motion feature.
