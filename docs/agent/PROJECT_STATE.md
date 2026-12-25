# PROJECT STATE — v2.2 (2026-12-25)

## Done

- **v2.2 hero refinements (2026-12-25, owner-requested)**: (1) role line
  "Developer & Founder" moved to the BOTTOM, directly above the CTA row —
  the "Based in… / Working worldwide" location lines removed; (2) the
  portrait now fills the hero FULL-BLEED, centred edge to edge (inset -3%
  bleed + legibility scrims top/bottom + brightness .82; letters carry a
  faint drop shadow, `min(22vw, 34vh, 26em)`); scroll scrub now scales the
  photo UP to 1.18 (+60px drift) so no edge ever shows; (3) scrolled
  header is menu-only — the wordmark was removed, just the Menu pill
  glides down (bg .72 so it stays readable when letterforms pass under).
  Fixed en route: stacking-context bug (photo covered the name until
  `.hero__stage` z 1→3), fold overflows at 1280×720/1920×1080 (arrow
  overlay + vh cap 38→34). Verified: 6 widths 320–1920 zero overflow,
  name-on-top + CTAs in fold at every width, Menu-only scrolled header on
  home and /work, CTA click → curtain → /work, menu open/Escape close,
  reduced-motion static render, zero console errors; tsc/eslint/build clean.
  VLM visual QA: 9/10 then GOOD verdict.
- **v2.1 hero (2026-12-25, Poster Depth redesign)**: two full-width display
  lines — SELIM flush left, MISHU flush right — letters crossing the colour
  studio portrait; CTA row bottom-left ("View Selected Work" fill-wipe pill +
  "Get in Touch" ghost). Owner approved direction via option set: Poster
  Depth / role only / both CTAs / colour portrait / accent on interaction.
- Full multi-page portfolio: home, about, work (+rows/columns toggle with
  14-day persistence), 3 case pages, writing index + 3 articles, contact
  (5 numbered fields + honeypot, mailto handoff), 404.
- Motion system: curtain transitions with destination word, preloader greeting
  cycle, 3-layer cursor with work-preview strip, magnetic budget model with
  elastic return, fill wipes, word-mask reveals (reversible), fade-ins, hero
  poster choreography (see above), marquee with scroll-direction flip, footer hem
  scrub + 1s clock, services bg scrub on about.
- Menu: right panel, arc edge, staggered links, icon-only socials, scroll lock,
  Escape close, auto-close on navigation.
- Production static export verified at 1440/768/375 (screenshots in the build
  log): no horizontal overflow, no console errors, fonts/images loaded,
  transition and toggle flows tested headless.
- Deployed LIVE: https://mishu.dev (+ www) on Cloudflare Pages (project `mishu`,
  alias mishu-3yc.pages.dev). Domain cut over from the old `mishu-site` Worker;
  all app worker routes (mishu.dev/app*, /ii*, /iileads*, /LEADBD_*) and email
  routing verified intact after cutover. See docs/deployment.md.
  v2.1 + v2.2 hero work is committed on branch `redesign/hero-poster-depth`
  and merged into local `main`; NOT yet pushed/deployed — the GitHub PAT and
  Cloudflare API token were single-use in the last session (deleted after
  use, never stored). Owner re-sent push+deploy instruction 2026-12-25;
  awaiting fresh credentials to `git push` (GitHub) and
  `npx wrangler pages deploy out --project-name=mishu --branch=main`
  (Cloudflare, direct-upload per docs/deployment.md).

## Owner-review items (drafts, marked — not placeholders in UI)

1. **Article copy** (`content/posts.ts`): three pieces written from the owner's
   real projects; titles/excerpts/bodies are drafts for his review.
2. **Case-page visual blocks**: abstract art-directed images stand in for real
   product screenshots (Intactic logo banner is real; the other covers are AI
   placeholders). Replace `/images/project-*.webp` + case blocks when real
   screenshots exist.
3. **About-page portrait**: owner's second photo (sunglasses) is used; swap freely.
4. **Hero portrait (v2.2 full-bleed)**: `portrait-about.webp` (640×640) now
   fills the whole hero — on wide desktops it is upscaled (soft on retina);
   swap in a higher-res original when available. The B&W cutout
   `portrait-hero.webp` is no longer used but kept in `public/images/`.

## Known limits / not done

- Real-device QA (iOS Safari `dvh`, rubber-band + menu arc) not performed —
  sandbox is headless-only. Give it one real-phone pass.
- Lighthouse not run in sandbox (no field tooling); budgets were engineered
  (static export, ~35KB JS+CSS for shell, webp images, no web-font CLS because
  the preloader covers font swap).
- Contact form posts via `mailto:` (no backend) — honest v1; add a form service
  later if the owner wants inline submissions.
- OG image uses the abstract hero; a designed social card is a nice v1.1.

## Next (suggested)

- Push `main` + wrangler deploy as soon as fresh credentials arrive (see
  Done note above); then owner real-device pass on the full-bleed hero
  (OLED legibility, parallax feel).
- Real screenshots for case pages, designed OG card, article slugs/titles
  finalized by owner, sitemap lastmod automation.
- Optional: RSS for writing, analytics with consent, an `/archive` route
  if the project list grows.
- Pre-existing lint debt (4 errors / 4 warnings, unrelated files) still
  queued for cleanup; CI workflow (lint+typecheck+build) recommended.
