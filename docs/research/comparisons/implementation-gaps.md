# Comparisons — Implementation Gaps (current astro-portfolio → reference parity)

Concrete, file-level changes needed in the astro-portfolio repo to reach the measured reference behaviour. Ordered by impact; each item links the evidence doc. "Deviation-keep" = intentional difference to preserve (accessibility/UX improvements over the 2022 reference).

## A. Motion system (src/lib/animation/motion-config.ts)

| # | Change | From | To | Evidence |
|---|---|---|---|---|
| A1 | Add curtain easings | `curtain: power4.inOut` | `cover: power4.in .5s`, `reveal: power3.inOut .8s`, `hem: power3.inOut .85s` | animations/page-transitions.md |
| A2 | once-in preset | — | `y 50vh, 1.5s, expo.out, stagger .07 (home) / 1s, .05 (pages), mobile 10vh/20vh` | animations/preloader.md |
| A3 | Add magnetic budgets | single 0.35 | data-attribute budgets: hamburger 50/25, nav 24/12, social 20/10, CTA 100/50, rows 25/15; text = ½; leave `Elastic.easeOut 1.5` | interactions/magnetic-buttons.md |
| A4 | Word-reveal preset | .65s once | `1s power3.out, stagger .01, toggleActions play none none reset` | animations/scroll-animations.md §2 |
| A5 | Fade-in preset | .8s | `1.75s expo.out, y 2em` | §3 |
| A6 | Menu timings | .7s | panel `.8s cubic-bezier(.7,0,.2,1)`, links `translate(15vw)→0` + delays .1/.13/.16/.19, arc `.85s` | animations/navigation.md |

## B. Components (src/components/**)

| # | Component | Change |
|---|---|---|
| B1 | Header.astro | Remove inline desktop nav (reference has no navbar); brand mark moves into hero + menu; hamburger becomes fixed, `scale(0)` until `main.scrolled` |
| B2 | Menu.astro | Add `.fixed-nav-rounded-div` arc edge; link entrance from right (15vw) with 30ms delay steps; backdrop opacity .35; blue active hamburger |
| B3 | Curtain.astro | Curtain bg `--c-dark-deep #141517`; add destination label slot (page name, y −50 fade); hem 10vh/5vh mobile; keep SVG-hem but time .85s→match |
| B4 | Preloader.astro | Greeting beat .15s; drop the 000→100 counter (reference has none) or keep as clone-UX (decision: remove for parity); hem exit 1s power4.inOut |
| B5 | Cursor.astro → 3 layers | `.mouse-pos-list-image/-btn/-span` with ÷12/÷7/÷6 lerp on one ticker; states active/active-big/pressed; sizes clamp(3.75em,5.5vw,5em), ×1.66 tiles |
| B6 | WorkShowcase.astro | Row columns 44/20/22/14; floating preview = vertical tile strip translateY −(i/count×100)% .6s power2.inOut + 400ms bounce; hover shift ±0.1×container-padding; siblings .33 |
| B7 | sections (about) | Services bg scrub `#FFFFFF→#E9EAEB` (ScrollTrigger scrub across about-header→about-services); awards badge −90° scrub |
| B8 | Footer.astro | Clock tick 1s (from 60s); keep Dhaka tz |
| B9 | Contact page | Numbered 01–05 field pattern (clone's own questions) + honeypot input; keep async submit (deviation-keep) |
| B10 | Hero.astro | Parallax ranges to measured: portrait y 0→306px scrub, role y 0→−45px, name x 0→−337px (in addition to marquee roll 18s); uncap name size on ultrawide (`max(9em,15vw)`) |

## C. Libraries / libs (src/lib/**)

| # | File | Change |
|---|---|---|
| C1 | scrolling/lenis.ts | Add `scrolled` ScrollTrigger (top −30% → class on main); expose `scrollTo(target, {duration:.7, easing:[0.7,0,0.35,1], immediate:disableLerp})` for filters |
| C2 | interactions/magnetic.ts | Budget model + elastic leave (A3); disable ≤540px |
| C3 | interactions/cursor.ts | 3-layer system (B5); single gsap.ticker loop, no CSS transitions on position |
| C4 | interactions/work-preview.ts | Strip mechanic (B6); re-init per navigation |
| C5 | animation/reveals.ts | Word masks reversible (A4); add video-inview helper (`0% 120% / 100% -20%`) |
| C6 | menu.ts | Right-slide link choreography + Escape + arc timing; focus trap stays (deviation-keep) |
| C7 | transitions/transition-controller.ts | Cover/reveal ease swap (A1); destination word; once-in handoff delay .8 |
| C8 | filters.ts | Fade 300ms → scrollTo top (700ms bezier) → swap → refresh choreography |
| C9 | clock.ts | 1s interval |
| C10 | preloader.ts | Beat .15s; once-in release per A2 (home long variant) |

## D. Styling (src/styles/**)

| # | Change |
|---|---|
| D1 | h5-label pattern: `.6em uppercase ls .05em opacity .5` as a utility class used for all micro-labels |
| D2 | Display scale: `--fs-h-display: calc(clamp(3.25em,7vw,8em) * .875)` (216px @1440); footer h2 `calc(clamp(3.25em,7vw,8em)*.875)` |
| D3 | Tiered border alphas .175/.2 (+.225 @540) |
| D4 | Buttons: `.btn-fill` circle 150%×200% slide + inset 1px shadow ghost pills (replace current hover mechanics where different) |
| D5 | Mobile gates: 540px behavioural switch (once-in 10vh, hem 5vh, magnetic/cursor off), `--vh` recalc on menu open |
| D6 | Section rhythm tokens → `clamp(5em,21vh,12em)` / `clamp(2.5em,8vw,8em)` / `clamp(1.5em,4vw,2.5em)` (viewport-proportional) |

## E. Keep-as-improvements (documented deviations from reference)

- Reduced-motion support, focus trap in menu, accessible focus styles, async form submit, session-skip preloader, single-Lenis (simpler than section-layers), Instrument Sans (licence), marquee velocity coupling (or remove for strict parity — decide at build time), 404/SEO meta.

## F. Estimated effort (build phase)

- C2+C3+B5 (magnetic+cursor): ~1 session — highest perceptible payoff.
- A1+B3+C7 (transition character): ~½ session.
- B1+B2+C6 (nav architecture): ~1 session.
- B6+C4 (preview strip): ~1 session.
- B10+C1+D2/D6 (hero parallax + scale + rhythm): ~1 session.
- Remaining D-items + polish: ~1 session.
