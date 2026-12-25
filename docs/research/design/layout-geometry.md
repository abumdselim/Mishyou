# Design — Layout Geometry

Measured geometry of the reference's layout system: containers, grids, hero composition, list rows, tiles, buttons, forms, menu panel. All values from the captured CSS + live computed probes at 1440×900 (unless noted).

## 1. Container & spacing system (CSS custom properties)

| Token | Value | Computed @1440 |
|---|---|---|
| `--section-padding` | `clamp(5em, 21vh, 12em)` | 189px (21vh) |
| `--container-padding` | `clamp(2.5em, 8vw, 8em)` | 115.2px (8vw) |
| `--gap-padding` | `clamp(1.5em, 4vw, 2.5em)` | 57.6px (4vw) |
| @1200 and below | `--container-padding: 6vw` | — |
| @720 and below | `--section-padding: 12vh` | — |
| @540 and below | `--container-padding: clamp(1.25em, 4vw, 2.5em)`; `--section-padding: max(2.5em, 12vh)`; border alphas .175→.225 | — |

Structure: `.container` rows use `padding-left/right: var(--container-padding)`; sections stack with `--section-padding` top/bottom; `.row` + `.flex-col` is the universal layout primitive (flex column rows, no CSS grid anywhere on the site — verified: zero `grid-template-columns` in style-new.css).

## 2. Home hero (`.home-header`)

- `min-height: 115vh` — hero intentionally exceeds the viewport (measured header height 1035px @900vh).
- Background: `--color-gray #999D9E` (a warm gray panel, not dark!) with `overflow: hidden`.
- Layout: flex column, content centered; giant rolling name `.big-name` anchored `bottom: 15vh` (mobile: `bottom: calc(var(--vh)*33)`), full width, `white-space: nowrap`, white text, `padding-bottom: calc(var(--gap-padding)*1.25)`.
- Portrait column: absolutely-positioned `.overlay.personal-image` with the portrait, `data-scroll-speed -3`, starting ~87px above fold, drifting +306px downward across the page scroll (measured) — i.e. the portrait lags behind scroll (moves down as you scroll, appearing to "sink").
- Role block (`.header-above-h4` h4 "Freelance Designer & Developer"): above the name band, `data-scroll-speed 1` (drifts up slightly, measured −45px clamp).
- Hanger pill + arrow (↘): absolute, bottom-left of the name band, gray ball pill.
- Arrow: rotates 90° scrubbed across header exit (desktop only, GSAP `matchMedia (min-width: 721px)`).

## 3. Work list rows (`.work-grid`)

- Row (`li`): padding `calc(var(--section-padding)/3) 0` (63px @1440), columns via flex `flex-col` widths: **title 44% / year 20% / category 22% / arrow 14%** (arrow right-aligned).
- Title h4: `line-height: 1`, overflow hidden, hover → `translateX(calc(var(--container-padding) * -.1))` (measured −11.52px @1440).
- Category p: hover → `translateX(+.1×container-padding)` (+11.52px measured).
- Sibling dimming: `.work-grid .work-items:hover a { opacity: 1 }` + `a:hover { opacity: .33 }` (all non-hovered rows dim to 33% — measured transition ~130ms to settle ≈ CSS `.3s` fast).
- Stripes (`.stripe`): 1px `--color-border` separators, `display:none` at base — shown between rows via `.work-items .stripe` (mobile keeps them).
- Floating preview image (`.mouse-pos-list-image .tile-image-wrap`): `width: calc(clamp(10em, 27.5vw, 25em) * .9)` — max 396px, positioned bottom-anchored `left:50%; bottom:0` inside the pointer-following wrap.

## 4. Work tiles (columns view)

- `.work-tiles ul`: flex wrap, `li { width: 50% }` (2 columns), `height: 0 → auto` via `.visible` class (filter system), transition `opacity .3s ease-in .4s, transform 1s cubic-bezier(0.16,1,0.3,1)`.
- `.single-tile-wrap`: `padding-bottom: var(--section-padding)`, horizontal `.25×container-padding` gutters.
- Tile image `.tile-image`: full width, bg `--color-lightgray`, inner `.overlay-image` scale 1 → hover `--animation-primary` (scale + slight overscan; CSS var = `.5s cubic-bezier(.7,0,.3,1)`).
- Caption row: flex 70% (title+year) / 30% (arrow, right).

## 5. Footer

- `.footer-wrap`: bg `--color-dark-dark #141517`, flex-end aligned, `box-shadow: 0 5px 0 5px var(--color-dark)` (the hem seam!), overflow hidden.
- CTA h2: `calc(clamp(3.25em, 7vw, 8em) * .875)` (88.2px @1440), two lines (`h2 span { display:block }`), profile-picture dot inline in first line.
- CTA circle button (`.btn-round .btn-click`): `clamp(4em, 5.5vw, 5em)` diameter (79.19px @1440 — measured rect), border-radius 50%, magnetic 100/50, absolute right at row top (`transform: translate(-50%,-50%)`), `data-scroll-speed 2` + horizontal label −1.
- Rounded hem above footer (`.footer-rounded-div .rounded-div-wrap`): starts at height `7.5vh` + `.rounded-div { border-radius: 0 0 50% 50%; height: 745% }` — a wide flat arc; GSAP scrubs its height to 0 as the footer enters (start `0% 100%` end `100% 100%`).
- Bottom row: Version / Local time / Socials columns with h5 labels + 1px stripes.

## 6. Buttons (`.btn` system)

- `.btn-click`: `border-radius: 2.125em` (pill), `height: 4.25em`, flex center, `transform: translateZ(0) rotate(0.001deg)`.
- `.btn-fill`: absolute circle 150%×200% at top −50%, resting `translate3d(0,-76%,0)`; hover fills in (GSAP y → 0, `.6s Power2.easeInOut`); text colour flips `#1C1D20 → #FFFFFF` (`.3s Power3`, `change` class).
- Circle variant `.btn-round .btn-click`: `clamp(4em,5.5vw,5em)` circle.
- Micro sizes: `.toggle-row .btn { font-size: .89em }` (filter buttons), shrink further at 720/540.
- Hover dots: `.btn-click::after` — small white dot appearing at button edge on hover (`left: calc(var(--gap-padding)/-4)`, size `bodyfs/1.65`), rotates to bottom-center for menu links.

## 7. Contact form

- 5 field groups: `h5` number (01–05) + `.label` (floating) + `.field` input/textarea.
- Fields sit on 1px bottom border (`--color-border-light` on dark), transparent bg, no box.
- `.not-empty` (filled) or focus → label lifts above the field (CSS transition); implemented in reference via jQuery class toggle on input/focusout.
- Submit: `.form-btn` pill button; honeypot `input#form-tel` with `tabindex="-1"` hidden from users.

## 8. Menu panel (`.fixed-nav`)

- Fixed right panel, full height, width ~`37.5vw` (623px measured translate distance = 100% + 6vw @1440 → panel width ≈ 537px), bg `--color-dark`, z-index 100.
- Inner: `padding: 15vh 7.5vw 10vh 7.5vw`, flex column space-between.
- Nav rows: h5 "Navigation" + stripe; links are giant pill buttons (nav h4-scale text, `btn-text-inner` computed 88.2px-scale? no — measured `.btn-text-inner` font-size for nav links is `calc(clamp(3.25em, 5vw, 4em) * .875)` = 61.88px @1440), each `.btn` starts `translate(15vw)` and slides to 0 with per-index transition-delay .1/.13/.16/.19s, `.8s cubic-bezier(.7,0,.2,1)`.
- Socials row mirrors nav with external-link dots.
- Awwwards-badge style circular badge in menu footer on some pages.
- Backdrop `.fixed-nav-back`: full-screen, `opacity 0 → .35`, pointer-events on.

## 9. Rounded div vocabulary (the "hem" motif)

- `.rounded-div`: bg `--color-dark-dark`, `border-radius: 0 0 50% 50%` (or flipped), height 745% of a `.rounded-div-wrap` whose own height animates (7.5vh ↔ 0) — used in: loading screen top/bottom hems, footer entrance, menu rounded edge. This single motif (a wide flat arc that flattens) is the site's signature transition shape and appears in the curtain (top+bottom), section-to-footer seams, and menu edge.
