# IMPLEMENTATION ROADMAP — reference-parity build phases

Precondition (met): research phase complete — every phase below cites measured evidence, not estimates. Development starts only from Phase 0. Effort units are focused sessions (~45–90 min each).

## Phase 0 — Parity harness (½ session) — *before touching UI*
- [ ] Port the measured constants into `motion-config.ts` (engineering/animation-architecture.md §2 table verbatim).
- [ ] Build `scripts/parity_check.mjs`: headless Playwright run of the built site + reference, sampling curtain top curve, magnetic displacement probes, marquee period, menu navX curve → diff table against `research/engineering/evidence/runtime-pass*.json` (ground truth).
- [ ] Define pass bar: cover ≤ ±40ms of .5s, reveal ≤ ±60ms of .8s, magnetic corner displacement within ±15% of budget, marquee period 18s ±5%.
- Evidence: animations/*, interactions/*.

## Phase 1 — Motion character (1–1.5 sessions) — biggest feel change
- [ ] Transition controller: cover `power4.in .5s` → guard → swap → reveal `power3.inOut .8s`; hem .85s; curtain bg `#141517`.
- [ ] Destination word in curtain (DOMParser-from-next-document or route-name map), y −50, .8s power4.out.
- [ ] once-in: 50vh/1.5s/expo/stagger .07 (home), 1s/.05 (pages), mobile 10vh/20vh; delay .8 behind reveal; `cursor: wait` during.
- [ ] Preloader: beat .15s; drop the 000→100 counter (parity) — or keep if owner prefers (decision at build).
- [ ] Parity-check curtain curve → iterate.
- Evidence: animations/preloader.md, animations/page-transitions.md.

## Phase 2 — Pointer system (1–1.5 sessions)
- [ ] magnetic.ts rewrite: budget model `[data-magnetic=…]`, text ½ ratio, 1.5s power4.out chase, `elastic.out` 1.5s leave, gate ≤540px/touch.
- [ ] cursor.ts rewrite → 3 layers ÷12/÷7/÷6 single ticker; states idle/active/active-big/pressed; sizes + `.4s (0.34,1,.64,1)` resize.
- [ ] work-preview.ts → tile strip translateY −(i/count·100%) .6s power2.inOut + 400ms bounce; row shift ±0.1×container-pad; sibling dim .33.
- [ ] Button fill: circle 150%×200% y −76%→0 wipe + colour flip .3s (leave delay .3).
- Evidence: interactions/magnetic-buttons.md, custom-cursor.md, project-hover.md.

## Phase 3 — Navigation architecture (1 session)
- [ ] Remove inline desktop nav from Header (reference: no navbar); brand into hero + menu.
- [ ] Hamburger: fixed top-right, `scale(0)` → scrolled reveal `.4s cubic-bezier(.34,1.5,.64,1)`; blue active bg; bars→X.
- [ ] scrolled-state ScrollTrigger (`top -30%`) on main.
- [ ] Menu: arc edge (rounded-div width 6vw→0, .85s), links translate 15vw→0 delays .1/.13/.16/.19, backdrop .35, Escape/backdrop (keep focus trap).
- Evidence: animations/navigation.md, design/layout-geometry.md §8.

## Phase 4 — Hero & scroll system (1–1.5 sessions)
- [ ] Hero parallax to measured ranges: portrait y 0→306, role 0→−45, name x 0→−337 (scrub); arrow 90° desktop; uncap name `max(9em,15vw)`; mobile bottom 33vh.
- [ ] Marquee 18s base (services 10s reversed), direction-flip only; decide velocity-coupling keep/remove (flagged deviation).
- [ ] reveals.ts: word masks 1s power3.out stagger .01 **reversible**; fade-in 1.75s expo y 2em; video inview helper.
- [ ] Lenis: `scrollTo(target,{duration:.7, easing:[0.7,0,0.35,1]})` API for filters; `document.fonts.ready → ScrollTrigger.refresh()`.
- Evidence: animations/hero-animation.md, scroll-animations.md, smooth-scrolling.md.

## Phase 5 — Sections & pages (1–1.5 sessions)
- [ ] Work rows 44/20/22/14 + label patterns; filters choreography (fade .25s → scrollTo → swap → refresh, 300/700/1000 staging as timeline callbacks); view cookie (localStorage, not js-cookie).
- [ ] About: services bg scrub white→#E9EAEB; badge −90° scrub; portrait arrow 60°.
- [ ] Contact: 01–05 numbered fields + honeypot (clone's own questions); `.not-empty` labels.
- [ ] Case pages: per-block bg colours, device/fullwidth variants, case footer hem + next-case CTA (already largely built — align scrubs with catalogue).
- [ ] Footer: hem scrub + arrow 15°→0; clock 1s tick; version label.
- Evidence: animations/scroll-animations.md, interactions/micro-interactions.md, reference/page-architecture.md.

## Phase 6 — Type & styling polish (1 session)
- [ ] Display scale: h1 `calc(clamp(3.25em,7vw,8em)*.875)`; h5-label utility (.6em uppercase .05em 50%); tiered borders (.175/.2/.225@540).
- [ ] Rhythm tokens → viewport-proportional set; `--vh` recalc on menu open; 540px behavioural gates everywhere.
- Evidence: design/typography-analysis.md, colors-and-spacing.md, responsive-behaviour.md.

## Phase 7 — Close the unknowns (research §B items) + verification (1 session)
- [ ] Real-wheel latency test (CDP-level input dispatch or real mouse session) → tune Lenis duration if needed.
- [ ] Mobile menu-across-transition behaviour; iOS `--vh`/autoplay spot-check on device if available.
- [ ] Ultrawide name-band probe (2560 viewport screenshot).
- [ ] Full parity_check re-run + fix deltas; FPS/CLS report against performance-strategy targets.
- [ ] Lighthouse: perf ≥ 95, a11y ≥ 95, CLS 0.

## Standing rules for every phase
1. No new interaction outside the research catalogue (comparisons lists the absences — keep the site that disciplined).
2. Every tuned number lands in `motion-config.ts` with a doc citation comment.
3. Parity check green before each phase merges; screenshots folder updated (research/screenshots build-log/).
4. Clone's own improvements (reduced-motion, focus trap, async form, session skip) stay, each labelled as a deviation in code comments.
5. Media for case pages: owner's own assets; R2 bucket for heavy media (credentials used at that phase only, never committed).
