# Design — Typography Analysis

Source of truth: `styleguide.css` (the reference's own public styleguide page), verified against live computed styles at 1440/1920/768/375.

## 1. Font family

- Display + body: **Neue Montreal** (Pangram Pangram Foundry), self-hosted as `font-family: 'Dennis Sans'` with `font-display: auto`.
- Weights registered: 300 Light (+italic), **450 Regular (+italic)** — note the unusual 450 value, Neue Montreal's native Regular weight, 800 Bold (+italic).
- Body default weight 450; `strong` = 800; nothing uses 300 except explicit light contexts.
- Fallback stack: `'Dennis Sans', sans-serif` only — no web-safe fallback chain.
- Font files: OTF, ~40.5–42.9KB each; 6 files total (~246KB). Subset? No — full charset served.

**Clone licensing decision (binding)**: Neue Montreal is commercial (free key weights for personal use; commercial licences from ~$40 — pangrampangram.com). The clone ships **Instrument Sans (OFL, via Fontsource)** as primary substitute (400/500/600/700 + italic — closest mood match with the grotesque-editorial feel and it is already in the current repo), with **Inter** as the metric-compatible alternative if weight 450 fidelity matters more than character (variable 100–900 + italics). Switzer (Fontshare) is the closest visual match and free for commercial use if a change is wanted later. Do **not** download or serve Neue Montreal.

## 2. Type scale (exact CSS, from styleguide.css)

| Element | Size | Line-height | Notes |
|---|---|---|---|
| body | `clamp(16px, 1.2vw, 19px)` | 1.6 | computed 17.28px @1440 |
| h1 | `clamp(3.25em, 7vw, 8em)` × `.875` | 1.065 | computed 216px @1440 (hero name is overridden separately, see below) |
| h2 | `calc(clamp(3.25em, 5vw, 4.5em) * .75)` | 1.065 | computed 88.2px @1440 (footer CTA) |
| h3 | `clamp(2.66em, 4.65vw, 5.32em)` | 1.065 | section headers |
| h4 | `clamp(1.55em, 2.3vw, 2.5em)` | 1.45 | sub-headers / list titles |
| h5 | `.6em` (of body) | 1.065 | **uppercase, letter-spacing .05em, opacity .5** — the site's signature micro-label |
| p | 1em | 1.66 | `.small` = .8em/1.75/ls .015em; `.big` = 1.2em |
| a | inherit | — | colour `--color-blue`; `p a` underline |

**The h5 pattern is everywhere**: Navigation, Socials, Recent work, Services, Version, Local time, contact labels — always `.6em`, uppercase, tracked +.05em, 50% opacity. This single repeated detail creates most of the "editorial" feel. Clone must reproduce it exactly (`font-size: .6em; text-transform: uppercase; letter-spacing: .05em; opacity: .5`).

### Hero name override (the exception)
`.big-name h1 { font-size: max(9em, 15vw); white-space: nowrap; }` — the giant rolling name band uses viewport width, not the clamp scale (measured 216px computed on `.home-header h1` @1440 — that's the standard h1; the rolling `.big-name h1` computes to 216px = 15vw @1440 as well by coincidence of clamps; at 1920 the rolling name grows to 288px while standard h1 caps at 224px (8em × 1.75 base = 224px at 17.5 base — measured 216px@1440 confirms formula `min(8em, 7vw)` × .875 with em=17.28).

## 3. Tracking & rendering rules

- No negative letter-spacing on display sizes (unlike many modern portfolios) — Neue Montreal's tight spacing is native; Instrument Sans needs `-0.02…-0.03em` at display sizes to match visually (APPROXIMATE correction, tune in clone).
- `-webkit-font-smoothing: antialiased` on body.
- `::selection { background: #455CE9; color: #fff }` — blue selection.
- Uppercase only on h5 labels and nav; body/headline case stays mixed ("Let's work together" lower-case with typographic apostrophe ')`.
- Numerals: default lining (no tabular override except clock via `text-transform: uppercase` — time renders like "4:05 PM CET").

## 4. Suggested clone mapping (Instrument Sans)

| Reference | Clone value |
|---|---|
| Dennis Sans 450 body | Instrument Sans 400/500 body |
| Dennis Sans 450 display h1–h4 | Instrument Sans 500, ls −0.02em (display sizes) |
| Dennis Sans 800 strong/CTA | Instrument Sans 600/700 |
| h5 label pattern | Instrument Sans 500, .6em, uppercase, ls .05em, opacity .5 |
| Font files | woff2 subsets via Fontsource (vs reference's unsubsetted OTF — clone should be *lighter*) |
