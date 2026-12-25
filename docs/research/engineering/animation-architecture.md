# Engineering — Animation Architecture (clone blueprint)

How to organize the motion system in the astro-portfolio so it can reproduce the measured reference while staying maintainable. Mirrors `reference/technology-investigation.md` §4 but in the clone's TypeScript idiom.

## 1. Module map (extends the current repo layout)

```
src/lib/
├── animation/
│   ├── gsap.ts                 registered plugins (core + ScrollTrigger)   [exists]
│   ├── motion-config.ts        ALL measured constants (single source)      [extend]
│   └── reveals.ts              word-masks, fade-ins, parallax scrubs       [extend]
├── scrolling/lenis.ts          single instance + scrolled-state trigger    [extend]
├── transitions/
│   └── transition-controller.ts  curtain cover/reveal + destination word   [extend]
├── interactions/
│   ├── magnetic.ts             budget model + elastic return               [rewrite]
│   ├── cursor.ts               3-layer sticky cursor                       [rewrite]
│   └── work-preview.ts         tile-strip hover preview                    [rewrite]
├── menu.ts                      right-slide choreography                    [extend]
├── preloader.ts                 greeting beat + once-in release             [tune]
├── filters.ts                   fade → scrollTo → swap choreography         [extend]
└── app.ts                       orchestrator (global-once vs per-page)      [exists, correct]
```

## 2. motion-config.ts — the constants file (measured values)

```ts
export const M = {
  preloader: { beat: 0.15, wordsFade: { d: .8, ease: 'power4.out' },
               curtain: { d: .8, ease: 'power4.inOut' }, hem: { d: 1, ease: 'power4.inOut' },
               onceInHome: { d: 1.5, ease: 'expo.out', stagger: .07, from: '50vh' },
               onceInPage: { d: 1, ease: 'expo.out', stagger: .05, from: '50vh' } },
  transition: { cover: { d: .5, ease: 'power4.in' }, reveal: { d: .8, ease: 'power3.inOut' },
                hem: { d: .85, ease: 'power3.inOut' }, word: { d: .8, ease: 'power4.out', y: -50 },
                onceInDelay: .8, guard: 495, timeout: 7000 },
  magnetic: { budget: { hamburger: [50,25], nav: [24,12], social: [20,10], cta: [100,50], row: [25,15] },
              chase: { d: 1.5, ease: 'power4.out' }, leave: { d: 1.5, ease: 'elastic.out(1, 0.3)' },
              fill: { d: .6, ease: 'power2.inOut' }, color: { d: .3, ease: 'power3.in', leaveDelay: .3 },
              gate: 540 },
  cursor: { lerp: { image: 12, btn: 7, span: 6 }, size: 'clamp(3.75em, 5.5vw, 5em)',
            sizeBig: 1.66, sizeHover: 1.45, resize: { d: .4, ease: [0.34, 1, 0.64, 1] }, bounce: 400 },
  menu: { panel: { d: .8, ease: [0.7, 0, 0.2, 1] }, arc: { d: .85, ease: [0.7, 0, 0.2, 1] },
          link: { d: .8, from: '15vw', delays: [.1, .13, .16, .19] }, backdrop: .35 },
  scroll: { revealWord: { d: 1, ease: 'power3.out', stagger: .01 },
            fadeIn: { d: 1.75, ease: 'expo.out', y: '2em' },
            scrollTo: { d: .7, ease: [0.7, 0, 0.35, 1] }, scrolledStart: 'top -30%' },
  hero: { portrait: { speed: -3, range: 306 }, role: { speed: 1, range: -45 },
          name: { speed: 4, range: -337 }, marquee: { d: 18, servicesD: 10 } },
} as const;
```
(Values cross-referenced to evidence docs; `[ease]` arrays converted to GSAP `CustomEase`/`BezierFunction` at runtime.)

## 3. Lifecycles (who owns what, and when it re-runs)

| System | Created | Destroyed | Notes |
|---|---|---|---|
| Lenis + ticker | once per session (boot) | never | global |
| Cursor 3-layer loop | once per session | never (layers re-queried per page) | DOM nodes inside per-page shells → re-bind targets on `astro:page-load` |
| Transition controller | once | never | listens document-level Astro events |
| Magnetic | per page | listeners die with DOM | cleanup registry (exists) |
| Menu | per page | same | Escape handler document-level (exists) |
| ScrollTrigger reveals/scrubs | per page | `kill()` all page triggers on `astro:before-swap` | current cleanup registry already does this |
| Preloader | first load only (session skip) | — | dispatches `site:preloader-done` (exists) |

Rule (learned from the reference's Barba wiring): **everything page-scoped rebuilds on navigation; everything global survives.** The reference does exactly this (initScript re-runs in beforeEnter; Locomotive re-inits; ScrollTriggers all-killed).

## 4. DOM contracts (components must render)

- `[data-magnetic="hamburger|nav|social|cta|row"]` + optional `data-magnetic-text` ratio override → magnetic.ts binds by budget name.
- `[data-once-in]` → collected per page, released by preloader/transition with viewport-derived start (`50vh` desktop / `10vh` mobile via `window.innerWidth > 540` — the reference's exact gate).
- `[data-reveal="words|fade"]` → reveals.ts.
- `[data-parallax]` with `data-speed` → ScrollTrigger scrub with px range from M.hero (or per-section maps for case pages).
- `.curtain`, `.curtain__word`, `.curtain__hem-top/.curtain__hem-bottom` → transition controller.
- `.menu`, `.menu__backdrop`, `.menu__arc`, `.menu__link` → menu.ts.

## 5. Ordering guarantees (the invisible correctness layer)

1. Fonts: `document.fonts.ready` awaited before `ScrollTrigger.refresh()` (prevents wrong start positions — current code refreshes on rAF; add fonts.ready).
2. Images: `loading="lazy"` below fold, but first hero portrait eager + `fetchpriority=high` (reference uses poster+eager hero).
3. Every destroy path must be idempotent (menu Escape during transition, filter click during scroll).
4. `ScrollTrigger.refresh()` after: fonts ready, images decoded, menu close (layout unchanged but good hygiene), filter swaps, each `astro:page-load`.
5. No `setTimeout` chains for sequencing — GSAP timeline positions (`=-.8` style) as the reference does (pass 2 filter code in the reference used setTimeout staging; keep timeline-first except for the 300/700/1000 filter staging where reference literally used timeouts — port as timeline callbacks).

## 6. Testing hooks

- `window.__measure = true` debug mode: logs each timeline's actual duration/ease on play (compare against M table).
- Automated parity check (scripts/parity_check.ts, build-phase): run the built site + reference side-by-side headless, compare curtain top curves, magnetic displacement at probe points, marquee period — outputs diff table. Ground truth = `engineering/evidence/runtime-pass*.json`.
