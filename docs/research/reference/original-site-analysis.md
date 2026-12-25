# Reference — Original Site Analysis

**Target**: https://dennissnellenberg.com/ (2022 edition, live; Awwwards SOTD 2022-04-04, score 7.35, plus Developer Award 7.47 — verified via awwwards.com profile).
**Scope**: design/motion/interaction engineering only. No content is copied into the clone; page names and route shapes below exist to document architecture.

## 1. Identity & context (verified)

- Dennis Snellenberg — freelance designer & developer, Netherlands. Site headline role: "Freelance Designer & Developer".
- Awards for this site: Awwwards Site of the Day **Apr 4, 2022** (7.35) and **Developer Award** (7.47). (No verified FWA/CSSDA award for the personal site; an FWA credited to him exists for a client project "Baunfire Portfolio Review 2022".)
- The site he sells page-transition courses through (Osmo Supply) uses the same effect family; his own portfolio is the canonical reference.

## 2. Page inventory & routes (from sitemap.xml + captured HTML)

15 routes, all server-rendered PHP (Kirby) with Barba-enhanced soft navigation:

| Route | Barba namespace | Sections (in DOM order) |
|---|---|---|
| `/` | `home` | home-header (hero, 115vh) → home-intro → work-grid (large list) → work-tiles (2-col media grid) → center-grid-btn (Work CTA) → horizontal-items (services) → footer (speed −4) |
| `/work` | `work` | work-header → work-filters (All/Design/Development + rows/cols view toggles) → grid-rows-part (list) / grid-columns-part (tiles) → center-grid-btn → footer |
| `/work/{slug}` ×11 | `work-single` | case-top-wrap → case-header → case-intro (once-in) → case-intro-image → single-block ×N (device/fullwidth/mobile-devices variants, per-case bg colours) → footer (footer-case variant with next-case CTA) |
| `/about` | `about` | about-header → line-globe → about-image (portrait, once-in) → about-services (bg color scrub #FFF→#E9EAEB) → about-awwwards (badge rotates −90° on scroll) → footer |
| `/contact` | `contact` | contact-header (5 numbered fields: name/email/organization/service/message + honeypot `tel`) → contact details/business/socials columns → footer-contact |
| `/success` | `error`(ns) | form success page (header + message + video) |
| `/archive` | `archive` | archive-work-grid (full career list) |
| `/404` | `error` | error page with video |
| `/styleguide` | `styleguide` | internal styleguide (public! documents fonts/colours/components — used as primary evidence for this research) |

Notable architecture points:
- Every page's `<main data-barba-container data-barba-namespace="…">` sits inside `<body data-barba="wrapper">`. The loading screen, custom cursor layers, hamburger and `fixed-nav` menu live **inside each page's main container** — so they are replaced on every Barba transition (that's why `initNextWord()` re-syncs the loading words from the *next* page's DOM).
- Each section carries `data-scroll-section`; Locomotive translates **sections individually** (measured: at scrollY 600 the first three sections all sit at −583.8px while later sections are still at 0 — i.e. sections enter/exit view via their own transform, not a single wrapper).
- Preloading words list is per-page: the home page carries the 9 multilingual greetings; every page also lists all page/project names, and the *active* one for the destination is highlighted during the transition curtain.

## 3. Motion & interaction inventory (what the site actually does)

Full detail in `../animations/` and `../interactions/`. Summary counts from the captured 19 pages:

- 23–28 magnetic buttons per page (`data-strength`/`data-strength-text` pairs: 50/25 hamburger, 24/12 nav, 20/10 socials, 100/50 footer CTA, 25/15 work rows)
- 6 data-scroll-speed parallax layers on home (−3 portrait, +1 role text, +4 name-h1 horizontal, +2 CTA circle, −4 footer, −1 CTA label); 7–17 on case pages
- `.once-in` entrance translation on every page (2–12 elements): header items, intro blocks
- `.span-lines.animate` + `initTricksWords` line-mask text reveals (home intro paragraph)
- `.fade-in.animate` blocks (work tiles etc.)
- Video autoplay/pause inview (`initPlayVideoInview`, ScrollTrigger start `0% 120%` end `100% -20%`)
- Work filter choreography (tiles fade-out 300ms → scrollTo top 700ms `[0.7,0,0.35,1]` → fade-in → refresh) + rows/columns view cookie (14 days)
- Live clock `Europe/Amsterdam` (1s interval), footer version label, Awwwards badge rotation, globe/digital-ball decorative rotations
- Contact form: floating labels (`not-empty` class), honeypot, POST to `/contact` (PHP)
- Menu: right-side fixed panel `translate(100%+6vw)`→0 with staggered nav links (15vw→0, delays .1/.13/.16/.19s), socials row, scroll-lock, Escape/backdrop close

## 4. Performance profile (captured)

- Headless Chromium, desktop viewport: **~59.8 FPS** during sustained programmatic scroll (252 frames / 4.2s), **CLS 0** (zero layout shifts) on the home page.
- Payload: GSAP 64KB + ScrollTrigger 24.5KB + Barba 32KB + jQuery 89.5KB + lazyload 8.4KB + custom index-new.js 36.8KB ≈ **~265KB JS** (uncompressed CDN sizes measured).
- Fonts: 6 self-hosted OTF (Regular 40.5KB, Bold 42.9KB, Light 40.5KB + italics) — `font-display: auto`.
- Media: MP4 hero/work videos (`home-item-*.mp4`), JPG posters, vanilla-lazyload 17 for below-fold media.
- All scroll/parallax work is transform-only (`will-change: transform`, `rotate(0.001deg)` GPU hints everywhere); **no layout-triggering animations** — this is the core reason the site feels "butter smooth" at 60fps.

## 5. Why it feels "butter smooth" (the engineering recipe, evidence-linked)

1. **One transform pipeline**: Locomotive owns scrolling, ScrollTrigger only *reads* it (`scroll.on('scroll', ScrollTrigger.update)` + `scrollerProxy`). No competing scroll listeners.
2. **Sections as layers**: separate section transforms give parallax-like depth without a single giant wrapper that would cause paint area explosion.
3. **Everything on GPU**: `will-change: transform`, `translateZ(0)`, `rotate(0.001deg)` on every animated element (buttons, curtain, menu, cursor).
4. **Lerp everything**: cursor layers ÷12/÷7/÷6, scroll lerp 0.1, magnetic ease-out 1.5s chase — the whole site moves on exponential decay, never linear CSS.
5. **Animations never fight**: page transitions stop the scroll instance (`scroll.stop()`) and kill all ScrollTriggers before the new page builds (`ScrollTrigger.getAll().forEach(t => t.kill())`), then rebuild + `ScrollTrigger.refresh()`.
6. **Cheap main loop**: the cursor ticker is a single `gsap.to({}, 0.0083, {repeat:-1})` (1 tick per frame at 120Hz) doing 6 `gsap.set` calls — no per-frame layout reads.
7. **Media discipline**: lazyload + inview-only video play; only ~265KB JS; zero web-font layout shift because the preloader covers font swap time.

## 6. Copyright posture (binding for the clone)

- Copy: all reference text (greetings, labels, project names) documented here is **architecture evidence only** — the clone uses its own content.
- Fonts: Neue Montreal is commercial (Pangram Pangram; licences from ~$40) — the clone ships Instrument Sans (OFL) or Inter; see `../design/typography-analysis.md`.
- Media: all reference imagery/video is copyrighted — the clone uses the owner's own photo and locally generated demo media.
- Code techniques (lerp loops, curtain timings, CSS values) are not copyrightable expression and are re-implemented from scratch in TypeScript; the reference's own `index-new.js` is preserved in `../engineering/evidence/reference-index-new.js` strictly as research evidence and must not be shipped.
