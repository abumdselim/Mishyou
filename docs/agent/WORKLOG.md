# WORKLOG (newest first)

## 2026-12-25 — v2.1 hero: Poster Depth redesign

**Task**: owner asked for a professional redesign of the hero section; chose
"Poster Depth" direction (of Editorial Split / Refined Cinematic / Poster
Depth), role-only statement, both CTAs, colour portrait, accent on
interaction only.

**Work**:
- `components/app/HomeHero.tsx`: rewritten — two uppercase display rows
  (SELIM / MISHU) with row-mask enter, colour portrait panel behind the
  type, CTA row (fill-wipe pill + ghost underline link), pointer-follow on
  the portrait, scroll scrub where the two name lines slide APART
  (±nameRange) while the portrait drifts down (existing constants).
- `app/globals.css`: hero block replaced — `.hero__stage` (flex, no
  shrink), `.big-name` sized `min(22vw, 38vh, 26em)` (width AND height cap
  so 720px-tall laptops never clip the CTA), `.hero__portrait` 4:5 straight
  crop + grounding shadow + top scrim (letter legibility over the warm
  backdrop), `.hero__cta`, `.link-ghost` (44px+ tap target), mobile block
  updated (21vw lines, 56vw portrait, wrap CTAs). Removed: `.hero__glow`
  focus light, cut-out dissolve masks, old `.hero__name` band.
- `lib/motion-config.ts`: hero comment updated for the apart-slide
  semantics (values unchanged, still from measured research).
- Docs: DESIGN_SYSTEM (type table + interaction catalogue), PROJECT_STATE,
  this worklog.

**Decisions** (with reasons):
- Type IN FRONT of the photo (not behind): first cut had the portrait in
  front and VLM QA showed ~40% of the name illegible (portrait ate LI/ISH);
  flipping z-order keeps every letter readable while preserving depth.
- Straight editorial crop, no arc: the arched panel read "app icon" in two
  QA rounds; the arc stays a curtain/menu gesture.
- Top scrim inside the panel: guarantees white-letter contrast over the
  photo's bright tan backdrop without touching the photo itself.
- Ghost link blue only on hover/focus: owner chose accent-on-interaction.
- Dropped the "Selim M / Mishu" middle initial: SELIM/MISHU = 5+5 letters,
  the symmetric poster staircase needs the match.

**Verification**:
- `tsc --noEmit` pass; `eslint components/app/HomeHero.tsx` clean
  (repo-wide pre-existing lint debt unchanged — 4 errors in other files,
  listed in the 2026-12-24 start report, lint-cleanup task pending).
- `next build` clean, 16 routes.
- Browser QA (headless Chromium + VLM screenshots): desktop 9/10 ship-ready
  after 3 iterations (fixed: CTA below fold via single-line role + stage
  budget; letter legibility via z-order flip; arc removed); mobile 375/320
  no overflow, 30px+ gutter behind MISHU, CTAs tappable.
- 14 viewport widths 320–1920: `scrollWidth == innerWidth` everywhere
  (zero horizontal overflow); MISHU right gutter 26–120px.
- Scroll scrub measured: SELIM −131px / MISHU +131px apart at 350px scroll;
  portrait drifts slower than page (parallax confirmed).
- Reduced-motion emulation: all hero elements static-visible, no gsap
  hidden states; curtain transition CTA → /work and back both clean; zero
  console/page errors.

**Unfinished / next**: owner real-device pass (OLED legibility, parallax
feel), merge branch `redesign/hero-poster-depth`, deploy to Cloudflare
Pages (needs owner approval — production).

## 2026-12-23 — v2.0 build & ship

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
