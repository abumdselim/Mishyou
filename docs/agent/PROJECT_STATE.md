# PROJECT STATE — v1.0 (2026-12-23)

## Done

- Full multi-page portfolio: home, about, work (+rows/columns toggle with
  14-day persistence), 3 case pages, writing index + 3 articles, contact
  (5 numbered fields + honeypot, mailto handoff), 404.
- Motion system: curtain transitions with destination word, preloader greeting
  cycle, 3-layer cursor with work-preview strip, magnetic budget model with
  elastic return, fill wipes, word-mask reveals (reversible), fade-ins, hero
  parallax (viewport-scaled), marquee with scroll-direction flip, footer hem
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

## Owner-review items (drafts, marked — not placeholders in UI)

1. **Article copy** (`content/posts.ts`): three pieces written from the owner's
   real projects; titles/excerpts/bodies are drafts for his review.
2. **Case-page visual blocks**: abstract art-directed images stand in for real
   product screenshots (Intactic logo banner is real; the other covers are AI
   placeholders). Replace `/images/project-*.webp` + case blocks when real
   screenshots exist.
3. **About-page portrait**: owner's second photo (sunglasses) is used; swap freely.
4. **Hero portrait**: owner's headshot (`portrait-hero.webp`) — replace with a
   higher-res/original file when available (current one is 900px wide).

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

- v1.1: real screenshots for case pages, designed OG card, article slugs/titles
  finalized by owner, sitemap lastmod automation.
- v1.2 (optional): RSS for writing, analytics with consent, an `/archive` route
  if the project list grows.
