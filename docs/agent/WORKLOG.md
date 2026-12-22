# WORKLOG (newest first)

## 2026-12-23 — v1.0 build & ship

**Task**: Full portfolio, Dennis-Snellenberg-inspired, owner content.

**Work**:
- Scaffolded Next.js 16 + TS (no Tailwind — hand-written system in globals.css).
- Research digested: every timing in `lib/motion-config.ts` cites the measured
  reference values (curtain .5/.8s, magnetic budgets, cursor lerp ÷12/7/6, etc.).
- Core systems: `lib/transition.ts` (Barba-style curtain on App Router),
  preloader (session-skip), 3-layer cursor + preview strip, magnetic + fill,
  word-mask/fade reveals, Lenis lerp 0.1, menu with arc edge, footer hem scrub,
  marquee, view toggle (rows/columns, 14d persistence).
- Content files: identity (verified socials from mishu.dev), 3 projects
  (owner's own words), 3 draft articles, research areas.
- Images: owner portraits + Intactic brand banner processed to webp
  (`scripts/optimize-images.py`); 9 art-directed placeholder covers generated.

**Verification**:
- `npm run build` clean (16 static routes).
- Headless QA at 1440/768/375 via agent-browser + VLM screenshots: fixed word
  spacing in masks, button-fill geometry (parked-above resting state),
  portrait parallax/centering transform conflicts, page-header padding
  shorthand bug, hamburger focus-color leak, footer CTA contrast on dark,
  clock double-0.6em, mobile name sizing + viewport-scaled parallax.
- Prod smoke: no console errors, transition click-through verified, fonts+images OK.

**Deviation register** (improvements over the reference, kept on purpose):
- `prefers-reduced-motion` support; skip-link + focus-visible styles; session
  preloader skip; view persistence via localStorage instead of cookies;
  mailto form instead of PHP POST; no counter in preloader (2022 parity).

**Unfinished / next**: see PROJECT_STATE.md owner-review items.

## 2026-12-22 — research phase (pre-build, by owner)

Owner-supplied post-mortem of the reference site lives in
`/research/research/` (one level above the repo in the build sandbox);
constants were extracted from there into motion-config.
