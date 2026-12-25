# Reference — Evidence Register

Every claim in this research folder traces to one of the entries below. Format: **claim → evidence type → file/source**. Raw captures live in `../engineering/evidence/` and in the sandbox at `scripts/ref-raw/` (not committed wholesale to the repo; the reference's own JS is kept once as `reference-index-new.js` for study).

## A. Live HTTP & headers

| # | Claim | Evidence |
|---|---|---|
| A1 | Site serves `x-powered-by: PHP/8.2.37`, Apache | `curl -sI https://dennissnellenberg.com/` (2026-12-22) |
| A2 | `robots.txt` disallows `/kirby/`, `/site/`, `/cdn-cgi/` → Kirby CMS inference | captured `robots.txt` |
| A3 | Sitemap lists 15 URLs (home, work, 11 cases, about, contact) | captured `sitemap.xml` |
| A4 | `vary: User-Agent` — UA-dependent HTML | response header |
| A5 | CDN library tags + versions (gsap 3.9.1, ScrollTrigger 3.9.1, barba 2.10.3/2.9.7, jquery 3.5.1, lazyload 17.6.1, js-cookie 2.2.0) | homepage `<script>` tags, captured `home.html` |

## B. Static source analysis (captured files)

| # | Claim | Evidence |
|---|---|---|
| B1 | Fonts: Neue Montreal OTF ×6 aliased 'Dennis Sans' (300/450/800 + italics) | `styleguide.css` @font-face block |
| B2 | Colour tokens (`--color-dark #1C1D20` … `--color-blue #455CE9` …) | `styleguide.css` `:root` |
| B3 | Motion tokens `--animation-primary .5s cubic-bezier(.7,0,.3,1)` etc., spacing `clamp(5em,21vh,12em)` / `clamp(2.5em,8vw,8em)` | `styleguide.css` `:root` |
| B4 | Type scale h1–h5 exact clamps + h1 ×.875 modifier | `styleguide.css` typography section |
| B5 | Breakpoint census (1200/1024/1000/900/840/720/620/540/460/450/390/380; 540 = the JS/CSS behavioural gate) | grep census over `style-new.css` |
| B6 | CSS easing census (9× `(.34,1,.64,1)`, 6× `(.7,0,.2,1)`, 5× `(0.36,0,0.66,0)`, 2× `(0.16,1,0.3,1)`, …) and duration census (.4s ×16, .8s ×4, .3s ×4, 1s ×3, .25s ×2) | grep census `style-new.css` |
| B7 | Hero geometry: `min-height 115vh`, bg `--color-gray`, `.big-name h1 { font-size: max(9em,15vw) }` bottom `15vh` | `style-new.css` |
| B8 | Menu geometry: `.fixed-nav { transform: translate(calc(100% + 6vw),0); transition: transform .8s cubic-bezier(.7,0,.2,1) }`, links `translate(15vw)`→0 with delays .1/.13/.16/.19s; backdrop `.35` opacity | `style-new.css` nav-active rule set |
| B9 | Hamburger default `scale(0)`, `main.scrolled .btn-hamburger { scale(1) }` with `.4s cubic-bezier(.34,1.5,.64,1)` | `styleguide.css` line 740+830 |
| B10 | Cursor layer CSS: sizes `clamp(3.75em,5.5vw,5em)`, active-big ×1.66 (hover ×1.45), `.4s` size transitions | `style-new.css` mouse-pos-list rules |
| B11 | `.btn-fill`: absolute, 150%×200%, circle, `translate3d(0,-76%,0)` → hover y 0/−76% via GSAP | `styleguide.css` + index-new.js |
| B12 | Magnetic strengths per element from DOM attributes | captured HTML (`data-strength`/`data-strength-text` counts per page in evidence/static-inventory.json) |
| B13 | Preloader word list (9 greetings + page-name list) | `home.html` `.loading-words` block |
| B14 | Locomotive defaults `lerp .1`, `smooth false`, tablet/smartphone smooth false, breakpoint 1024 | `locomotive-scroll.min.js` source |
| B15 | index-new.js full function inventory + all GSAP parameters | `engineering/evidence/reference-index-new.js` (captured) |
| B16 | Work rows: title/category ±0.1·container-padding shift, sibling opacity .33 | `style-new.css` .work-grid rules |
| B17 | Contact form: 5 numbered fields + honeypot `tel`, POST `/contact` | `contact.html` |
| B18 | Case blocks: per-case inline background colours, device/fullwidth/mobile variants | captured case HTML ×11 |
| B19 | Footer hem: `.footer-rounded-div` height scrubs 7.5vh→0; footer `speed -4` position bottom | CSS + HTML + GSAP scrub rule |

## C. Runtime measurements (headless Chromium 143, Playwright 1.57; samples in evidence/)

| # | Claim | Evidence |
|---|---|---|
| C1 | Live globals: gsap 3.9.1, ScrollTrigger 3.9.1, barba 2.10.3, jQuery 3.5.1, Locomotive instance present | `evidence/runtime-pass1…json → introspection` |
| C2 | Fonts actually loaded: Dennis Sans 300/450/800 ×italic/normal; h1 computed 216px @1440 | `fonts` probe |
| C3 | Preloader word cadence ~150ms per greeting (measured timestamps: Hello 1291 → Hallo 3358ms desktop; ≈153ms beats) | pass1 preloader samples (3 viewports) |
| C4 | Preloader curtain rise 0.8s measured (top 0→−900 between t≈3754→5054 desktop incl. delay), rounded hem 10vh→0 | pass1 samples |
| C5 | once-in entrance: held at 50vh (450px @900h) during loader, released ~1.2s into curtain rise, Expo decay visible over ~1.5s, stagger visible between elements (450→0 over 1.4s) | pass1 onceMaxAbs series |
| C6 | Page transition cover: curtain 100%→0 in ~482ms (measured 98→613ms), hold, reveal to −900 by ~1776ms; loading word "Work" visible during hold; once-in on new page starts ~2.2s after click | pass1 transition samples |
| C7 | Magnetic return elastic: overshoot −0.28px at 132ms, crossings at 49/283/516/749ms (Elastic.easeOut period ≈460ms) | pass2 magnetic_return_elastic |
| C8 | Magnetic chase uses GSAP 1.5s Power4.easeOut — corner probe: btn (−4.78,1.03) text (−2.39,0.52) = exact ½ ratio, updating per event | pass2 rise steps |
| C9 | Menu open: navX 623→0 over ~0.8s (623px = 100%+6vw @1440); links enter 15vw→0 staggered ~30ms apart visible in samples; backdrop 0→.35 | pass2 menu_open_navX_links |
| C10 | `main.scrolled` toggles at 270px (30vh @900 viewport) | pass3 scrolled_threshold |
| C11 | Parallax ratios (home): portrait −3 → +306px over full scroll; name-h1 +4 horizontal → −337px; CTA +2 → −105px; footer −4 | pass3/pass4 parallax maps |
| C12 | Sections translate individually (at target 600: sections 1–3 at −583.8, 4–7 at 0) — confirms section-layer architecture | pass4 home_parallax_map |
| C13 | About bg-color scrub #FFFFFF→#E9EAEB measured through frames | pass4 about_map |
| C14 | Work row hover measured: shift 11.52px (= 0.1×container-padding @1440), siblings to opacity .33 in ~130ms (CSS .3s fast transition) | pass2 work_row_hover |
| C15 | Cursor layers: image trails farthest behind, button mid, span closest (measured gaps during move: img 1262→1296 while btn 1300→1316, span 1306→1318) | pass1 cursor samples |
| C16 | FPS ≈59.8 during scroll (252 frames/4.2s), CLS 0 desktop | pass1 fps/cls probes |
| C17 | Hamburger hidden (scale 0, rect 0×0) until scrolled — explains "hidden at top" behaviour; click test fails until scrolled | wheel-diagnosis + probe |
| C18 | Tablet 768 + mobile 375: same preloader cadence; mobile rounded hem 5vh (vs 10vh), once-in 10vh (vs 50vh) | pass1 tablet/mobile series |
| C19 | Mobile 375: magnetic OFF (≤540 gate confirmed — no displacement on probe) | pass1 mobile375 magnetic samples |

## D. Verified web research (subagent, URLs in reference/verified-web-research.md)

| # | Claim | Source |
|---|---|---|
| D1 | Awwwards SOTD Apr 4 2022 (7.35) + Developer Award (7.47); 17 SOTD lifetime | awwwards.com profile |
| D2 | No public technique repos on his GitHub accounts | github.com/dennissnellenberg, /CodeByDennis |
| D3 | No first-party YouTube tutorial channel; third-party recreations exist | verified-web-research.md §3 |
| D4 | Locomotive v4 docs: lerp default .1, data-scroll-speed mechanics | locomotivemtl/locomotive-scroll |
| D5 | Barba v2 sync semantics + hook order | barbajs.org docs |
| D6 | GSAP scrollerProxy docs | gsap.com docs |
| D7 | Neue Montreal licensing (free personal, commercial from $40) → clone uses Instrument Sans/Inter (OFL) | pangrampangram.com + Google Fonts |
| D8 | Kirby CMS identity | getkirby.com |

## E. Known measurement gaps (kept honest, per project owner's rule)

| # | Topic | Status |
|---|---|---|
| E1 | Real-device wheel→lerp latency | Not directly traceable headless (CDP wheel doesn't reach Locomotive); pipeline constants taken from Locomotive source (lerp .1). Label: SOURCE-VERIFIED, not runtime-verified. |
| E2 | Contact form submit UX (server round-trip timing) | Not measured — form posts to PHP; clone will implement async submit; transition to /success measured only as page load. |
| E3 | Under-540px filter choreography details | CSS says `.toggle-row` persists; JS paths identical — inferred same behaviour. |
| E4 | Ultrawide (>1920) marquee cap | `max(9em, 15vw)` keeps growing — no cap; noted. |
| E5 | iPad real touch scroll feel | Headless cannot reproduce; Locomotive disables smooth on tablet by default (B14). |
