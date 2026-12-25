# Animations — Preloader (first load + page transitions)

Measured from: `index-new.js` (initLoaderHome / initLoader / pageTransitionIn / pageTransitionOut) + runtime samples at 1440/768/375 (evidence/runtime-pass1 & pass2).

## 1. Home preloader (first visit) — `initLoaderHome`

Timeline (GSAP, all times from script + measured timestamps):

| Step | Animation | Duration | Ease | Measured |
|---|---|---|---|---|
| 0 | `.loading-screen` set top:0; `main .once-in` set y:**50vh** (mobile 10vh); `.loading-words` opacity 0, y −50; `html cursor: wait`; `scroll.stop()` | — | — | once-in held at 450px (=50vh@900) |
| 1 | loading-words fade in (opacity 0→1, y −50) | .8s | Power4.easeOut, **delay .5** | words visible from t≈1.0s |
| 2 | greeting cycle: each word shows `.01s` with **stagger .15s** (opacity 1 → 0 with .15s delay each) | 9 words ≈ 1.35s | none | measured beats ≈150ms: Hello 1291 → Bonjour 2324 → स्वागत हे 2477 → Ciao 2629 → Olá 2781 → おい 2902 → Hallå 3054 → Guten tag 3207 → Hallo 3358 |
| 3 | curtain `.loading-screen` top:0 → −100% | .8s | Power4.easeInOut, delay .2 | rise measured t≈3754→5054ms incl. delay |
| 4 | bottom rounded hem height 10vh → 0 (mobile 5vh) | 1s | Power4.easeInOut, starts `=-.8` | measured 90px→0 across rise |
| 5 | loading-words opacity → 0 | .3s linear | `=-.8` | — |
| 6 | `main .once-in` y 50vh → 0, **stagger .07s** | 1.5s | **Expo.easeOut**, `=-.8`, clearProps | measured: held 450px until t≈4.0s, then decays to 0 over ~1.4s (t 4070: 385px → 4888: 56px → 5306: 1px) |
| 7 | cursor wait → auto `=-1.2`; `scroll.start()` at end | — | — | — |

Total: **≈5.3–5.5s** from timeline start (matches measured: page interactive ~5.5s after load event).

Why it feels good: the greeting cadence (150ms) reads like a flip-clock; the curtain exit overlaps the once-in entrance (position `=-.8`) so content is already moving *while* the curtain lifts — the reveal is never empty.

## 2. Inner-page first load — `initLoader`

Same skeleton minus greeting cycle (words just fade in), shorter: no word stagger, once-in 1s stagger .05, total ≈2.5s. (Measured on /work, /about, /contact loads: curtain gone by ~3s.)

## 3. Transition curtain (between pages) — `pageTransitionIn` (cover)

| Step | Animation | Duration | Ease |
|---|---|---|---|
| 0 | `scroll.stop()`; curtain set top:100% (waits below viewport); html cursor wait | — | — |
| 1 | **cover**: top 100% → 0% | **.5s** | **Power4.easeIn** |
| 2 | top rounded hem height 0 → 10vh | .4s | Power4.easeIn, `=-.5` |
| 3 | loading-words (destination label, e.g. "Work") opacity 0→1, y −50 | .8s | Power4.easeOut, delay .05 |
| 4 | hem back to 0 (instant set), then **reveal**: curtain top 0 → −100% | **.8s** | **Power3.easeInOut**, `=-.2` |
| 5 | words opacity → 0 | .6s linear | `=-.8` |
| 6 | bottom hem 10vh → 0 | **.85s** | Power3.easeInOut, `=-.6` |
| 7 | cursor auto; reset curtain to top:100% for next run | — | — |

Measured home→work: cover 98→613ms (top 900→0 ≈ **0.5s**), word "Work" visible during hold, reveal 1206→1957ms to −900, once-in on the new page starts ≈2.2s after click. Barba `sync:true` + `await delay(495)` in `leave` — the current page is removed only after the curtain fully covers (495ms ≈ cover .5s), then the new page enters *behind* the curtain.

**The rounded hems are the signature**: top and bottom `.rounded-div` elements (height 10vh, `border-radius 50%`, 745% tall inner) flatten as the curtain moves — the curtain edge is a wide flat arc, never a rectangle. Clone must reproduce the hem element + its height animation, not just the panel slide.

## 4. New-page entrance — `pageTransitionOut`

- `main .once-in` set y 50vh (mobile 20vh) → 0: **1s, Expo.easeOut, stagger .05, delay .8** (waits under curtain), clearProps at end.
- `scroll.start()` immediately (page scrollable while once-in still settling).
- Measured on /work reload: once-in values 3/5/6px remaining at probe start decaying to 0 by ~650ms (tail of the 1s expo curve).

## 5. Rules for the clone

1. Curtain = dark panel `#141517` with top+bottom arc hems (10vh desktop / 5vh mobile) that flatten during cover/reveal.
2. Destination label (page name) in the curtain, y −50 fade-in, matching measured timings above.
3. Cover .5s `power4.in`, reveal .8s `power3.inOut`, hem .85s `power3.inOut` — keep these exact.
4. Kill old page only after full cover (495ms guard), start new page's entrance behind the curtain with .8s delay.
5. `scroll.stop()` on cover, `scroll.start()` on entrance; cursor: wait during.
6. First-visit home gets the greeting cycle (150ms beat, 9 words, use clone's own greetings), inner loads the short variant; session-visit skip is the clone's own UX (reference replays every cold load).
