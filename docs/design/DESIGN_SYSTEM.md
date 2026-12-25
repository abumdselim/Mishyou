# DESIGN SYSTEM — philosophy, tokens, components

Derived from the owner's measured research of dennissnellenberg.com and adapted
to Mishu's identity. This document is binding for visual changes.

## Philosophy

- **One motif, reused**: dark charcoal curtains and hems with wide flat arcs
  cover and reveal everything — preloader, page transitions, footer entrance,
  menu edge. The arc is the brand gesture.
- **Everything decays, nothing snaps**: scroll lerps at 0.1, the pointer drags
  three lerped ghosts, buttons chase for 1.5s and return elastically, text
  unmasks word-by-word and re-arms when you scroll back.
- **Motion never touches layout**: transforms and opacity only (CLS 0 target).
- **Editorial minimalism**: no decoration that isn't information. The h5-label
  (.6em uppercase +.05em, 50% opacity) is the signature typographic voice.
- **Rhythm from the viewport**: section padding `clamp(5em, 21vh, 12em)`,
  container padding `clamp(1.25rem, 8vw, 7.5rem)` — space scales with the screen.

## Palette

| Token | Value | Use |
|---|---|---|
| `--color-text` | `#1C1D20` | primary text |
| `--color-bg` | `#FFFFFF` | page background |
| `--color-bg-alt` | `#E9EAEB` | services/research wash |
| `--color-bg-dark` | `#141517` | curtain, menu, footer, case-next |
| `--color-bg-hero` | `#141517` | hero poster base; v2.6 adds a warm key-light wash `rgba(62,42,26,.36)` (ellipse 68%×56% at 50% 46%) bridging the portrait's umber studio backdrop into the charcoal (colour-bridge grading) |
| `--color-blue` | `#455CE9` | the single accent: links, fills, active |
| `--color-border` | `rgba(28,29,32,.175)` | hairlines (`.225` ≤540px) |

Blue is the only accent. It appears as: text links, button fill wipe, active
nav, marquee dots, hamburger active, ::selection.

## Type

Instrument Sans (OFL, next/font) — the licensed-safe stand-in for Neue Montreal.
Noto Sans Bengali for the Bangla greeting in the preloader.

| Class | Size | Notes |
|---|---|---|
| `h1` | `clamp(3.25em,7vw,8em)*.875` / 1.065 | page titles |
| `.h2` | `clamp(3.25em,5vw,4.5em)*.75` | section titles, footer CTA |
| `.h3` | `clamp(2.66em,4.65vw,5.32em)` | sub-sections |
| `.h4` | `clamp(1.55em,2.3vw,2.5em)` / 1.45 | intro lead |
| `.h5-label` | `.6em` uppercase `+.05em` 50% | the micro-label, everywhere |
| `.big-name` | `min(19vw, 23vh, 22em)` (`19vw` ≤720) | hero poster lines: "SELIM M" flush left, "MISHU" flush right (v2.6 — the owner's full display name; `word-spacing: .14em` keeps the M a separate word at display sizes), white + faint drop shadow, crossing the portrait (type in front) |
| `.p-big` / `.p-small` | 1.2em / .8em | lead / fine print |

Display tracking −0.02em (Instrument Sans needs it; Neue Montreal doesn't).

## Interaction catalogue (closed set)

| Interaction | Key constants (lib/motion-config.ts) |
|---|---|
| Preloader | 9 greetings ×150ms, y−50 fade .8s power4.out; exit .8s power4.inOut; hem 10vh→0 1s |
| Page transition | cover .5s power4.in → reveal .8s power3.inOut; hem .85s; destination word .8s power4.out; 7s timeout |
| once-in | from 50vh (12vh mobile), 1.5s expo.out stagger .07 home / 1s .05 pages |
| Smooth scroll | Lenis lerp 0.1, native on touch |
| Hero poster | v2.6 zoomed-out portrait: centred square `min(88vw, 86vh)` (lifted −3vh ≥721px, −4.5vh ≤820px-height) dissolving into the warm-washed charcoal field via two nested one-axis masks (frame vertical 16/84%, img horizontal 22/78%) + warm scrims `rgba(26,21,17,…)` + grade `saturate(.8) contrast(1.07) brightness(.85)`; enter: zoom-settle 1.12→1 1.8s expo.out + rows unmask + role/CTA fade-slide; scroll: photo scales up to 1.18 & drifts +60px (edge-safe — the square never fills the viewport), name lines slide APART (±337px), role +45px, arrow 90° ≥721px; hover: photo follows pointer ±26/±16px lerped (M.hero). v2.6.2 short viewports (max-height ≤560px — landscape phones, foldables, 200% zoom): type capped `min(19vw, 16vh)`, square `min(88vw, 78vh)` + lift −8vh, bottom-block padding trimmed — eyes clear the type everywhere (844×390 +32px … 960×540 +95px, `scripts/probe-edge-hero.mjs`); `.hero__portrait-inner` carries an `overflow: hidden` fallback before `overflow: clip` |
| Scrolled header | menu-only: the Menu pill glides down at 30% scroll (v2.2: wordmark removed — nothing but the menu floats; pill bg .72 over the giant letterforms) |
| Magnetic | budgets 50/24/20/100/25 (text ½), chase 1.5s power4.out, return elastic 1.5s; off ≤540px |
| Fill wipe | circle 150%×200% slides through centre, .6s power2.inOut; label colour .3s (+.3 leave delay) |
| Cursor | 3 layers ÷12/÷7/÷6; disc+label inflate .4s (0.34,1,.64,1); ×1.66 on tiles; preview strip .6s power2.inOut |
| Work rows | 44/20/22/14 grid; hover: title −0.1×pad, meta +0.1×pad, siblings dim .33 |
| Capability rows | v2.7: THREE disciplines (Design & Developments / Automation & AI / Consultancy) on the two-column hairline grid (.cap-grid, 1 col ≤720), same hover language as work rows + arrow turns blue; every row is a page link to /capabilities/[slug]. Capability pages add the "What I offer" numbered service rows (.cap-services: h5-label number + title + one-paragraph promise, hairline) |
| Iconography | v2.8: hand-drawn set in components/icons.tsx — 24×24 grid, stroke 1.5, round caps/joins, currentColor, fill none; blue on interaction only. Carried in .icon-tile plaques (hairline rounded 8px square, 1.5em icon; row hover → blue + translateX .25em) on capability + about service rows; inline soft-ink icons on contact labels; ↗ .ext-arrow on outbound links; blue diamond ::before markers on .cap-includes. Nav rows/cards stay type-led (arrows, no icons). Content stores icon keys (`icon: IconName` in capabilities.ts), views render via the Icon registry |
| Word masks | y 110%→0, 1s power3.out, stagger .01, reversible (restart…reset) |
| Fade-ins | y 2em, 1.75s expo.out |
| Marquee | 18s loop, direction flips with scroll, no velocity scaling |
| Menu | panel .8s cubic(.7,0,.2,1); arc 6vw→0 .85s; links 15vw, delays 0.1+i×.03 (six since v2.3; panel compacts ≤820px vh); backdrop .35; Escape closes |
| Footer | hem 7.5vh→0 scrub; 1s clock (Asia/Dhaka) |
| View toggle | fade .25 → 700ms deterministic jump → swap → fade-in; 14-day persistence |

## States & accessibility

- `prefers-reduced-motion`: Lenis off, preloader skipped, curtain transitions
  become instant settles, reveals/marquee/parallax disabled. Hamburger always visible.
- Focus: visible 2px blue outline, skip-to-content link, menu is a labelled
  dialog, form fields have real `<label>`s, honeypot hidden field.
- Touch: no hover dependence — cursor/magnetics/fill previews are gated to
  `(hover:hover)(pointer:fine) >540px`; rows/tiles remain plain taps.

## What to avoid

- No gradients-as-decoration, no glow blobs, no stock themes, no emoji icons.
- No new interactions outside the catalogue above without the owner's ask.
- No layout-animating properties (width/height/top/left) except the
  hem/flattening arcs which are scrub-driven by design.
