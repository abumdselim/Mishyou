# Design — Responsive Behaviour

How the reference behaves across viewports. Sources: full breakpoint census of `style-new.css` + `styleguide.css`, JS `$(window).width() > 540` gates (index-new.js), live probes at 1920 / 1440 / 768 / 375, and the mobile/tablet preloader samples.

## 1. Breakpoint census (CSS, by count of rules)

| Breakpoint | Rules | What changes |
|---|---|---|
| `max-width: 1200px` | few | `--container-padding: 6vw` (tighter gutters) |
| `max-width: 1024px` | 7 | Locomotive tablet gate (smooth off), layout tucks |
| `max-width: 1000px` | 5 | work rows collapse to 2 columns (title + arrow) |
| `max-width: 900px` | 1 | case intro image ratio |
| `max-width: 840px` | 2 | about/services stack |
| `max-width: 720px` | 12 | GSAP matchMedia split (desktop effects off), `--section-padding: 12vh`, single-column lists, filters shrink (.83em), menu typography scales |
| `max-width: 620px` | 1 | form label scale |
| **`max-width: 540px`** | **21+** | **the primary behavioural gate** (CSS + JS both branch here): once-in 10vh (vs 50vh), curtain hem 5vh (vs 10vh), magnetic OFF (JS), container-padding `clamp(1.25em,4vw,2.5em)`, border alpha .225 |
| 460 / 450 / 390 / 380 | 1 each | fine-tuning: font-size floors, hero name `bottom: 33vh` |
| `max-height: 680px` | 1 | menu inner padding for short landscape screens |

**The site effectively has two tiers: desktop (>540) and mobile (≤540)** — everything between 541 and 1024 is a squeezed desktop, then a real mobile layout kicks in at 540. The GSAP world splits at 721 (matchMedia). Locomotive disables its smooth scroll at 1024 (tablet breakpoint) even though CSS layout still desktop-ish.

## 2. Behaviour gates by viewport (JS, from index-new.js)

| Behaviour | >540 desktop | ≤540 mobile |
|---|---|---|
| Magnetic buttons | ON (all strengths) | **OFF** (verified live: no displacement at 375) |
| once-in entrance | from 50vh | from 10vh (initLoader) / 20vh (pageTransitionOut) |
| Curtain rounded hems | 10vh | 5vh |
| Custom cursor layers | ON | hidden (`.mouse-pos-list-image { display: none }` @540; cursor system generally touch-disabled via `main.touch`) |
| Menu link leave-hook (auto-close on nav) | barba `leave` closes menu | not registered (menu persists through transition? — leave-hook only bound >540) |
| Hero name position | `bottom: 15vh` | `bottom: calc(var(--vh)*33)` |
| Video autoplay-inview | ON | ON (muted playsinline) |

## 3. Desktop tiers (1440 → 1920)

- Type scale is clamped: h1 caps at 224px, hero rolling name keeps growing `max(9em, 15vw)` → 288px @1920 (measured h1 computed 216px @1440; layout probe w1920 recorded).
- Container padding maxes at 8em (128px) — content column stops widening, whitespace grows.
- CTA circle caps at 5em (80px); cursor circles cap at 5em.
- No max-width container on list/tiles — full-bleed rows with proportional insets.

## 4. Tablet (768 probe)

- Preloader identical cadence to desktop (~150ms beat; measured word sequence matches).
- once-in peak 512px (50vh of 1024 viewport) — same 50vh rule.
- Locomotive smooth OFF (its own 1024 tablet breakpoint) → **native scroll feel with parallax still active** (transforms still applied — Locomotive runs in non-smooth mode).
- Magnetic ON (768 > 540) — measured small displacement.
- Menu panel still slides from right; nav link type `calc(clamp(3.25em,5vw,4em)*.875)` = ~47px.

## 5. Mobile (375 probe)

- Preloader: hem 5vh (41px), once-in from 81px (10vh of 812) — verified in mobile samples.
- Rolling name: still nowrap full-bleed (font 15vw = 56px @375), `bottom: 33vh` via `--vh`.
- Work rows → stacked single column with stripes; tiles stay 2-col until 540 then single column with `.25×container` side padding (measured 13-mobile-works screenshot shows stacked tiles).
- Filters become small pills (.8em).
- Contact form full-width fields, labels above (same floating mechanics).
- Menu: full-width panel (100vw — the `calc(100%+6vw)` offset still exceeds screen), link type ~44px, inner padding `15vh 7.5vw 10vh` compresses.
- `--vh` custom property recalculated on menu open (address-bar height change) — `initWindowInnerheight` re-reads innerHeight.
- Touch: no custom cursor, no magnetic; tap → barba transition identical; hover-only effects (row dim/shift) never fire — rows are plain taps.

## 6. Reduced motion / accessibility (as built — gaps noted honestly)

- The reference does **NOT** implement `prefers-reduced-motion` (2022 build) — a known a11y weakness, not a feature to copy. The clone must keep its own reduced-motion support (current astro-portfolio already does).
- Keyboard: Escape closes menu (registered); focus states rely on browser defaults (weak by modern standards — clone keeps its own focus-visible styles).
- `main.touch`/`main.no-touch` classes gate cursor/pointer effects.

## 7. Clone responsive rules (binding)

1. Two-tier behaviour exactly as measured: mobile gate **540px** (all JS branches), GSAP matchMedia split at **721px**, Locomotive-style smooth off at **1024px**.
2. Keep viewport-proportional rhythm (vh-based section padding), never px-based.
3. Mobile: once-in 10vh, curtain hem 5vh, magnetic off, cursor hidden, name band bottom 33vh.
4. Desktop: once-in 50vh, hem 10vh, magnetic on with measured strengths, cursor lerp hierarchy.
5. `--vh` recalculation on menu open for mobile browser chrome.
