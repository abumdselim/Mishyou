# Animations — Smooth Scrolling (the "butter" core)

## 1. Reference implementation (verified)

- **Locomotive Scroll v4.1**, `smooth: true`, everything else default → **lerp 0.1** (source-verified default; the site never overrides it).
- Wrapper: `.main-wrap [data-scroll-container]`; each `data-scroll-section` inside gets its **own** translate (measured: at target y=600 the first three sections sit at −583.8px while later sections are still 0 — sections move independently as they enter/exit view).
- Parallax: `data-scroll-speed` elements translate within their section by speed/10 factors (measured travels in hero-animation.md; the values are lerped, matrix3d).
- ScrollTrigger integration: `scroll.on('scroll', ScrollTrigger.update)`; `ScrollTrigger.scrollerProxy('[data-scroll-container]', …)` with `pinType: transform` (fixed if container not transformed — mobile case); `ScrollTrigger.defaults({scroller: container})`; refresh after every init/resize; `scroll.scrollTo` used for programmatic moves.
- Lifecycle per Barba navigation: `enter` hook destroys the instance; `beforeEnter` re-inits on the new container + re-runs all inits; `after` hook calls `scroll.init()` then `scroll.stop()`… then release on transition end. ScrollTriggers are ALL killed before rebuild (`ScrollTrigger.getAll().forEach(t => t.kill())`) — no leaks, no double-triggers.
- Scrolled-state: ScrollTrigger `start: 'top -30%'` toggles `main.scrolled` (measured flip at 270px on a 900px viewport) → hamburger scale(0→1), header label swap.

## 2. Per-device behaviour (verified)

| Device | Smooth scroll | Parallax | Source |
|---|---|---|---|
| Desktop >1024 | Locomotive lerp 0.1 | full | live instance + defaults |
| Tablet ≤1024 | **native** (loco tablet.smooth:false) | still applied (non-smooth mode) | loco defaults |
| Smartphone | native (smartphone.smooth:false) | still applied | loco defaults |
| Touch drag | `touchMultiplier 2` | — | defaults |

So on phones the site is *not* smooth-scrolled — the "butter" is a desktop-tablet-large experience; mobile relies on native momentum + parallax + once-in reveals.

## 3. Why it feels right (the recipe, for the clone's Lenis setup)

1. **One scroller owner.** Locomotive (→ Lenis in clone) is the only thing that moves content; ScrollTrigger just listens. No other code touches scroll position.
2. **Lerp ≈ 0.1 → decay tail.** A wheel step decays over ~10–14 frames (measured step-response: target reached asymptotically; 90% within ~600ms for a 1500px step — consistent with lerp 0.1 at 60fps). Lenis equivalent: `duration ~1.15, easing expoOut` is the current clone config; a closer match is **duration 1.0–1.15 with strong expo decay** (kept) — no need to copy 0.1 literally since Lenis is time-based, but keep the *decay character* (no linear segments).
3. **Section-layer transforms** instead of one giant wrapper (reduces compositing area; sections outside view sit still at 0 — measured).
4. **Everything transform/opacity** — zero layout properties animated anywhere (CLS measured 0).
5. **Lock pattern**: `scroll.stop()` on menu open + transition cover; `scroll.start()` on close/entrance. Never `overflow:hidden` on body (which resets position) — the instance freezes.
6. **Programmatic scrolls use the same eased pipeline** (`scroll.scrollTo(target, {duration:700, easing:[0.7,0,0.35,1], disableLerp:true})` for filters) — UI scrolls animate at the site's own speed, never jump.

## 4. Clone implementation notes (Lenis)

- Keep single Lenis instance + `gsap.ticker` driver + `lenis.on('scroll', ScrollTrigger.update)` (already correct in astro-portfolio).
- `smoothTouch: false` (matches reference's native mobile) — already correct.
- Add `lerp`-character check: current `duration 1.15 / expoOut` ≈ reference feel; optionally expose `lerp 0.1` config for parity testing.
- ScrollTo API parity: filters/top-CTA scrolls should route through Lenis `scrollTo(target, {duration: .7, easing: bezier})` matching the reference's `[0.7,0,0.35,1]`.
- Kill/refresh parity on route change: astro-portfolio already kills page-scoped triggers; keep the discipline (no stale triggers after ClientRouter swap).
- `main.scrolled` equivalent: ScrollTrigger at `top -30%` toggling header/hamburger state — implement (current clone lacks the hamburger hide-at-top behaviour; see comparisons).
