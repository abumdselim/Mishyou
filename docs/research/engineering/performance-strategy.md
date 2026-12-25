# Engineering — Performance Strategy

The reference's performance profile (measured) and the clone's targets. The core lesson: the site's speed is not an optimization afterthought — it is structural (transform-only motion, tiny JS, no layout thrash).

## 1. Reference profile (measured 2026-12-22)

| Metric | Value | Evidence |
|---|---|---|
| JS payload (CDN, uncompressed) | ~265KB total (gsap 64 + ST 24.5 + barba 32 + jquery 89.5 + lazyload 8.4 + cookies ~1 + custom 36.8) | curl content-lengths |
| Fonts | 6× OTF ≈ 246KB, `font-display: auto` | curl + CSS |
| FPS during sustained scroll | ~59.8 (252 frames / 4.2s, headless Chromium desktop) | runtime-pass1 fps probe |
| CLS (home, full preloader+scroll) | **0** | layout-shift observer |
| Web fonts | swap hidden by preloader curtain (loads happen behind the 5.3s loader) | timing analysis |
| Media | MP4s ~inview-played, below-fold lazy | HTML |
| Layout properties animated | **none** (all transform/opacity; `will-change` + `rotate(0.001deg)` GPU hints on every animated element) | CSS census |
| Scroll work | Locomotive lerp 0.1 + per-section transforms; ScrollTrigger reads only | JS |

## 2. Why the architecture is fast (what to replicate structurally)

1. **Transform-only animations** — the browser never recomputes layout; 60fps comes free on the compositor.
2. **`will-change` discipline** — applied to exactly the elements that animate continuously (cursor, curtain, magnetic, marquee), not sprayed globally.
3. **Sections-as-layers** — off-view sections sit at translate 0 (measured), so the compositor doesn't juggle a giant transformed surface.
4. **One rAF pipeline** — GSAP ticker drives everything (cursor loop is a single gsap.to with onRepeat; ScrollTrigger updates from the scroll instance's events; no parallel rAF loops).
5. **No hydration framework** — 265KB of libraries and ~0 framework overhead; interactions are direct DOM ops (jQuery delegated events).
6. **Preloader doubles as a resource shield** — fonts/videos/images get ~5.3s of covered load time on first visit; the user never sees a font swap or image pop.
7. **Video discipline** — pause on leave (both directions), so only 1–2 videos decode at once.

## 3. Clone targets (astro-portfolio)

| Metric | Target | Rationale |
|---|---|---|
| Total JS (compressed) | ≤ 120KB (gsap+ST+lenis+app ≈ 90KB gz + headroom) | no jQuery, no Barba, no cookie lib (ClientRouter is a few KB) — must beat the reference |
| Per-route HTML | ≤ 60KB gz | static, no islands |
| Fonts | ≤ 120KB woff2 (Instrument Sans 4 styles, latin subset) | vs reference's 246KB OTF |
| CLS | 0 (keep) | reserve space via aspect-ratio wrappers; hero portrait column fixed-width |
| FPS | ≥ 58 sustained scroll desktop; ≥ 50 tablet | transform-only + lerp pipeline |
| LCP | < 2.5s (hero portrait, eager, fetchpriority high) | — |
| Video | inview autoplay/pause exactly (0% 120% / 100% −20%) | — |
| Smooth scroll on mobile | OFF (native) — matches reference, saves battery | loco default behaviour |
| Magnetic/cursor on mobile | OFF (≤540 / touch) | reference gate |

## 4. Budgeted implementation rules (build phase)

1. Keep single gsap ticker; never add rAF loops (work-preview strip math runs inside cursor loop).
2. All measured motion constants live in motion-config (no magic numbers in components) — perf-regressions become reviewable diffs.
3. `will-change` only on: `.curtain`, cursor layers, `.magnetic` (while hovered), marquee band, menu panel — set/remove with GSAP `onStart/onComplete` if list grows.
4. Images: width/height attrs + `aspect-ratio` CSS (CLS 0), AVIF/WebP via Astro `<Image>` when media assets are added; R2 bucket ready for the case-study media later (owner's Cloudflare R2 credentials on file from project owner — to be used in the media phase, never committed).
5. Videos: `muted playsinline loop preload="none"` + ScrollTrigger play/pause; poster images always.
6. No scroll-linked layout reads: parallax scrub values precomputed from measured ranges (px), not per-frame `getBoundingClientRect` (reference's lerp loop does zero layout reads — only the cursor's `gsap.set` with cached positions).
7. Track with a CI-ish gate: `npm run build && node scripts/perf-check.mjs` — asserts bundle sizes + emits Playwright FPS/CLS report against the targets table (script to be written in Phase 0 of the roadmap).

## 5. Known reference inefficiencies the clone should NOT copy

- jQuery (89KB for what TS + 3 native calls do).
- Unsubsetted OTF fonts (246KB).
- No reduced-motion support (a11y + potential motion-sickness) — clone keeps its own.
- `window.onresize = scroll.update()` overwrites other resize handlers (reference bug); clone uses addEventListener properly.
- setTimeout-staged filter choreography (works, but timeline callbacks are cleaner).
- `font-display: auto` (invisible-block period) — fine behind the preloader, but clone should use `swap` + curtain equivalent coverage.
