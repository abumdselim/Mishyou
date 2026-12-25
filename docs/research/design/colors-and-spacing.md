# Design — Colours & Spacing

## 1. Colour tokens (verbatim from styleguide.css `:root`)

```css
--color-dark:        #1C1D20;   /* page dark / text on light */
--color-dark-dark:   #141517;   /* deeper dark: curtain, footer bg */
--color-light:       #FFFFFF;
--color-blue:        #455CE9;   /* THE accent: links, fills, cursor, selection */
--color-blue-dark:   #334BD3;   /* accent hover */
--color-gray:        #999D9E;   /* hero panel bg */
--color-lightgray:   #E9EAEB;   /* light section bg (about services), tile placeholder */
--color-white:       #FFFFFF;

--color-border:            rgba(28, 29, 32, 0.175);   /* hairlines on light */
--color-border-solid:      #D2D2D2;
--color-border-light:      rgba(255, 255, 255, 0.2);  /* hairlines on dark */
--color-border-solid-light: #545557;
/* @540: border alphas bump to .225 (thicker hairlines on small screens) */

--alert-error:   #ff4444;
--alert-success: #24C958;
```

Theme shells: sections get `.theme-dark` / `.theme-light`; page-level background is `--color-dark` by default (body), hero and contact are their own panels. Selection: blue bg + white text.

### Where each colour actually appears (measured/verified)
- `#455CE9` blue: selection, links in text, `.btn-fill` hover fill, custom cursor button circle, footer CTA fill, active filter pill, hamburger active state, awwwards badge accents. It is used sparingly — most of the UI is monochrome + one blue.
- `#999D9E` gray: **only** the home hero panel (115vh) — the single most recognizable colour moment.
- `#E9EAEB`: about services section (scroll-scrubbed from white), tile image placeholders, light-row hovers.
- `#141517`: loading curtain + footer + menu panel — all the "chrome" surfaces are one step darker than the page dark `#1C1D20`.
- Text on light = `#1C1D20`; text on dark = white; muted = 50% opacity (h5 labels) — no custom muted colour token; opacity does the work.

## 2. Spacing system

Four custom properties drive everything (see layout-geometry.md for computed values): `--section-padding`, `--container-padding`, `--gap-padding`, plus `--vh` (JS-maintained `innerHeight/100` for mobile browser chrome).

Derived patterns:
- Section rhythm: `padding-top/bottom: var(--section-padding)` (21vh @900 — vertical rhythm is **viewport-proportional**, not fixed px; this is why the site breathes identically on any screen).
- Row paddings: thirds/quarters of section-padding (`/3` list rows, `/2` footer rows, `*.75` services).
- Component gaps: `--gap-padding / 2` for small gaps (button margins), `*1.25` for name band.
- Hero name bottom: `15vh` desktop / `33vh` mobile (via `--vh`).
- Menu inner: `15vh 7.5vw 10vh` — again viewport units.

**Rule for the clone**: never use fixed pixel paddings for section rhythm; everything scales with vh/vw exactly as above.

## 3. Hairline vocabulary

- 1px stripes everywhere (`.stripe`): between list rows, above labels in menus/footer, form field underlines.
- Alpha-based: `.175` on light, `.2` on dark — nearly invisible until a row is hovered (stripe is `--color-border` and sits under each work row).
- `.225` variant at ≤540px.
- Buttons: `box-shadow: inset 0 0 0 1px var(--color-border)` instead of borders (so the fill can slide under without radius issues) — the `.btn-normal` ghost pill.

## 4. Iconography

- Everything is inline SVG (14×14 viewBox arrow-up-right, globe, hamburger bars, dots); stroke 1.5px, `stroke: currentColor`.
- Arrow rotates −90° via CSS to point in different directions (`.arrow { transform: rotate(-90deg) translateX(-.05em) }` in cursor label; +90° variants on scroll scrubs).
- No icon library, no icon font — 4 hand-drawn shapes cover the entire site (arrow, globe, hamburger, dot).

## 5. Media treatment

- Tiles/case images: fixed placeholder bg (`#E9EAEB` / per-case colours like `#C0CAC9`), `overflow:hidden` wrappers, inner media scaled 1→1.05 on hover (`.overlay-image` with `--animation-primary`).
- Portrait: aspect-true column (never object-fit-cropped to fill), height-driven layout.
- Videos: muted, loop, playsinline, `poster` JPEG; `.playpauze` wrapper drives autoplay/pause inview (start `0% 120%` / end `100% -20%`).
- Rounded corners: **none** anywhere (except pill buttons and the hem arcs) — imagery is square-edged inside clipped wrappers; the arc motif belongs to curtains/hems only.
