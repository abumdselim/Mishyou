# PROJECT STATE — v2.3 (2026-12-25)

## Done

- **v2.3 Capabilities + Projects rename (2026-12-25, owner-requested)**: new
  home section “Capabilities — What I do & what I offer to do” sits BEFORE
  the work section; ten capability rows (owner's five: UI/UX & Prototypes,
  Full-Stack Builds, Websites/Web Apps, Product Planning, Consultancy — plus
  AI Systems, Legal Tech, E-Commerce, Offline-First & PWA, SaaS Products
  grown from the services marquee; Design/Development/Product Strategy are
  absorbed). Each capability opens its OWN page at /capabilities/[slug]
  (index at /capabilities) — header, lead, body, numbered “What's included",
  related work rows, next-capability CTA — all behind the curtain
  transitions. “Work” renamed to “Projects” everywhere it is a label (home
  section heading is now “**Projects** that I built, teams I lead” with the
  bold word; /work h1, hero CTA, nav link, menu, transition labels; URL
  stays /work for link stability). Nav grew to six links (menu panel compact
  rules added at ≤820px viewport height so the foot never clips on
  720px-tall laptops). Sitemap + footer quick links updated. QA: section
  order, 10 cards, strong=600 weight, capability page cycle via next links,
  6-link menu, /work rename, zero overflow home/capability pages at
  1440/375, zero console errors; VLM desktop 9/10, menu PASS.
  Known-absorbed: marquee services strip unchanged (decorative).
- **v2.3 verified LIVE (2026-12-25, post-session check)**: /capabilities and
  all 10 slugs → 200 on mishu.dev / www / mishu-3yc.pages.dev; sitemap carries
  the 11 capability URLs; home shows the "Projects that I built" heading and
  hero__bottom; no "Based in" text. (The deploy itself ran in the v2.3 session;
  this entry records the verification that the live build matches HEAD 4c647f3.)
  The research archive is now committed at `docs/research/` (text files;
  heavy media stays in the owner's zip).
- **v2.2 deployed LIVE (2026-12-25)**: pushed main (bcc8aae..b723312, PAT via
  temp file, deleted after) + wrangler direct upload (57 files) to the
  `mishu` Pages project — https://mishu.dev / www / mishu-3yc.pages.dev all
  verified 200 with v2.2 markers (hero__bottom, no Based-in, no wordmark);
  worker routes (mishu.dev/app) re-verified 200 post-deploy.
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
  and merged into local `main`; v2.2 pushed and deployed 2026-12-25 after
  the owner re-sent single-use credentials (never stored; see docs/
  deployment.md for the redeploy commands).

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

- Owner real-device pass on the full-bleed hero + the new capabilities
  pages (OLED legibility, menu panel feel at laptop heights).
- Real screenshots for case pages, designed OG card, article slugs/titles
  finalized by owner, sitemap lastmod automation.
- Optional: capability-page OG images, RSS for writing, analytics with
  consent, an `/archive` route if the project list grows.
- Pre-existing lint debt (now 3 errors / 3 warnings in unrelated files —
  two were cleaned in app/page.tsx during v2.3) still queued; CI workflow
  (lint+typecheck+build) recommended.
