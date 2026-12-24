# PROJECT STATE — v2.1 (2026-12-25)

## Done

- **v2.1 hero (2026-12-25, Poster Depth redesign)**: two full-width display
  lines — SELIM flush left, MISHU flush right (`min(22vw, 38vh, 26em)`) — with
  the colour studio portrait (`portrait-about.webp`, 4:5 straight crop,
  grounding shadow, top scrim for letter legibility) sitting BEHIND the white
  type; letters cross the photo, so the name stays fully readable while the
  layering keeps poster depth. CTA row added bottom-left: "View Selected
  Work" fill-wipe pill + "Get in Touch" ghost underline (blue on hover —
  accent stays interaction-only, owner decision). Scroll choreography: name
  lines slide APART (±337px) while the portrait drifts +306px; pointer
  follows on the portrait. Owner approved direction via option set:
  Poster Depth / role only / both CTAs / colour portrait / accent on
  interaction. Verified: no horizontal overflow 320–1920 (14 widths),
  name+CTA inside first viewport at 1440×900/1280×720, reduced-motion
  static render, curtain transition + back, no console errors, tsc/eslint
  clean on changed files.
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
  v2.1 hero is committed on branch `redesign/hero-poster-depth`, NOT yet
  deployed — awaiting owner approval to merge/deploy.

## Owner-review items (drafts, marked — not placeholders in UI)

1. **Article copy** (`content/posts.ts`): three pieces written from the owner's
   real projects; titles/excerpts/bodies are drafts for his review.
2. **Case-page visual blocks**: abstract art-directed images stand in for real
   product screenshots (Intactic logo banner is real; the other covers are AI
   placeholders). Replace `/images/project-*.webp` + case blocks when real
   screenshots exist.
3. **About-page portrait**: owner's second photo (sunglasses) is used; swap freely.
4. **Hero portrait (v2.1)**: now the colour studio photo `portrait-about.webp`
   (640×640, was previously unused; about page uses `about-river.webp`). On
   retina screens it renders slightly soft at large sizes — swap in a
   higher-res original when available. The B&W cutout `portrait-hero.webp`
   is no longer used but kept in `public/images/` for future use.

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

- v2.1 follow-up: owner real-device pass on the new hero (letters-over-photo
  legibility on a small OLED, portrait parallax feel), then merge
  `redesign/hero-poster-depth` and deploy.
- Real screenshots for case pages, designed OG card, article slugs/titles
  finalized by owner, sitemap lastmod automation.
- Optional: RSS for writing, analytics with consent, an `/archive` route
  if the project list grows.
