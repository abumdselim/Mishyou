# Interactions — Custom Cursor (3-layer sticky cursor)

The reference's cursor system, fully measured (see `engineering/evidence/runtime-pass1…` cursor samples + index-new.js `initStickyCursorWithDelay`).

## 1. Architecture: three stacked layers, three lerp rates

| Layer | Element | Purpose | Lerp divisor | Settling feel |
|---|---|---|---|---|
| Image preview | `.mouse-pos-list-image` | floating project image over work lists | **÷12** | far trailing |
| Blue button circle | `.mouse-pos-list-btn` | solid blue disc "press" affordance | **÷7** | medium trailing |
| Label span | `.mouse-pos-list-span` | text label ("View") circle | **÷6** | closest to pointer |

Mechanic (per 16ms tick — `gsap.to({}, 0.0083333333, {repeat:-1, onRepeat})`):
```
posX += (mouseX − posX) / 12;   // exponential chase
gsap.set(layer, { left: posX, top: posY });
```
No CSS transition on position — pure per-frame lerp. Because each layer divides by a different constant, they form a **parallax trail**: label leads, button follows, image drags — measured live (label − span gap ~6px, image lag ~26px during 120px pointer jumps).

All three layers are `position: fixed; transform: translate(-50%, -60%); pointer-events: none`.

## 2. State machine (classes, CSS-sized)

| State | Trigger | Appearance |
|---|---|---|
| idle | default | all layers width/height 0 |
| `.active` | hover on `.mouse-pos-list-image-wrap a` (work list rows) | image preview appears (see project-hover.md); button + span inflate to `clamp(3.75em, 5.5vw, 5em)` (~80px @1440), span shows "View" + arrow |
| `.active-big` | hover on `.single-tile-wrap a, .archive-work-grid a, .next-case-btn` (tiles/case CTA) | button+span inflate ×1.66 (~132px); no image |
| `.active-big.hover` | brief pulse over archive rows | ×1.45 (~116px) |
| `.pressed` | `main` mousedown | scale dip on button+span |

All size transitions: **`.4s cubic-bezier(0.34, 1, 0.64, 1)`** (width/height) — the site's standard "outQuint-ish" spring feel; label arrow width `0 → .66em` same curve.
The span's "View" text is real DOM (`<p>View</p>`), arrow svg rotates −90°.

## 3. Enabling/gating

- Whole system bound per page (inside Barba container — re-binds every navigation via `initScript`).
- `main.no-touch` (i.e. non-touch) + `> 540px` implied by CSS hiding `.mouse-pos-list-image` @540 — the cursor layers exist on mobile DOM but are display:none and never activate (no hover events on touch).
- Native OS cursor stays visible (the reference does NOT hide the system cursor) — the layers are *additions*, not replacements. `cursor: wait` during transitions/preloader is the only cursor change.

## 4. Rules for the clone

1. Three-layer lerp ÷12/÷7/÷6 on a single gsap ticker loop (the current astro-portfolio has a single quickTo cursor — upgrade to the 3-layer system for list/tile pages; quickTo's smoothing ≈ ÷N but is per-layer-configurable: duration 0.35 ≈ ÷7 feel).
2. Keep system cursor visible (no `cursor: none`).
3. Blue disc + "View" label states with ×1.66 tile state; `.4s (0.34,1,.64,1)` size changes.
4. Mousedown pressed state; pointer-events none; z-index 26 under menu (z100) and curtain.
5. Hidden ≤540px + touch; unbind/rebind per navigation.
