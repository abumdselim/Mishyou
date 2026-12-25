# Animations — Navigation (hamburger + menu overlay + scrolled states)

## 1. Hamburger button

- Fixed top-right: `top/right: calc(var(--gap-padding)/1.5)`, z-index 105, pill "Menu" with animated `.btn-bars` icon + magnetic 50/25.
- **Hidden at page top**: default `transform: translateY(0%) scale(0)`; `main.scrolled` (fires at 30% viewport scroll — measured 270px @900) → `scale(1)` with `transition: transform .4s cubic-bezier(0.34, 1.5, 0.64, 1)` (overshoot-back curve). Measured live: rect 0×0 at top, full 79×79 after scroll.
- On menu open: `.btn-hamburger.active .btn-click { background: var(--color-blue) }` (button turns blue), bars morph to X (`top:50%, rotate 45deg`), label stays.
- Contact page variant: 1px inset light border on the button (theme-dark adjusted).

## 2. Menu open choreography (measured + CSS)

| Element | From → To | Timing |
|---|---|---|
| `.fixed-nav` (right panel, ~37.5vw, `#1C1D20`) | `translate(calc(100% + 6vw), 0)` → `translate(0,0)` | `transition: transform .8s cubic-bezier(.7, 0, .2, 1)` — measured navX 623→0 in ~800ms |
| `.fixed-nav-rounded-div` (arc edge on panel's left) | width 6vw → 0 | `transition: all .85s cubic-bezier(.7,0,.2,1)` (the panel's leading edge is a flattening arc — signature hem again) |
| Nav links (`.nav-row ul .btn`) | `translate(15vw, 0)` → 0 | `.8s cubic-bezier(.7,0,.2,1)` with per-index `transition-delay`: **.1 / .13 / .16 / .19s** — measured stagger visible ~30ms apart in samples |
| `.fixed-nav-inner` (content) | translate/opacity settle | `all .6s cubic-bezier(.7,0,.2,1)`, delay .1s |
| `.fixed-nav-back` (backdrop) | opacity 0 → **.35** | ~.5s (measured ramp across open samples) |
| Scroll | `scroll.stop()` immediately | — |

Measured open sequence (pass-2): navX decays 623→0 over ~0.8s; link X positions (15vw=216px) chase 216→0 starting staggered; backdrop ramps 0→.35.

Close: exact reverse (classes removed) — same transitions run backward (menu slides away, links retreat to 15vw, backdrop fades). Escape key + backdrop click close (keydown 27 handler). Scrolled lock released via `scroll.start()`.

Menu links: giant pill hover — `.btn-fill` slide + white colour flip (see magnetic-buttons.md), plus the hover dot `.btn-click::after` positioned bottom-center for menu items. Active page link has `.active` (no hover fill on it).

## 3. Menu during page transition

- Barba `leave` hook (desktop >540 only): closes the menu (`active` classes removed, `nav-active` off) as the transition curtain covers — user clicks a link, curtain covers, menu auto-closes behind it. On ≤540 the leave-close isn't bound (menu stays; presumably closed on arrival — unverified detail, flagged).

## 4. Header label / scrolled state

- `main.scrolled` at 30% scroll (measured 270px): hamburger pops in (scale 0→1 overshoot), and the footer-triggered hamburger `boxShadow` scrub (footer section start 50% 100% → 100% 120%) pre-arms the button's shadow.
- No sticky header nav — the reference has no top navbar at all; navigation exists only in the overlay menu + in-page CTAs. (The clone's Header.astro currently renders brand + inline nav — a deliberate deviation, see comparisons.)

## 5. Footer clock + version

- Local time `Intl.DateTimeFormat('…', {timeZone: 'Europe/Amsterdam', hour:'2-digit', hour12:'true', minute:'numeric', timeZoneName:'short'})`, updated every 1000ms; uppercase; clone uses owner's timezone (Asia/Dhaka).
- Version label: static text next to time.

## 6. Rules for the clone

1. Reproduce hidden-until-scrolled hamburger (scale(0)→1, `.4s cubic-bezier(.34,1.5,.64,1)`, threshold `top -30%`).
2. Panel slide `.8s cubic-bezier(.7,0,.2,1)` + arc edge `.85s` + link delays .1/.13/.16/.19 + backdrop .35.
3. Blue active state on hamburger while menu open; bars→X morph.
4. Escape/backdrop close; scroll lock via Lenis stop; auto-close on navigation.
5. Keep the reference's no-navbar architecture as the target layout (decision point: clone's current inline desktop nav — see comparisons/implementation-gaps.md).
