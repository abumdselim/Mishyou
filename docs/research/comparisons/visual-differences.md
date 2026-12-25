# Comparisons — Visual Differences (reference vs current astro-portfolio)

Status of the current build: Astro 5.18 + TS + SCSS + GSAP 3.13 + Lenis 1.3, live at test.mishu.dev (13 routes, deploy verified). This file lists what *looks* different from the reference and what to change. Sources: reference measurements in this folder + current code read.

## 1. Top-level layout

| Aspect | Reference | Current build | Verdict |
|---|---|---|---|
| Header/nav | **No top navbar** — only fixed hamburger (hidden until 30% scroll) + menu overlay | Header renders brand + inline desktop nav + "• Menu" pill | **Deviation**: current keeps a conventional header; reference has none. Decide: keep clone's nav (usability) or match reference (minimalism). Recommendation: match reference — remove inline nav, keep brand mark inside hero/menu only |
| Hero panel | gray `#999D9E`, 115vh, portrait column centered, name band bottom 15vh | gray panel + 115vh + portrait verified in previous audit | ✅ matches |
| Rolling name | `max(9em,15vw)` nowrap, bottom 15vh (33vh mobile), white | present (15vw cap 118px) | ⚠️ cap: reference has **no cap** at 1920 (`max(9em,15vw)` grows); clone caps at 118px — grows stale on ultrawide |
| Hero name position | `bottom: calc(var(--vh)*33)` on mobile | 13vh margin approach | ⚠️ minor |
| Footer CTA | h2 88.2px two lines + inline profile dot + circle CTA 79px right edge magnetic 100/50 | present | ✅ close; circle at right edge verified |
| Footer hem | arc 7.5vh → 0 scrub + `box-shadow 0 5px 0 5px` seam | scrubbed curve exists | ✅ |

## 2. Typography

| Aspect | Reference | Current | Verdict |
|---|---|---|---|
| Font | Neue Montreal 300/**450**/800 | Instrument Sans 400–700 | accepted substitute (licence) |
| h5 label pattern | `.6em uppercase ls .05em opacity .5` everywhere | `--fs-micro 12px` used for labels | ⚠️ switch to the .6em-relative pattern so labels scale with context like reference |
| h1 scale | `clamp(3.25em,7vw,8em)×.875` (216px @1440) | `--fs-h-display clamp(52px,9vw,118px)` (130px @1440) | ⚠️ display type ~40% smaller than reference at same viewport |
| h2 (footer CTA) | 88.2px @1440 | `clamp(40px,6.5vw,92px)` = 94px | ✅ close |
| Menu links | 61.88px @1440 | text-6xl ≈ 60px | ✅ |
| Body | 17.28px @1440, lh 1.6 | 17.28px | ✅ |
| Tracking | none (font-native) on display | −0.035em | accepted (compensates Instrument Sans) |

## 3. Colour & surfaces

- Reference `#999D9E` hero / `#1C1D20` chrome / `#141517` curtain+footer / `#455CE9` accent — current tokens match all ✅ (verified in tokens.scss).
- Curtain: current uses its own SVG-hem curtain with `#141517`? — **check**: current curtain colour token is `--c-dark`; reference curtain is `--color-dark-dark` (one step darker). Align: curtain + menu + footer = `#141517` (current footer already dark-deep ✅).
- Border alphas .175/.2 (+.225 @540) — current uses .225 flat ⚠️ adopt tiered alphas.

## 4. Section composition

| Aspect | Reference | Current | Verdict |
|---|---|---|---|
| Work list rows | 4 cols 44/20/22/14, row padding 63px | rows exist with different proportions | ⚠️ match column ratios exactly |
| Hover shift | ±11.52px + siblings .33 | implemented (0.1×padding) | ✅ (verify value at 1440) |
| Tiles | 2-col, `.25×container` side padding, `#E9EAEB` placeholder | tiles exist | ✅ mostly |
| Services strip | marquee pills | sliders section | ⚠️ reference services is a text-pill marquee, not image rows — composition differs |
| About | portrait + services list + awards badge row | implemented | ⚠️ bg-color scrub over services verified missing? (current has it? — check; reference scrubs white→#E9EAEB across 4 sections) |
| Contact | dark page, 5 numbered fields, details columns | 3 fields (name/email/message) | ⚠️ reference has 5 numbered fields + honeypot; clone's own form labels exist — adopt the 01–05 numbering pattern with clone's own questions |

## 5. Z-depth & chrome

- Cursor layers + floating preview + pressed states: current has single cursor ⚠️ (upgrade per interactions/custom-cursor.md).
- Menu panel: right slide + arc edge + staggered links — current panel + stagger exist ⚠️ missing arc edge (`.fixed-nav-rounded-div`) and exact link delays (.1/.13/.16/.19).
- Hamburger hidden-at-top + scrolled reveal: **missing** in current (always visible) ⚠️.
- `cursor: wait` during loads: not in current ⚠️ small.

## 6. Priority ranking of visual fixes

1. Display type scale up (h1/h2/h5 pattern) — biggest perceived-fidelity gap.
2. Hamburger hidden until scrolled + no-navbar architecture.
3. Menu arc edge + link delays; curtain `#141517`.
4. Work rows 44/20/22/14 + label styling.
5. Services-as-marquee; about services bg scrub; contact 01–05 numbering.
6. Tiered border alphas; uncapped name growth on ultrawide.
