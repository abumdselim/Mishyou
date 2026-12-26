# PROJECT STATE — v3.3 (2026-12-26) — LIVE

## Done

- **v3.3 Hero background replacement (2026-12-26)**: owner-supplied hero
  design edited — decorative ring/dot-grid/diagonals removed, portrait on
  smooth charcoal gradient with subtle amber ambient light, identity and
  UI preserved; portrait-about.webp + OG image updated on the live site.

- **v3.2 Writing (2026-12-26)**: three owner-requested professional
  essays with generated covers + inline images + TWO interactive
  architecture SVG figures per article (PostFigure: hover/tap/keyboard
  node selection with detail panel, mobile swipe canvas). Facts
  verified against developers.cloudflare.com. Grid = six posts.

- **v3.1 hero (2026-12-26)**: owner-screenshot pass — name one bold line
  (min(9.7vw,21vh), 700) on all viewports, status tag removed, portrait
  lifted (-6vh desktop / -4vh phones); slide-apart scrub dropped.
  Deployed to mishu.dev, smoke-verified.

- **v3.0.1 deploy (2026-12-26)**: mishu.dev runs v3.0 via Cloudflare Pages
  project `mishu` (wrangler direct upload, branch main = production).
  Smoke-verified on production (home, /work, /work/standby, diagram asset).
  Deploy/rollback procedure: docs/deployment.md. R2 keys unused so far.
- **v3.0 Standby.im case + owner fixes (2026-12-26)**: fourth project
  added from the owner's blueprint package (sby-main.zip) with real
  imagery (live screenshots + shipped diagrams); Projects sub-line back
  to h5-label weight; all "(03)" counters removed; Explore More added
  under home Capabilities. Owner also supplied MASTER AGENT CHARTER v4
  (upload/Master.txt) — binding for future tasks. QA clean (12
  captures, tsc/eslint/build, no overflow/errors).
- **v2.9 editorial systems polish (2026-12-25, "improve more more")**:
  hero availability status with pulse dot; editorial "(03)" section
  counters (home/about/capability pages, dynamic); discipline icons on
  capability page intro labels (specificity fix: p.cap-intro__label
  beats .page-header .h5-label's display:block); service titles 2.15em
  max; theme-matched thin scrollbar. QA clean (build/tsc/eslint, 9
  captures, no overflow/errors).
- **v2.8.1 capability titles = product-row type scale (2026-12-25, owner
  request)**: .cap-card__title big-bold like work rows (clamp 1.95→3.4em,
  lh 1.065) on home + /capabilities; row rhythm, tag size, arrow size and
  the ≤720 mobile scale matched to work rows. QA: build clean, 5 captures,
  no overflow/errors, hover intact.
- **v2.8 premium SVG iconography across all pages (2026-12-25, owner
  request)**: 14 hand-drawn icons in `components/icons.tsx` (24 grid,
  stroke 1.5, round caps, currentColor; blue = interaction-only) with an
  `Icon`/`IconName` registry. Applied: 9 capability service rows +
  4 about service rows in `.icon-tile` plaques (hover → blue + push),
  contact label icons (mail/pin/globe), ↗ ext-arrows on outbound links
  (case "Live", intactic.net), CompassIcon on 404, blue diamond markers
  on "What's included". Nav rows/cards deliberately stay type-led.
  QA: tsc/eslint/build clean, 32 captures × 1440/375, zero console
  errors, no 375 overflow on any of the 16 routes, hover + zoom checks
  passed (scripts/shot-all.mjs + scripts/sheet.py).
- **v2.7 capabilities restructured into three disciplines (2026-12-25, owner's
  own list)**: /capabilities now carries THREE rows → THREE pages —
  Design & Developments (Product Planning & MVPs / Custom Web & App
  Development / Full Custom Systems & CMS), Automation & AI (AI Integration /
  Custom Agentic AI Development / Business Automation), Consultancy
  (Technical Advisory / AI Adoption Paths / Audit & Rescue Missions). Each
  page: header → lead+body → new "What I offer" numbered service rows
  (`.cap-services`) → what's included → related work → next capability.
  The ten v2.3 pages fold into these three; `public/_redirects` 301s the
  nine retired slugs; sitemap carries the three. Owner's "More" became a
  body line folding e-commerce / offline-first / SaaS / legal tech into the
  studio scope. Fixed en route: ≤540px page-title floor clipped
  "Developments" (354px word in a 315px box at 375) — scoped
  `.page-header--caps h1` `clamp(2.1em, 9.5vw, 3em)`. QA: build/tsc/eslint
  clean, 8 captures × 1440/375 zero console errors, qa-overflow ALL PASS,
  link cycle verified, sitemap.xml = exactly three capability slugs.
  Copy is DRAFT for owner review (marked in WORKLOG) — grounded only in
  real products (Intactic, Ongko, Ainangon).
- **v2.6.2 hero short-viewport fix + overflow fallback (2026-12-25, owner
  "improve the hero" polish pass)**: found and fixed an unprobed defect
  class — short viewports (max-height ≤560px: landscape phones, foldables,
  200% browser zoom) buried the face under the display type (844×390:
  glasses 42px under "SELIM M"; 660×400: 101px under, MISHU over the
  mouth). New `@media (max-height: 560px)` block in `app/globals.css`
  (placed after the ≤720px hero overrides): type capped `min(19vw, 16vh)`,
  square `min(88vw, 78vh)` + lift −8vh, bottom-block padding trimmed (CTA
  tap paddings untouched). Measured eyes clearance after fix: 844×390
  +32px, 740×360 +20px, 960×540 +95px, 660×400 +53px — no overflow, all
  in fold, zero console errors. Compat: `overflow: hidden` fallback added
  before `overflow: clip` on `.hero__portrait-inner`. Owner-tuned values
  all re-verified and untouched: word gap at display sizes, glyph slack
  320–430 (new `scripts/measure-slack.mjs`, 20.8–26.6px), face clearance
  ≥561px height, mobile MISHU→role 5px gap (owner decision). Portrait
  higher-res swap still blocked on the owner's original (confirmed
  `portrait-hero.webp` is a different shoot). New QA:
  `scripts/probe-edge-hero.mjs`. QA: build/tsc/eslint clean, qa-overflow
  ALL PASS, measure-hero 1920/1440/375 byte-identical to baseline.
- **v2.6.1 research audit closed + 1024px smooth-scroll gate (2026-12-25)**:
  full constant audit against `docs/research/` finished — cursor lerp
  ÷12/÷7/÷6, Lenis 0.1/native-touch, 540/721 gates, magnetic budgets,
  menu/reveal/curtain timings, 44/20/22/14 rows, rhythm clamps ALL MATCH;
  one binding gap found and fixed: smooth scroll now OFF at ≤1024px
  (`lib/lenis.ts` `SMOOTH_GATE`, resize re-evaluation both ways;
  ScrollTrigger stays on native scroll below the gate, parallax/reveals
  still active). QA: `scripts/qa-smooth-gate.mjs` ALL PASS, qa-overflow
  ALL PASS, tsc/eslint/build clean.
- **v2.6 hero zoom-out + colour grading + full display name (2026-12-25,
  owner-requested)**: (1) portrait is a centred SQUARE `min(88vw, 86vh)`
  in a new `.hero__portrait-frame` wrapper — whole photo visible on every
  viewport, subject ~25% smaller on desktop, mobile shows the full frame
  (was a horizontal centre-crop); two nested one-axis masks dissolve it
  into the field (frame vertical 16/84%, img horizontal 22/78% — no
  `mask-composite`, full browser support); square lifted −3vh on landscape
  screens (−4.5vh ≤820px height) so eyes/glasses clear "SELIM M"; phones
  keep optical centre. (2) Colour-bridge grading: hero field gains a warm
  key-light wash `rgba(62,42,26,.36)` (ellipse 68%×56% at 50% 46%)
  sampled from the photo's umber backdrop; legibility scrim re-tinted
  warm charcoal `rgba(26,21,17,…)`; grade `saturate(.8) contrast(1.07)
  brightness(.85)` (was the 0.82 crush). (3) Name rows now "Selim M" /
  "Mishu" with `word-spacing: .14em` (bare space between two uppercase
  M's read "SELIMM M"); mobile `.big-name` 21vw → 19vw (21vw left 1–2px
  text slack at 320–430 — now 21–27px). `scripts/measure-hero.mjs` added
  (row boxes + text slack per viewport). QA: build/tsc/eslint clean, zero
  console errors desktop+mobile, qa-overflow ALL PASS (320–1920 × 6
  routes + reduced-motion), screenshots iterated at 1920/1440/1280/768/375
  (top + half-scrolled).
- **v2.4 deployed LIVE (2026-12-25)**: pushed main (13737d6..d7befcd, PAT via
  temp file, deleted after) + wrangler deploy (96 files) to the `mishu`
  Pages project. Live smoke ALL PASS on mishu.dev: preloader lifts, pill
  hidden mid-hero / visible past hero, curtain nav works, zero console
  errors; v2.4 CSS markers verified in the live chunk; worker routes
  (mishu.dev/app) re-verified 200.
- **v2.4 hero zoom-out + placement + hero-gated menu pill (2026-12-25,
  owner-requested)**: (1) the portrait is now a CENTRED COLUMN at full hero
  height — the whole 640×640 photo is visible (was an edge-to-edge cover
  crop showing only the head); edges dissolve into the charcoal field via a
  soft horizontal mask; `translateY(3%)` biases the crop so the head keeps
  its top; the -3% bleed + scroll scale-up (1→1.18) stay edge-safe.
  (2) Name block sits LOW (stage `flex-end`, font `min(19vw,23vh,22em)`,
  was 22vw/34vh centred) so the face — hair to sunglasses — stays clear
  above the letters on every viewport; role + CTA row unchanged at
  bottom-left. (3) Menu pill NEVER shows on the home hero: gate is now
  `scrollY > innerHeight` on `/` (was 30% → pill sat on the photo) and 35%
  on inner pages; entrance re-timed to a slow expo-out float
  (transform .95s, opacity .75s +.18s). (4) scripts/serve-static.js added
  (ESM; mirrors Cloudflare Pages clean-URL resolution; the earlier copy was
  lost) + QA tooling: shot-hero.mjs (5 viewports × top/half/past),
  qa-entrances.mjs (pill gate + cold-load + curtain nav on ALL routes),
  qa-overflow.mjs (8 widths × 6 routes + reduced-motion).
  QA: ALL PASS — pill hidden at 30%/85% on hero, visible past 100vh, hides
  again on scroll-up, 35% gate on /work; cold-load preloader on /, /work,
  /capabilities/legal-tech, /writing, /contact; curtain cover→word→reveal
  on all 21 nav legs; zero console errors; zero horizontal overflow at
  320–1920 on 6 routes; reduced-motion static hero visible; tsc + eslint
  (changed files) + build clean. Screenshots reviewed at 1280/1440/1920/768/375.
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
