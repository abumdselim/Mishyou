# Comparisons — Animation Differences

Reference motion (measured, this folder) vs current astro-portfolio motion (from its source: motion-config.ts, preloader.ts, hero.ts, menu.ts, transition-controller.ts, magnetic.ts, cursor.ts, reveals.ts, marquee.ts).

## 1. Preloader

| Aspect | Reference (measured) | Current | Gap |
|---|---|---|---|
| Greeting cadence | 150ms per word, y −50 fade | 0.2s beat ("calibrated") | ⚠️ close; tighten to .15s |
| Counter | none (no % counter on reference!) | `000→100` counter exists | **current has extra** — reference has no counter; keep or remove? (clone's own UX; reference-parity = remove) |
| Curtain exit | .8s Power4.easeInOut, top→−100% | .8s power4.inOut yPercent | ✅ |
| Hem | 10vh→0, 1s Power4.inOut | SVG path morph .7s | ⚠️ different mechanic (path vs height) but visually equivalent; timing .7 vs 1.0s — lengthen |
| once-in | 1.5s Expo.out stagger .07 from 50vh | hero timeline .9s stagger .09 + yPercent 110 | ⚠️ shorter, gentler — reference's 50vh/1.5s is much more dramatic |
| Total | ~5.3s home / ~2.5s inner | ~4s + session skip | session skip = clone improvement, keep |

## 2. Page transitions

| Aspect | Reference | Current | Gap |
|---|---|---|---|
| Cover | .5s **Power4.easeIn** (accelerating) | .55s power4.inOut curtain | ⚠️ ease character differs (in vs inOut) |
| Reveal | .8s **Power3.easeInOut** | .6s power4.inOut | ⚠️ quicker + wrong family |
| Destination word | next-page label, y −50, .8s | label? (curtain has none) | **missing** — add destination label to curtain |
| Guard | `await delay(495)` before swap | awaits cover in before-preparation | ✅ equivalent |
| once-in handoff | starts behind curtain, delay .8, 1s Expo from 50vh | exists but shorter | ⚠️ tune |
| Scroll lock | scroll.stop() during | Lenis stop | ✅ |

## 3. Smooth scroll

| Aspect | Reference | Current | Gap |
|---|---|---|---|
| Engine | Locomotive lerp .1 | Lenis duration 1.15 expoOut | ✅ equivalent character (time-based) |
| Mobile | native (no smooth) | smoothTouch off | ✅ |
| Section layers | sections translate individually | single Lenis wrapper | ⚠️ Lenis design — acceptable (visual result near-identical), keep |
| Programmatic scrollTo | 700ms `[0.7,0,0.35,1]` disableLerp for filters | not used | ⚠️ adopt for filters/top-CTA |
| scrolled class | ScrollTrigger top −30% | **missing** (hamburger always visible) | **add** |

## 4. Menu

| Aspect | Reference | Current | Gap |
|---|---|---|---|
| Panel slide | .8s cubic-bezier(.7,0,.2,1) = power4.inOut-ish | .7s power4.inOut | ⚠️ close; exact .8s + (.7,0,.2,1) |
| Arc edge | .85s width 6vw→0 | **missing** | add |
| Link stagger | transition-delays .1/.13/.16/.19 + translate 15vw | yPercent stagger .07 | ⚠️ reference slides **from the right** (15vw), not from below; delays not equal-spaced (30ms steps) |
| Backdrop | opacity .35 | autoAlpha .5? | tune to .35 |
| Hamburger morph | bars→X CSS .3s | exists | ✅ |
| Active bg | blue fill on hamburger | check | minor |

## 5. Magnetic + cursor

| Aspect | Reference | Current | Gap |
|---|---|---|---|
| Magnetic model | px budget per element (50/24/20/100/25), text ½, **Elastic 1.5s return** | single 0.35 multiplier, quickTo power3, no elastic return | **biggest interaction gap** — adopt budgets + elastic leave |
| Cursor | 3 layers ÷12/÷7/÷6, states active/active-big/pressed | 1 layer quickTo | **upgrade to 3 layers** |
| Preview strip | vertical strip translateY per row, .6s power2 | per-project swap exists (clip/scale) | ⚠️ switch to strip mechanic |
| Bounce | 400ms one-shot on activation | none | add |

## 6. Reveals & scrubs

| Aspect | Reference | Current | Gap |
|---|---|---|---|
| Word reveal | y 100% masks, stagger .01, 1s power3.out, **toggleActions reset (reversible)** | batch, .65s power4.out, once: true | ⚠️ reference replays on scroll-back; current plays once |
| Fade-in | y 2em 1.75s expo | .8s | ⚠️ reference slower/heavier |
| Footer hem scrub | height→0 + arrow 15°→0 | scrub exists | ✅ |
| About bg scrub | white→#E9EAEB across sections | not present | add |
| Badge rotation | −90° scrub | not present | add (clone's own badge) |
| Video inview | play/pause 120%/−20% | videos? (clone has few) | adopt when media added |
| Marquee | 18s/10s roll, direction flip only | 22s + velocity coupling | ⚠️ velocity coupling is an enhancement — keep but document as deviation; 18s base |
| Parallax speeds | portrait −3 (306px), role +1, name +4 (−337px) | portrait 8%, others partial | ⚠️ adopt measured px ranges |

## 7. Summary: animation fidelity ranking (worst gaps first)

1. Magnetic model (budgets + elastic return) — the single most recognizable micro-interaction.
2. 3-layer cursor + preview strip.
3. once-in drama (50vh/1.5s/Expo/.07) + destination-word curtain + cover/reveal ease character.
4. Hidden hamburger + scrolled state.
5. Menu link entrance (15vw right-slide, 30ms delay steps, arc edge).
6. Word-reveal reversibility + slower fade-ins.
7. Parallax travel distances (measured px), about bg scrub, badge rotation.
