# WORKLOG (newest first)

## 2026-12-25 — v2.2 hero: owner refinements (role bottom, full-bleed portrait, menu-only header)

**Task**: owner (Bengali) asked for three hero/header changes + push + deploy:
role line lower with no "Based in…" text under it; the photo wider, centred,
full-screen, responsive; after scroll only the menu floats, not the name.

**Work**:
- `components/app/HomeHero.tsx`: portrait moved out of `.hero__stage` to a
  direct child of `<section class="hero">` (full-bleed backdrop, `sizes
  100vw`); `hero__top` now holds only the scroll arrow; new `hero__bottom`
  holds the role h1 + CTA row; location lines deleted; scroll scrub changed
  to scale-UP (1 → 1.18, drift 60px — edge-safe over the -3% bleed);
  pointer-follow widened to ±26/±16.
- `app/globals.css`: `.hero__portrait` absolute inset -3%, `.hero__portrait-
  inner` 100% + top/bottom scrim + side vignette, img brightness .82;
  `.big-name` vh cap 38→34 + faint drop shadow; `.hero__top` absolute
  overlay (frees vertical space), `.hero__bottom` / `.hero__role` restyled;
  mobile block cleaned (full-bleed everywhere, CTA/role rhythm matched);
  header: wordmark rules deleted, bar gradient removed (transparent),
  `.site-header__menu` scrolled bg → .72.
- `components/app/Header.tsx`: wordmark link + `site` import removed — the
  scrolled bar carries the Menu pill only.
- `lib/motion-config.ts`: `hero.portraitRange` 306→60, new `portraitScale`
  1.18 (full-bleed semantics).
- Docs: DESIGN_SYSTEM (palette fix `--color-bg-hero` #141517, type table,
  interaction catalogue + scrolled-header row), PROJECT_STATE v2.2, this log.

**Decisions** (with reasons):
- Photo scales UP on scroll instead of the old zoom-out: a full-bleed layer
  can never scale below 1 or the hero base shows at the edges; -3% bleed +
  ≥1.18 end-scale keeps every edge covered at all scroll positions.
- `.hero__stage` z-index 1→3: moving the portrait to section level made it a
  stacking-context sibling — at z1 the photo silently covered the name
  (caught by VLM QA round 1, confirmed via elementFromPoint probe).
- Arrow became an absolute overlay so the bottom stack owns the full
  viewport height — role+CTA fit the fold at 1280×720 and 1920×1080.
- Pill bg .72: giant white letterforms pass under the floating Menu pill
  mid-scroll; .55 translucency washed the label out.

**QA**: 6 widths (320/375/768/1280/1440/1920) × zero overflow, name-on-top
via elementFromPoint, CTA/role inside fold at every width, Menu-only scrolled
header (home + /work), CTA click → curtain → /work, menu open + Escape,
reduced-motion static render, console clean; tsc/eslint/build clean; VLM
visual review 9/10 → GOOD.

**Not done**: push + deploy — GitHub PAT and Cloudflare token were deleted
after last session's use (protocol); awaiting fresh credentials.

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
