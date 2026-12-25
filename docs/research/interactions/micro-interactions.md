# Interactions — Micro-interactions (everything else)

The long tail — every small behaviour found on the reference, with its measured/CSS parameters. Nothing here is invented; unverified items are flagged.

## 1. Link & text hovers

| Element | Behaviour | Params |
|---|---|---|
| Menu nav link | giant pill, magnetic 24/12, fill slide + colour flip; hover dot `.btn-click::after` appears bottom-center (white dot, bodyfs/1.5) | fill .6s Power2; dot via CSS |
| Socials | same as nav at 20/10; external variant has dot at left edge | — |
| Inline text links | underline, blue `#455CE9` | CSS only |
| Active nav item | `.active` class, no fill hover | — |

## 2. Work filters (`.toggle-row` — All/Design/Development)

- Clicking a non-active filter: rows get `.tile-fade-out` (opacity 0 + translateY 5em, `.25s ease-out`), `scroll.stop()`, then **`scroll.scrollTo('top', {duration: 700, easing: [0.7,0,0.35,1], disableLerp: true})`**, tiles swap `.visible` classes, `.tile-fade-in`, `scroll.update()/start()`, `ScrollTrigger.refresh()` at 300/700/1000ms staged timeouts.
- Buttons swap `.active`/`.not-active` (fill + dot).
- `disableLerp: true` — the filter scroll bypasses the smooth lerp (deterministic duration). 

## 3. Rows/columns view toggle (work page)

- `.grid-row .rows-btn/.columns-btn`: same fade choreography on `.grid-fade` (300ms), grid parts swap `.visible`, choice persisted **`Cookies.set("view", …, {expires: 14})`**, restored on every page load (`initCookieViews`) — also re-applied after Barba `afterEnter`.

## 4. Contact form

- Floating labels: `.field-wrap` gets `.not-empty` on input/focusout (jQuery toggle) — label lifts from field line to above it (CSS transition).
- Fields: 1px bottom border `--color-border-light`; focus has no outline (reference relies on label motion; clone keeps accessible focus styles).
- Honeypot `#form-tel` `tabindex="-1"` (spam trap).
- Submit = full POST (PHP) → redirects to `/success` (reference uses no AJAX; the clone's async submit is an intentional improvement — keep, flagged as deviation).

## 5. Live clock (footer)

- `Intl.DateTimeFormat([], {timeZone: 'Europe/Amsterdam', hour: '2-digit', hour12: true, minute: 'numeric', timeZoneName: 'short'})`, `setInterval` **1000ms**, text uppercase. Clone: owner timezone (Asia/Dhaka) — 1s tick preserved (current clone uses 60s; upgrade to 1s for parity — decision point).

## 6. Hamburger icon morph

- `.btn-bars` = two bars; `.active` → both collapse to center, `top 50%, rotate 45deg` (X morph via CSS transitions .3s).
- Button bg → blue `.25s ease-in-out` when active.

## 7. Menu backdrop

- `.fixed-nav-back` full-screen, `opacity 0 → .35`, pointer-events toggled; click closes menu; also `box-shadow` inset border effect on light themes.

## 8. Keyboard

- **Escape closes menu** (keydown 27, only when open). That is the entire keyboard surface — no tab trapping (clone should keep its focus trap — accessibility improvement over reference).

## 9. Cookie banner — none (site pre-dates enforcement; not a feature to copy).

## 10. Timezone/UA details

- `--vh` custom property set on load + **re-set on every menu open** (`initWindowInnerheight`) — handles mobile browser-chrome resize.
- Touch detection: `main.touch`/`.no-touch` classes; cursor + magnetic systems read them indirectly via CSS/events.

## 11. Selection & scrollbar

- `::selection` blue/white.
- Locomotive's custom scrollbar is active on desktop (`.c-scrollbar` — thin dark bar, right side) — clone: keep Lenis's minimal/no custom scrollbar (Lenis default none; visual parity acceptable).

## 12. Page-loading cursor

- `html { cursor: wait }` during preloader + transition cover, back to `auto` on settle.

## 13. Reduced motion

- **None implemented in the reference** (2022 build). The clone's `prefers-reduced-motion` handling stays (improvement, not parity).

## 14. Notable absences (verified)

- No scroll-progress indicators, no back-to-top buttons, no share buttons, no tooltips, no toasts — the interaction surface is exactly what's catalogued in this folder. Resist additions in the clone beyond its own UX needs.
