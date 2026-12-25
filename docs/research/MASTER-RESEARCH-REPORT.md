# MASTER RESEARCH REPORT — dennissnellenberg.com Post-Mortem

**Date**: 2026-12-22 · **Method**: raw source capture (19 pages) + headless runtime measurement (1440/768/375, 16ms sampling) + verified web research · **Scope**: design/motion/interactions only — no content is copied into the clone.
**Companion docs**: full detail in `reference/`, `design/`, `animations/`, `interactions/`, `comparisons/`, `engineering/`; raw proof in `engineering/evidence/`.

---

## Executive summary

The reference is a **2022 PHP/Kirby multi-page site** (no React/Next/TS at all) whose entire celebrated feel is produced by a small, disciplined toolkit: **GSAP 3.9.1 + ScrollTrigger + Barba 2.10.3 + Locomotive v4 (lerp 0.1) + jQuery** (~265KB JS), Neue Montreal self-hosted as "Dennis Sans", and one composited motif — **dark curtains and hems with wide flat arcs** (`#141517` rounded-divs that flatten) — reused for preloader, page transitions, footer entrance and menu edge. The "butter smoothness" is structural, not tuned: transform-only motion, one lerp pipeline (scroll lerp 0.1; cursor layers ÷12/÷7/÷6; magnetic 1.5s power4 chase + elastic return), sections translated as independent layers, zero layout animations (measured CLS 0, ~59.8fps), and a preloader that shields all font/media loading behind a choreographed 5.3s intro. Every timing in this report is **measured from the running site or read from its own JS/CSS** — unverified items are explicitly flagged (§B, §E of the evidence register).

---

## §A — Question 1: Which interactions are *reliably identified*?

**31 behaviours, all with measured/CSS-verified parameters** (full docs per item):

| # | Interaction | Key measured parameters |
|---|---|---|
| 1 | Preloader greeting cycle (home) | 9 words, ~150ms beat, y −50 fade, .8s power4.out |
| 2 | Preloader curtain exit | .8s power4.inOut; hem 10vh→0 over 1s (5vh mobile) |
| 3 | once-in page entrance | 50vh→0, 1.5s expo.out, stagger .07 (home) / 1s .05 (pages); mobile 10vh/20vh |
| 4 | Page transition cover | .5s **power4.in**, hem .4s, guard `delay(495)` |
| 5 | Page transition reveal | .8s **power3.inOut**, bottom hem .85s, destination word y −50 |
| 6 | Barba semantics | sync:true, timeout 7s, kill-triggers→reinit cycle, `window.scrollTo(0,0)` |
| 7 | Smooth scroll | Locomotive lerp **0.1**, native on tablet/phone, touchMultiplier 2 |
| 8 | Section-layer scrolling | sections translate individually (measured −583.8px while others 0) |
| 9 | Parallax speeds | portrait −3 (+306px), role +1 (−45px), name +4 horizontal (−337px), footer −4, case images ±1…2.5 |
| 10 | `main.scrolled` state | fires at `top -30%` (270px @900vh) |
| 11 | Hamburger reveal | scale(0)→1, `.4s cubic-bezier(.34,1.5,.64,1)`, hidden at page top |
| 12 | Menu panel | right slide `100%+6vw`→0, **.8s cubic-bezier(.7,0,.2,1)**; arc edge .85s; backdrop .35 |
| 13 | Menu link stagger | translate 15vw→0, per-index delays **.1/.13/.16/.19s** |
| 14 | Magnetic buttons | per-element px budgets (50/24/20/100/25, text ½), 1.5s power4.out chase, **elastic.out 1.5s return** (measured crossings 49/283/516/749ms) |
| 15 | Button fill wipe | circle 150%×200%, y −76%→0, .6s power2.inOut; colour flip .3s power3 (leave delay .3) |
| 16 | 3-layer sticky cursor | lerp ÷12 (image) / ÷7 (disc) / ÷6 ("View" label), single ticker, sizes clamp(3.75em,5.5vw,5em), ×1.66 tile state, .4s (.34,1,.64,1) size changes |
| 17 | Work-row hover preview | vertical tile strip translateY −(i/count·100%), .6s power2.inOut + 400ms bounce; row shift ±0.1×container-padding (measured ±11.52px), siblings dim .33 |
| 18 | Word-mask reveals | `.span-line` overflow masks, y 100%, 1s power3.out, stagger .01, **reversible (play/reset)** |
| 19 | Fade-in blocks | y 2em, **1.75s expo.out** |
| 20 | Footer hem scrub | height→0 + arrow 15°→0, scrub, start 0% 100% |
| 21 | About bg scrub | #FFFFFF→#E9EAEB across about-header→about-services (measured frames) |
| 22 | Marquee | clone-roll 18s (services 10s reversed), direction flips with scroll, no velocity scaling |
| 23 | Hero arrow | rotate 90° scrub, desktop only (matchMedia 721px) |
| 24 | Badge/globe rotations | −90° / 90° scrubs |
| 25 | Video inview | play 120% / pause −20%, muted loop playsinline |
| 26 | Filters choreography | fade .25s → scrollTo top 700ms `[0.7,0,0.35,1] disableLerp` → swap → refresh (300/700/1000ms staging) |
| 27 | View cookie | rows/columns, 14 days, re-applied per transition |
| 28 | Live clock | 1s tick, timezone, uppercase |
| 29 | Contact form | 5 numbered floating-label fields + honeypot; `.not-empty` class mechanic |
| 30 | Keyboard | Escape closes menu (only binding) |
| 31 | Type/colour/spacing system | Neue Montreal 300/450/800; h5 label pattern (.6em uppercase .05em 50%); tokens `#1C1D20/#141517/#999D9E/#455CE9/#E9EAEB`; vh-based rhythm clamp(5em,21vh,12em); breakpoints 1200/1024/1000/900/840/720/620/540/460/450/390/380, behavioural gate **540**, GSAP gate **721** |

## §B — Question 2: What is *not fully understood* yet?

Honest gaps (each blocks full 100/100 parity until closed):

1. **Wheel→lerp latency on real hardware** — CDP wheel events don't reach Locomotive in headless (evidence/wheel-headless-diagnosis.json); constants are source-verified (lerp 0.1) but the *finger-feel* (wheel detent → acceleration curve) is unmeasured. Needs one real-mouse session or a puppeteer `Input.dispatch` CDP-level test.
2. **Menu behaviour ≤540px across transitions** — the Barba leave-hook that auto-closes the menu binds only >540px; what the mobile menu does during a transition is inferred (closed on arrival), not observed.
3. **Contact form server round-trip** — PHP POST timing/redirect UX not measured (clone's async submit makes this moot, but noted for parity).
4. **iOS Safari specifics** — `--vh` recalculation, video autoplay policies and Locomotive's native-scroll parallax feel on real iOS are unverified (headless limitation; E5 in evidence register).
5. **Ultrawide ≥2560px name-band overflow** — `max(9em,15vw)` grows unbounded; whether the reference re-centers or clips is not captured (no ultrawide probe run).
6. **Exact bounce curve of the preview image** — the 400ms `.mouse-pos-list-image-bounce` plays once per activation; its curve (scale? yPercent?) is CSS'd in a minified context — magnitude inferred from one screenshot, not sampled at 60fps.

None of these block the build; all are scheduled in the roadmap's verification phase with named experiments to close them.

## §C — Question 3: Which stack is best suited, and why?

**Astro 5 + TypeScript + GSAP + Lenis (the current repo) — confirmed by evidence, not by habit** (full evaluation: engineering/stack-evaluation.md):

- The reference's excellence is **stack-agnostic motion constants** (GSAP easings, lerp divisors, CSS curves) — all portable.
- The reference is a **server-rendered multi-page site with a JS layer**; Astro is the same architecture class (Next.js is not — it's a hydrated SPA; Vanilla+Barba is literally the reference's aging stack: Barba barely maintained, jQuery-era duplication for 13 routes).
- Astro ClientRouter already reproduces Barba `sync:true` cover-swap-reveal semantics in the current repo (proven by its working transition-controller); remaining delta is measured timings/eases, not engine work.
- Astro ships the least JS (no framework runtime), matches the owner's Cloudflare Workers deploy, and keeps TS strict + component partials for maintainability.
- Explicitly rejected: running Barba alongside ClientRouter (two routers), and Astro's native View Transitions (cannot produce the covering-curtain + once-in handoff).

Ported from the reference's stack where it measurably matters: the DOMParser destination-word swap, per-namespace loader variants, the 495ms guard, and the kill-triggers/reinit cycle.

## §D — Question 4: What must change in the current astro-portfolio?

Prioritized, file-level list (full detail: comparisons/implementation-gaps.md — items A1–F):

1. **Magnetic model** — replace the single 0.35 multiplier with per-element px budgets + elastic return (biggest recognizable gap).
2. **Cursor → 3 layers** with ÷12/÷7/÷6 lerp + active/active-big/pressed states; preview **tile-strip** mechanic + bounce.
3. **Transition character** — cover power4.in .5s / reveal power3.inOut .8s / destination word in curtain / once-in delay .8 from 50vh; curtain #141517.
4. **Navigation architecture** — remove inline desktop nav (reference has none), hamburger hidden until 30% scrolled, menu arc edge + 15vw link slides with .1/.13/.16/.19 delays.
5. **Hero parallax to measured ranges** (portrait 306px, name −337px horizontal) + uncapped `max(9em,15vw)` name + 18s marquee.
6. **Reveal system** — word masks reversible, fade-ins 1.75s expo, about bg scrub, badge rotation.
7. **Type scale up** — h1 216px-class, h5-label pattern (.6em uppercase .05em 50%), tiered border alphas.
8. **Micro parity** — 1s clock, filter choreography, `.not-empty` 01–05 contact fields + honeypot, `cursor: wait` on loads, --vh recalc on menu open.
9. Keep the clone's own improvements (reduced-motion, focus trap, async form, session-skip) — documented deviations.

**Research phase verdict: COMPLETE.** All four questions answered from measured evidence; remaining unknowns are isolated, named, and scheduled. Development can start from IMPLEMENTATION-ROADMAP.md phase 0 without violating the "no development before research" rule.

---

## Appendix — The one-page "feel recipe" (for daily reference during the build)

> Dark `#141517` arcs cover and reveal everything; content enters from 50vh with Expo decay; the pointer drags three lerped ghosts behind it; buttons chase the cursor for 1.5s and snap home on elastic; scroll decays at lerp 0.1 while sections glide as independent layers; text unmasks word-by-word and *re-arms* when you scroll back; the footer rises at −4 with a flattening hem; and none of it ever touches layout.
