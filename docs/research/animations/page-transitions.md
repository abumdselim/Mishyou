# Animations — Page Transitions

The site's signature effect. Measured end-to-end (home→work run) + read from index-new.js + Barba 2.10.3 semantics.

## 1. Engine wiring

```
barba.init({
  sync: true,            // old page leaves WHILE new page enters
  timeout: 7000,
  transitions: [
    { name: 'default',
      once(data)      → initSmoothScroll + initScript + initCookieViews + initLoader()      [first visit, inner pages]
      leave(data)     → pageTransitionIn(); await delay(495); data.current.container.remove()
      enter(data)     → pageTransitionOut(); initNextWord(data)
      beforeEnter(data)→ ScrollTrigger.getAll().forEach(t => t.kill()); scroll.destroy();
                        initSmoothScroll(data.next.container); initScript()
    },
    { name: 'to-home', once → … initLoaderHome() }                                          [first visit on home]
  ]
})
hooks: before → html.is-transitioning; after → remove class + scroll.init()+stop();
        enter → scroll.destroy(); afterEnter → window.scrollTo(0,0) + initCookieViews()
```

Key mechanics:
- **sync:true** — both containers live in the DOM simultaneously (old on top of new); the curtain covers the swap.
- **`await delay(495)`** in `leave` — the old DOM is removed only after the curtain fully covers (cover = .5s ≈ 495ms guard).
- `initNextWord` parses the *incoming* page's HTML (DOMParser) and swaps `.loading-words` content so the curtain shows the destination label (e.g. "Work") during the cover — the label is always correct even mid-sequence.
- ScrollTriggers all die and the Locomotive instance is rebuilt per navigation (`beforeEnter`), then `window.scrollTo(0,0)` in `afterEnter` + cookie-restore of view mode.
- `html.is-transitioning` class prevents double-click transitions.

## 2. The visual timeline (measured home→work at 1440)

| t (from click) | Event |
|---|---|
| 0 | click; `scroll.stop()`; curtain starts rising from bottom (top: 100% → 0, **.5s Power4.easeIn**) |
| ~98ms | curtain top visibly moving (measured first delta) |
| ~482ms | **fully covered** (top=0 measured at 613ms incl. probe latency) — old page removed; new page mounted behind; destination word "Work" fades in (y −50, .8s Power4.easeOut) |
| ~1.2s | hold with word visible |
| ~1.5s | reveal begins: top 0 → −100% (**.8s Power3.easeInOut**), top hem flattens |
| ~1.78s | curtain gone (−900 measured at 1809ms) |
| ~2.2s | new page `.once-in` elements start rising (50vh→0, 1s, Expo.easeOut, stagger .05, delay .8 from reveal start) |
| ~3.2s | once-in settled; `scroll.start()` already active (starts at pageTransitionOut start) |

Bottom hem (10vh) reappears as the curtain rises and then flattens 0 over .85s `Power3.easeInOut` — the "double arc" as the curtain exits.

## 3. Failure modes handled (clone must too)

- Barba `timeout: 7000` — if the next document fails, force navigation.
- Loader replays on cold loads (`once` per real page load; Barba caches).
- Menu auto-close on leave (desktop).
- Scroll restoration: always top (`window.scrollTo(0,0)`), `scrollRestoration` irrelevant because Barba manages history.
- View-mode cookie re-applied after each transition (`initCookieViews` in afterEnter).

## 4. Astro ClientRouter equivalence (clone reality)

The reference's Barba semantics map to Astro ClientRouter as:
| Barba | Astro |
|---|---|
| `before` / `is-transitioning` | `astro:before-preparation` (can await) |
| swap of containers | `astro:before-swap` / `astro:after-swap` |
| `leave` + `enter` (sync) | ClientRouter swaps immediately after `before-preparation` resolves → curtain must cover during `before-preparation` (await the cover promise there), reveal after `after-swap` |
| `once` | first `astro:page-load` |
| kill triggers / re-init | page-scoped system re-init in `astro:page-load` + cleanup registry |

The current astro-portfolio already implements this mapping (transition-controller awaits cover in `before-preparation`). What must be ported from measurement: **cover .5s `power4.in`, reveal .8s `power3.inOut`, destination word with y −50 fade, hem flattening .85s, once-in delay .8 behind the curtain, 495ms-equivalent guard (resolve cover before swap)**.

## 5. Rules for the clone

1. Curtain shows the *destination* page label (clone's own page names), updated from the next page before swap.
2. Cover completes before DOM swap (await in `before-preparation`).
3. Reveal + once-in overlap (start once-in .8s after reveal begins, from 50vh/1s/Expo).
4. Hems top+bottom 10vh (5vh mobile) flattening — the arc, not rectangles.
5. Scroll locked during cover; unlocked at entrance; window scrolled to top pre-reveal.
6. Guard timeout ~7s; suppress transitions while one runs.
