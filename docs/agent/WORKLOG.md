# WORKLOG (newest first)

## 2026-12-26 — v3.3: hero portrait background replacement (owner brief)

Owner uploaded the hero design and asked for a professional background
replacement: remove the glowing ring, dot grid and diagonal lines, put the
portrait on a smooth charcoal gradient (#101010 to #050505) with subtle
warm amber ambient light, keep identity and all UI exactly as-is.

- Pipeline: measured the mockup (card bounds via border-ridge profile,
  Menu/scroll/amber-underline bboxes), erased UI from the photo-region
  crop, AI-edited only that region (864x1152, identity-preserving
  prompt), composited back with 26px feathered seams, restored the Menu
  and scroll strokes pixel-exactly via brightness masks (no bg boxes),
  and cleaned the decorative amber slivers outside the edit region.
- Result: ring/dots/lines gone, smooth gradient + subtle amber glow +
  rim light, identity preserved (verified in close-up crops), UI
  untouched, no seams visible.
- Site: public/images/portrait-about.webp replaced (640x640, the hero
  portrait) and hero-abstract.webp replaced with the new OG image
  (864x1152, same metadata dims). Build clean; hero screenshots checked
  desktop + mobile.
- Deliverables also saved to download/: hero-design-background-replaced.png,
  portrait-about-new.webp, og-image-new.png.

## 2026-12-26 — v3.2: Writing — three professional essays with interactive figures

Owner asked for professional, realistic blog posts on three given topics
(grammar-corrected titles) with relevant visuals, then upgraded the ask:
interactive architectural SVGs between the paragraphs of every article.

- content/posts.ts rebuilt: three owner-requested essays lead the section
  ("Why every professional should have a portfolio", "How Cloudflare can
  be a blessing for a beginner", "Building custom AI on your own
  reasoning logic is not that hard nowadays"), each with full copy, an
  AI-generated cover, an inline editorial image and TWO interactive
  diagrams. The three venture drafts stay beneath (grid = six cards).
- components/app/PostFigure.tsx: data-driven interactive diagram system
  (nodes/edges laid out in posts.ts on a 1200-wide canvas): hover, tap
  and keyboard focus select a node, its edges light amber, and a detail
  panel under the canvas explains it; the canvas keeps a readable
  minimum width and swipes inside its frame on phones (wide-table
  pattern), no page-level overflow.
- Six diagrams: claim-vs-evidence + portfolio flywheel (post 1); the
  free-floor stack + six-step weekend path (post 2); then-vs-now
  difficulty shift + the reasoning pipeline with escalate branch
  (post 3). Cloudflare limits verified against
  developers.cloudflare.com (Workers 100k req/day UTC reset + 10ms CPU;
  Pages unlimited static requests + 500 builds/mo; R2 10 GB-month,
  zero egress; Email Routing forward-only).
- PostView renders inline images + figures between sections; CSS adds
  the figure frame, scroll container, panel and caption styles.
- Verified: tsc/eslint/build clean; playwright interaction tests (hover
  Workers node → panel shows the detail; tap R2 on mobile → same), no
  page overflow at 375; screenshots checked desktop + mobile.

## 2026-12-26 — v3.1: hero — one bold name line, no status tag, portrait lift

Owner sent a mobile screenshot (hero) with three asks: the name must be
bold and stay on ONE line on mobile and PC; "Available for new projects"
must go; the portrait a touch higher.

- components/app/HomeHero.tsx: the staircase rows ("Selim M" / "Mishu")
  became a single masked row with the full name; the ±nameRange
  slide-apart scrub removed (meaningless on one row — motion-config key
  dropped); the hero__status <p> removed.
- app/globals.css: .big-name → one line, min(9.7vw, 21vh), weight 700;
  .row-mask--2 dead rule removed; status tag CSS + status-pulse keyframes
  + reduced-motion rule removed; portrait lift desktop -3vh → -6vh,
  phones none → -4vh; short-viewport cap min(9.7vw, 16vh).
- Verification: tsc/eslint/build clean; playwright-measured the row at
  320/375/430/768/1024/1280/1440/1920 and short 844×390 + 660×400 — one
  line, zero overflow, weight 700 everywhere; hero screenshots checked on
  375 / 1440 / 844×390 (name in front of photo, face clears the type).
- Deployed to production (wrangler pages deploy, branch main), alias
  36d56ed1.mishu-3yc.pages.dev; smoke on mishu.dev below.

## 2026-12-26 — v3.0.1: deployed to production

Owner supplied Cloudflare credentials and asked for push + deploy. Token
verified against the Pages API; Pages project `mishu` found (custom domain
mishu.dev). Fresh `npm run build` (0 errors), direct upload via
`wrangler pages deploy out --project-name=mishu --branch=main` — 84 files
uploaded, 41 reused. Production smoke on mishu.dev: home 200 with "Explore
More Capabilities" + Standby.im row, no counter markup, /work/standby 200
with case content, /work 200 (four rows), diagram asset 200. R2 credentials
not needed (static site; reserved for future media). docs/deployment.md
live-state updated to v3.0. Commit: docs only.

## 2026-12-26 — v3.0: Standby.im case + owner feedback fixes

Owner provided the full Standby.im blueprint package (upload: Master.txt
charter, sby-main.zip, standby logo zip). Mode: Continuing. Facts for the
case page come from the owner's own documents (README, SDD) — nothing
invented.

- **Standby.im is the fourth project** (content/projects.ts): field SaaS
  Product, tagline "Your Telegram is your helpdesk", live
  https://standby.im, caseBlocks: intro → real widget demo device shot →
  reliability (commit-then-side-effect, R1 invariant, multi-tenancy) →
  message-flow diagram → architecture diagram → measured capacity math →
  white lockup on dark. Assets in public/images/standby-* +
  project-standby*.webp generated by scripts/make-standby-assets.py from
  (a) live standby.im screenshots (landing cover 4:3, /demo/ with a real
  sent message, double-tick delivery) and (b) the blueprint's own
  diagrams. .case-image img now height:auto (real ratio for wide
  diagrams).
- **Owner fixes**: Projects sub-line "That I built, teams I lead" moved
  to the h5-label weight (same as other sections; __sub-bold rule
  removed); ALL "(03)" section counters removed (home x3, about,
  capability pages dynamic ones) + CSS rule removed; "Explore More
  Capabilities" CTA added under the home Capabilities section (same
  btn-click pattern as Projects).
- **Live demo note**: one real test message was sent through
  standby.im/demo to capture the widget's delivery state (owner's own
  demo endpoint).

QA: tsc/eslint/build clean; 12 captures 1440+375 (home both sections,
work index, case top/widget/flow/architecture/logo, 375 home+case);
no overflow, no page errors; sub-line weight verified on mobile.

## 2026-12-25 — v2.9: editorial systems polish ("improve more more")

- **hero availability status**: blue pulse dot + "Available for new
  projects" (tracked uppercase, soft white) above the role line; pulse
  off under prefers-reduced-motion
- **editorial index counters**: right-aligned soft "(03)" on section
  headers — home Capabilities/Projects/Writings, about "What I do" (04),
  capability pages services + related work (dynamic padStart counts)
- **capability page intro icons**: discipline icon (web/chip/advisory)
  inline after the "(Capabilities)" label — contact-label pattern. CSS
  lesson: `.page-header .h5-label` (line 1867) sets display:block at
  (0,2,0) — needed `p.cap-intro__label` (0,2,1) to win regardless of
  order; flex verified in DOM (sameLine true)
- **service titles bump**: .cap-services__title 1.85→2.15em max so the
  sub-hierarchy holds under the 3.4em discipline names
- **theme scrollbar**: thin, mid-ink thumb (visible on light + dark),
  webkit + Firefox scrollbar-width/color
- deliberately skipped: post-card dates (no date data in content — do
  not invent), text-link underline animation (risk > reward), work-row
  indices (4-col grid rhythm is right as is)

QA: tsc/eslint/build clean; 9 captures 1440+375 (hero both, counters,
services, about, cap intro) — no overflow, no page errors; label icon
verified inline via DOM metrics + zoom crops.

## 2026-12-25 — v2.8.1: capability discipline titles match product-row type scale (owner: "Products-এর মতো Capabilities-ও")

`.cap-card__title` now speaks the work-row scale exactly:
clamp(1.95em, 3.7vw, 3.4em), lh 1.065 (was 1.3/2.1vw/1.85em, lh 1.1).
Row rhythm matched too: card padding clamp(1.3em, 3.2vh, 2.2em), tag
0.9em, arrow 2.6em; mobile (≤720) title clamp(1.8em, 8vw, 2.5em) per
work-row's mobile override. Applies on home + /capabilities (shared
.cap-grid). Long names wrap naturally at half width ("Design &
Developments"). QA: build clean, 5 captures (1440/375 × home+/capabilities
+ hover), no overflow, no errors; hover choreography intact.

## 2026-12-25 — v2.8: premium SVG iconography across all pages (owner: "sob gula page khub professionally visual and premium svg icons diye design kore debe")

**Set design** (`components/icons.tsx`): 14 hand-drawn icons in one
language — 24×24 grid, stroke 1.5, round caps/joins, currentColor,
fill=none. Each drawn for its word, not picked from a pack: PlanIcon
(drafting compass), WebIcon (browser + code), SystemsIcon (layers),
ChipIcon (chip + spark on the die), AgentsIcon (three-node graph),
FlowIcon (step → decision → outcome), AdvisoryIcon (speech bubble),
PathIcon (adoption curve + arrow), ShieldIcon (shield-check), NibIcon
(pen nib), MailIcon, PinIcon, GlobeIcon, CompassIcon; plus
ArrowUpRightIcon for outbound links. Blue stays interaction-only — the
same rule the work-row arrows already speak. `Icon` registry +
`IconName` type (content stores a key, views render it).

**Application**:
- capability pages: all 9 service rows end in an `.icon-tile` (hairline
  rounded square, 1.5em icon; hover → blue + 0.25em push, mirroring the
  work-row arrow); `content/capabilities.ts` services gained `icon` keys
- about: the 4 "What I do" rows carry tiles (nib/web/chip/plan)
- contact: mail/pin/globe inline label icons (soft ink, quieter than the
  label); intactic.net got the ↗ ext-arrow
- case pages: "Live" link got the ↗ ext-arrow (blue on hover)
- 404: CompassIcon above "Lost?"
- "What's included" lists: blue diamond markers (rotated square) replace
  bare text rows
- deliberately NOT iconised: index/work/writing cards, home rows, case
  meta labels — nav rows keep the arrow language, typography stays king

**QA**: tsc/eslint/build clean; 32 captures (16 routes × 1440/375) via
new `scripts/shot-all.mjs` — zero real console errors (only the
intentional 404 status on the test route), no horizontal overflow at 375
on any route; hover state verified (blue tile); icon strokes reviewed at
zoom (tiles, contact labels); contact sheets in /tmp/shots-v28/. New QA
scripts: `scripts/shot-all.mjs`, `scripts/sheet.py` (PIL contact sheets).

**Unfinished / next**: owner reviews icon metaphors (any swap is a
one-line `icon:` change per service); live deploy pending go-ahead.

## 2026-12-25 — v2.7: capabilities restructured into three disciplines (owner's own list)

**Task (owner)**: rebuild the Capabilities section around his three groups —
1/ Design & Developments (Product Planning & MVPs, Custom web/app
development, Full Custom Systems & CMS, more), 2/ Automation & AI (AI
Integration, Custom Agentic AI Development, Business Automation), 3/
Consultancy — "as well design these pages professionally".

**Interpretation stated to owner**: three disciplines = three rows on
/capabilities → three pages; his sub-items become the pages' "What I
offer" service lists. The ten v2.3 pages fold into these three.

**Content** (`content/capabilities.ts` rewritten, type gains
`CapabilityService {title, text}` + `services[]`): every owner item is a
service row, professionalised from his words (tagline 1 keeps "plan,
execute, care" verbatim; "More" became a body line folding the old
e-commerce / offline-first / SaaS / legal-tech pages into the studio's
scope). Copy grounded in real products only (Intactic, Ongko, Ainangon) —
no invented facts. Consultancy services derived from its existing page.

**Pages** (`CapabilityView.tsx`): new "What I offer" section (numbered
01/02/03 editorial rows in the work-row hairline language, `.cap-services`
in `globals.css`; new `.page-header--caps` modifier; mobile collapse ≤720).
Index subtitle "Ten disciplines…" → "Three disciplines…"; metadata updated.

**Link stability** (`public/_redirects`, new): nine dead v2.3 slugs 301 to
their new discipline page (consultancy keeps its slug, no entry needed).
Cloudflare Pages honours `_redirects` on deploy. `app/sitemap.ts` now
carries the three slugs (verified in sitemap.xml output).

**Defect found + fixed en route**: at ≤540px the global 53px page-title
floor clipped long single words — "Developments" measured 354px wide in a
315px box at 375 (85px over at 320). Scoped fix (`.page-header--caps h1`
→ `clamp(2.1em, 9.5vw, 3em)` ≤540): word ≈203px in a 269px box at 320,
other pages keep their scale.

**QA**: build/tsc/eslint clean; 8 route captures (index + 3 pages ×
1440/375) zero console errors; scroll-reveal verified (service rows
opacity ≈1.0 after scroll — full-page capture blanks are the reveal
system, not missing content); qa-overflow ALL PASS; next-capability cycle
design-development → automation-ai → consultancy → design-development;
services + related work verified per page; sitemap.xml = exactly the
three slugs. New QA script: `scripts/shot-capabilities.mjs`.

**Unfinished / next**: owner reviews the copy (drafts marked here, live
UI text final); live deploy + `_redirects` verification on mishu.dev
pending owner go-ahead.

## 2026-12-25 — v2.6.2: hero short-viewport fix (landscape phones / foldables / 200% zoom) + overflow fallback

**Task** (owner: "read master, improve the hero"): polish pass on the
finished v2.6 hero — verify every owner-tuned value first, fix only
evidence-backed defects, no redesign.

**Verified untouched (all PASS, no changes made)**:
- "SELIM M" word gap reads correctly at 1920/1440 (word-spacing .14em).
- Text slack 320–430px: `scripts/measure-slack.mjs` (new) measures the
  actual glyph width via Range — slack1 20.8–26.6px, slack2 79.9–105.4px
  across 320/360/375/390/430 (matches the docs' 21–27px claim; row boxes
  are block-width, glyph width is what matters). No clip risk.
- Face clearance on phones ≥561px height: 86–232px. Mobile MISHU→role
  5px gap = recorded owner decision (2026-12-25), left alone.
- Portrait resolution: confirmed unfixable without the owner's original
  (see owner-review item 4). `portrait-hero.webp` (900×1005) is a
  DIFFERENT shoot (black backdrop) — verified side-by-side, not a source
  for `portrait-about.webp`.

**Defect found** (charter §9 states never probed before): short
viewports (max-height ≤560px) — landscape phones, foldables, 200%
browser zoom of a laptop. 23vh display type + height-bound 86vh portrait
bury the face: 844×390 glasses 42px UNDER "SELIM M"; 660×400 101px
under with MISHU over the mouth; arrow overlaps the name.

**Fix** (`app/globals.css`, new `@media (max-height: 560px)` block
placed AFTER the ≤720px hero overrides so it wins on narrow short
screens too): `.big-name` capped at `min(19vw, 16vh)`;
`.hero__portrait-frame` at `min(88vw, 78vh)` + lift −8vh (portrait
stays fully inside the fold — no top poke); `.hero__bottom`
padding-bottom 1.25em + `.hero__role` margin-bottom .5em (the ~134px
bottom block is the other space hog; CTA tap paddings untouched).
Iterated 3× against measurement: −6vh only reached +4px/+0px; final
measured eyes clearance: 844×390 **+32px**, 740×360 **+20px**,
960×540 **+95px**, 660×400 **+53px** — no overflow, role/CTA in fold,
zero console errors, screenshots reviewed (740×360: full face visible,
glasses clear, poster depth preserved).

**Compat fix**: `.hero__portrait-inner` gains `overflow: hidden` before
`overflow: clip` (older browsers ignore `clip` and would let scrub/hover
drift bleed; visually identical where `clip` is supported).

**New QA tooling**: `scripts/measure-slack.mjs` (glyph-width slack +
face clearance, 5 phone widths), `scripts/probe-edge-hero.mjs`
(short-height + zoom states: overflow, fold, eyes clearance, console).

**Verification**: build clean, tsc --noEmit clean, eslint clean on new
scripts; `qa-overflow.mjs` ALL PASS (incl. reduced-motion);
`measure-hero.mjs` at 1920/1440/375 byte-identical to baseline
(standard viewports untouched); `shot-hero.mjs` 1440-top reviewed —
pixel-identical composition.

**Unfinished / next**: portrait higher-res swap still awaits the
owner's original photo (owner-review item 4); real-device pass
recommended for the new short-viewport states.

## 2026-12-25 — v2.6.1: research audit closed — 1024px smooth-scroll gate (last binding gap)

**Task**: finish the research↔build constant audit (owner's standing
instruction: interactivity/responsive "exactly correct" per
`docs/research/`) and close any gap found.

**Audit result** (grep + runtime, all verified against
`docs/research/engineering/animation-architecture.md §2`,
`interactions/custom-cursor.md`, `design/responsive-behaviour.md`):
- Cursor 3-layer lerp ÷12 image / ÷7 btn / ÷6 label →
  `M.cursor.lerp {image:12, btn:7, label:6}` — exact match.
- Lenis lerp 0.1, native touch (`syncTouch` false) — match.
- 540 gate: 8 enforcement points (magnetic, cursor, once-in 12vh-mobile
  [documented deviation], layout) — match. 721 GSAP split in
  `HomeHero.tsx` — match.
- Magnetic budgets 50/25, 24/12, 20/10, 100/50, 25/15 + elastic leave —
  match. Menu .8 power4.inOut / arc .85 / links 15vw .1–.22 / backdrop .35
  — match. Reveals 1.0 power3.out .01 + 1.75 expo.out 2em — match.
  Curtain .5/.8/.85 — match. Rows 44/20/22/14 — match. Rhythm
  clamp(5em,21vh,12em) — match. Clock 1s Dhaka — match.
- Marquee deletion + hero-gated menu pill = recorded owner decisions, not gaps.
- **Gap found**: the binding "smooth scroll OFF at ≤1024px" rule (the
  reference's Locomotive tablet breakpoint) was not implemented — Lenis
  ran unconditionally.

**Fix** (`lib/lenis.ts`): `SMOOTH_GATE = 1024` — `initLenis()` returns
null at ≤1024; a passive resize listener destroys the instance when
crossing below the gate and re-creates it above. ScrollTrigger keeps
working off native scroll (it listens to window scroll by default);
menu scroll-lock already has the `body.overflow` fallback; stop/start
and scroll-to-top are null-safe. Parallax/reveals stay active below the
gate, exactly like Locomotive's non-smooth mode.

**Verification**: tsc + eslint clean; build clean;
`scripts/qa-smooth-gate.mjs` ALL PASS (1440 on; resize 1440→900 destroys,
900→1100 re-creates; boundary 1024 native both fresh-load and resize;
native scroll works at 900; 13 scroll-transforms active at 900);
`qa-overflow.mjs` ALL PASS (320–1920 × 6 routes + reduced-motion).

## 2026-12-25 — v2.6: hero zoom-out + professional colour grading + full display name

**Task (owner, Bangla + 2 annotated screenshots)**: (1) the portrait must
zoom out FURTHER on both mobile and PC views; (2) the background colouring
must be handled "more professionally — very professional colour balance";
(3) the display name is "Selim M Mishu", shown like the screenshots'
staircase.

**Work** (all in `app/globals.css` + `components/app/HomeHero.tsx`):
- **Zoom-out**: the portrait left the full-height column (112% of the
  inner box) and became a centred SQUARE at `min(88vw, 86vh)` inside a new
  `.hero__portrait-frame` wrapper — the whole photo visible, subject ~25%
  smaller on desktop, and mobile now shows the entire frame instead of a
  horizontal centre-crop. Vertical dissolve lives on the frame (mask
  16/84%), horizontal stays on the img (widened to 22/78%) — two nested
  one-axis masks intersect, no `mask-composite` needed (full browser
  support). Landscape screens lift the square `translateY(-3vh)` (base)
  / `-4.5vh` (≤820px height) so eyes/glasses clear the first display line;
  phones keep optical centre (face already 70px+ clear).
- **Colour balance (colour-bridge grading)**: sampled the photo's backdrop
  (dark umber `#3f2819` left, bright amber `#df9f6c` right) and stopped
  fighting it with cool grey — the hero field now carries a broad warm
  key-light wash `rgba(62,42,26,.36)` (ellipse 68%×56% at 50% 46%) so the
  photo's dissolve lands on a tone continuous with its own backdrop; the
  legibility scrim re-tinted to warm charcoal `rgba(26,21,17,…)` (the old
  cool `rgba(20,21,23,…)` was muddying the umber); grade moved from the
  0.82 brightness crush to `saturate(.8) contrast(1.07) brightness(.85)` —
  amber no longer competes with the white type, subject keeps tonal depth.
- **Name**: rows are now "Selim M" / "Mishu" (aria-label was already
  `site.name` = "Selim M Mishu"). `word-spacing: .14em` on `.row` — at
  display sizes a bare space between two wide uppercase M's read as
  "SELIMM M". Mobile `.big-name` 21vw → 19vw: with the initial, measured
  text slack at 320–430px was 1–2px (one fallback-font rounding from
  shaving the final M); now 21–27px at every width.
- `scripts/measure-hero.mjs` added (name-row boxes + text slack per
  viewport) — the measurement that drove the 19vw + lift decisions.

**Verification**: tsc + eslint + build clean; zero console errors
(desktop + mobile emulation); qa-overflow ALL PASS (320–1920 × 6 routes +
reduced-motion static hero); text slack measured 21–46px at 320–768,
364px at 1440; screenshots reviewed and iterated at 1920/1440/1280/768/
375 (top + half-scrolled states).

## 2026-12-25 — v2.5: owner's 8-point refinement pass

**Task (owner, Bangla/Banglish + 3 annotated phone screenshots)**: (1) hero
name block into the marked blank strip (mobile); (2) remove the 01/02
numbers under Capabilities — no numbers anywhere; (3) "Projects" heading
with "That I built, teams I lead" BELOW it in a genuinely bold face,
replacing the flagship-work label; (4) the services strip above Writings
does nothing for him — remove it; (5) "Read more" → "Read"; (6) hide
Researches & Collaborations for now; (7) footer circle CTA arrow must sit
parallel ON the text line + stronger hover interactivity; (8) pill on
inner pages reads Home/Back and clicks home (smooth curtain), Menu stays
on home.

**Work**:
- Hero: mobile stage padding-bottom 3.5vh → 0.4vh — MISHU now sits right
  on the role caption (marked strip closed).
- Numbers: CapabilityList index span + `.cap-card__index` CSS removed;
  CapabilityView page label "Capabilities / 0N" → "Capabilities"; includes
  01–06 spans + their CSS removed (verified: only "08" left on the page is
  the footer clock).
- Projects heading split; new `.section-header__sub-bold` (700 weight).
- Marquee DELETED (component + CSS + `services` export + M.marquee): it
  animated in headless but not on his phone (reduced-motion early-return
  is the likely cause) and he asked why it existed; capabilities now
  carries that story.
- PostGrid "Read"; research section behind `SHOW_RESEARCH_SECTION = false`.
- Footer circle: label is now one inline-flex line (`.btn-circle__label`),
  arrow parallel with the text; hover = fill rise (existing initFill) +
  colour flip + ring→blue + arrow nudges +0.3em; :active scale .97 for
  touch.
- Pill: Header branches on pathname — home = Menu (opens menu); inner =
  Home/Back flip pill (`.pill-flip`, 0.5s expo face swap on hover/focus),
  bars icon hidden, click → `transition.navigate('Home')`. Also fixed a
  latent bug: Menu's route-change `MENU.close()` dispatch made Header
  focus the pill on every load (stray focus ring) — now focus returns
  only when the menu was actually open.

**Verification**: tsc + eslint (changed files) + build clean;
qa-entrances ALL PASS (pill gates + 21 curtain nav legs + cold loads, zero
console errors); qa-overflow ALL PASS (8 widths × 6 routes + reduced-motion);
 behavioural: inner pill label "Home", hover flip transform 19.6px→0,
click → lands `/` through the curtain; marquee/research absent from the
rendered DOM; screenshots reviewed (hero mobile, projects header, footer
desktop+mobile, inner pill).

**Not done / next**: owner real-device pass still open.

## 2026-12-25 — v2.4: hero zoom-out, text placement, hero-gated menu pill + full entrance QA

**Task (owner, Bangla + credentials re-sent)**: (0) push the pending docs
commit; (1) zoom the hero photo OUT, professionally; (2) fix hero text
alignment/placement; (3) the Menu pill must never sit on the hero — it
floats in smooth and slow only after scrolling down past the hero;
(4) verify the page-enter animation plays on every page.

**Work**:
- Pushed docs commit 13737d6 (PAT via temp file, deleted after).
- Portrait: `.hero__portrait-inner` → flex-centred; img `height:112%;
  width:auto` (whole photo visible), soft horizontal `mask-image` dissolve,
  `translateY(3%)` keeps the head's top; -3% bleed + scale-up scrub stay
  edge-safe (verified at half-scroll screenshot).
- Placement: `.hero__stage` bottom-anchored (`flex-end`), big-name
  `min(19vw,23vh,22em)` — hair→sunglasses stay clear above the letters at
  1280/1440/1920/768/375 (screenshots reviewed); mobile stage bottom-anchored
  too (was: lines across the face).
- Menu pill: AppShell gate — home `scrollY > innerHeight`, other pages 35%;
  slow expo-out float (.95s transform, .75s opacity +.18s);
  `.is-menu-open` forces the header visible (safety).
- QA tooling added: scripts/serve-static.js (ESM rewrite of the lost
  helper), shot-hero.mjs, qa-entrances.mjs, qa-overflow.mjs.
- Docs: this file + PROJECT_STATE (v2.4).

**Verification**: qa-entrances ALL PASS (pill gate 5 assertions; cold-load
preloader on 5 routes; curtain cover→destination-word→reveal on all 21
in-app nav legs; zero console errors); qa-overflow ALL PASS (8 widths
320–1920 × 6 routes + reduced-motion static hero); tsc clean; eslint clean
on changed files (baseline debt elsewhere unchanged, documented); build
clean; screenshots at 5 viewports reviewed (VLM).

**Not done / next**: owner real-device pass (mobile dvh/rubber-band);
higher-res portrait source (640px upscales soft at 1920 — owner-review item).

## 2026-12-25 — Research onboarding + live-state verification + doc sync

**Task (owner, Bangla)**: read the Master charter, then the research folder —
the measured post-mortem of the reference site behind the portfolio's design
(extensive facts + geometric measurements) — so all interactivity and
responsive work is done "absolutely correctly".

**Work**:
- Read the full research archive (30 md + evidence JSONs): master report,
  layout geometry, responsive behaviour, typography, colours/spacing, all
  animation/interaction docs, animation architecture (constants table),
  implementation gaps + roadmap.
- Live-state verification: mishu.dev / www / pages.dev alias are serving
  **v2.3** (bcc8aae→4c647f3 content): /capabilities + 10 slugs 200, sitemap
  11 capability URLs, "Projects that I built" home heading, hero__bottom,
  no "Based in". Docs previously recorded only v2.2 live — drift fixed.
- Research committed into the repo at `docs/research/` (text only, 592KB;
  screenshots/recordings ~7.7MB stay in the owner's zip — noted in its
  README). It now matches PROJECT_OVERVIEW's claim that the research is the
  source of truth for motion-config.
- Audit of build vs measured constants (grep-verified, paths in brackets):
  Lenis lerp 0.1 native touch [lib/lenis.ts]; cursor ÷12/÷7/÷6 single
  ticker [CursorLayers.tsx]; magnetic budgets 50/25·24/12·20/10·100/50·25/15
  + elastic.out 1.5 return, gate 540 [motion-config.ts]; curtain cover .5s
  power4.in / reveal .8s power3.inOut / hem .85s + #141517 [motion-config,
  globals.css]; preloader 150ms beat [Preloader.tsx]; marquee 18s direction
  flip [Marquee.tsx]; section rhythm clamp(5em,21vh,12em) + borders
  .175→.225@540 [globals.css]; work rows 44/20/22/14 [globals.css]; menu
  link delays 0.1+i×.03 [Menu.tsx]; scrolled state at 30% [Header.tsx].
  Deviations all owner-directed + documented: Poster-Depth full-bleed hero,
  menu-only scrolled header, brighter label opacity (.92 vs reference .5),
  once-in mobile 12vh (vs 10vh).
- No code changes: the build already matches the research; nothing new to
  deploy (docs don't affect the static export).

**Verification**: live curls above; grep audit above; docs re-read after edit.

**Not done / next**: push of the doc commits needs the owner's PAT again
(single-use, deleted last session); owner real-device pass (hero + capability
pages + menu at laptop heights) still open.

## 2026-12-25 — v2.3: Capabilities section + per-capability pages + Projects rename + first live deploy

**Task (two messages)**: (1) push + deploy v2.2 — owner re-sent all
credentials (GitHub PAT, Cloudflare token/account, R2 keys — used once,
never stored). (2) Rename Work → "**Projects** that I built, teams I lead"
(bold word), add a "Capabilities — What I do & what I offer to do" section
BEFORE it on the home page (owner's list: UI/UX & Prototypes, Full-Stack
Builds, Websites/Web Apps, Product Planning, Consultancy + "what else
fits?"), and give every capability — new and existing — its own page that
opens interactively.

**Work**:
- Phase A (deploy): pushed `main` bcc8aae..b723312 + feature branch (PAT via
  temp file, one-shot credential helper, masked output, file deleted);
  `wrangler pages deploy out --project-name=mishu --branch=main` (57 files);
  verified live: mishu.dev / www / mishu-3yc.pages.dev → 200 with v2.2
  markers, worker routes intact.
- `content/capabilities.ts`: new content model — 10 capabilities (owner's
  five + AI Systems, Legal Tech, E-Commerce, Offline-First & PWA, SaaS
  Products from the services strip; Design/Development/Product Strategy
  absorbed into UI/UX, Full-Stack, Product Planning). Real, grounded copy:
  lead + 2 paragraphs + 6 "includes" + related-project slugs each.
- `components/app/CapabilityList.tsx` + `CapabilityView.tsx` + routes
  `/capabilities` + `/capabilities/[slug]` (10 SSG pages): interactive
  two-column hairline grid (hover: siblings dim .33, title −0.1×pad, arrow
  slides + blue accent — the site's row language), page template with
  header, lead/body, numbered includes grid, related-work rows, next
  capability CTA — all behind the curtain transitions.
- `app/page.tsx`: Capabilities section inserted before the projects
  section; projects heading "**Projects** that I built, teams I lead"
  (`.h2 strong` = 600); anchor lint-disable comment documented (pattern
  parity with HomeHero), unused import removed.
- Labels renamed Work → Projects: `content/site.ts` nav (+ Capabilities
  link, six total), `HomeHero` CTA ("View Projects"), `/work` page h1 +
  "All projects" label, transition labels, footer quick links (auto).
- `app/sitemap.ts`: +/capabilities and the 10 slugs.
- `app/globals.css`: cap grid/cards/includes/related styles + mobile
  single-column; menu panel compact rules at ≤820px viewport height
  (six links overflowed 720px-tall laptops by 48–70px — measured, fixed,
  re-measured: 0 overflow at 900/720, foot visible).
- QA tooling note: python http.server cannot serve the export's clean URLs
  (`work.html` for `/work`) — added scripts/serve-static.js mirroring
  Cloudflare Pages resolution; earlier "missing header" was that, not a bug.

**QA**: Playwright — section order (caps before projects), 10 cards,
strong 600 vs h2 500, card click → curtain → /capabilities/ui-ux-prototypes
(6 includes, 2 related), next-capability cycle, /capabilities index,
/work h1 "Projects", 6-link menu, zero horizontal overflow home +
capability pages at 1440/375, zero console errors, hero v2.2 intact;
VLM: capabilities pages 9/10, menu PASS both heights.

**Not done / next**: capability OG images; owner real-device pass.

## 2026-12-25 — v2.2 hero: owner refinements (role bottom, full-bleed portrait, menu-only header)

**Task**: owner (Bengali) asked for three hero/header changes + push + deploy:
role line lower with no "Based in…" text under it; the photo wider, centred,
full-screen, responsive; after scroll only the menu floats, not the name.

**Work**:
- `components/app/HomeHero.tsx`: portrait moved out of `.hero__stage` to a
  direct child of `<section class="hero">` (full-bleed backdrop, `sizes
  100vw`); `hero__top` now holds only the scroll arrow; new `hero__bottom`
  holds the role h1 + CTA row; location lines deleted; scroll scrub changed
  to scale-UP (1 → 1.18, drift 60px — edge-safe over the -3% bleed);
  pointer-follow widened to ±26/±16.
- `app/globals.css`: `.hero__portrait` absolute inset -3%, `.hero__portrait-
  inner` 100% + top/bottom scrim + side vignette, img brightness .82;
  `.big-name` vh cap 38→34 + faint drop shadow; `.hero__top` absolute
  overlay (frees vertical space), `.hero__bottom` / `.hero__role` restyled;
  mobile block cleaned (full-bleed everywhere, CTA/role rhythm matched);
  header: wordmark rules deleted, bar gradient removed (transparent),
  `.site-header__menu` scrolled bg → .72.
- `components/app/Header.tsx`: wordmark link + `site` import removed — the
  scrolled bar carries the Menu pill only.
- `lib/motion-config.ts`: `hero.portraitRange` 306→60, new `portraitScale`
  1.18 (full-bleed semantics).
- Docs: DESIGN_SYSTEM (palette fix `--color-bg-hero` #141517, type table,
  interaction catalogue + scrolled-header row), PROJECT_STATE v2.2, this log.

**Decisions** (with reasons):
- Photo scales UP on scroll instead of the old zoom-out: a full-bleed layer
  can never scale below 1 or the hero base shows at the edges; -3% bleed +
  ≥1.18 end-scale keeps every edge covered at all scroll positions.
- `.hero__stage` z-index 1→3: moving the portrait to section level made it a
  stacking-context sibling — at z1 the photo silently covered the name
  (caught by VLM QA round 1, confirmed via elementFromPoint probe).
- Arrow became an absolute overlay so the bottom stack owns the full
  viewport height — role+CTA fit the fold at 1280×720 and 1920×1080.
- Pill bg .72: giant white letterforms pass under the floating Menu pill
  mid-scroll; .55 translucency washed the label out.

**QA**: 6 widths (320/375/768/1280/1440/1920) × zero overflow, name-on-top
via elementFromPoint, CTA/role inside fold at every width, Menu-only scrolled
header (home + /work), CTA click → curtain → /work, menu open + Escape,
reduced-motion static render, console clean; tsc/eslint/build clean; VLM
visual review 9/10 → GOOD.

**Not done**: push + deploy — GitHub PAT and Cloudflare token were deleted
after last session's use (protocol); awaiting fresh credentials.

## 2026-12-25 — v2.1 hero: Poster Depth redesign

**Task**: owner asked for a professional redesign of the hero section; chose
"Poster Depth" direction (of Editorial Split / Refined Cinematic / Poster
Depth), role-only statement, both CTAs, colour portrait, accent on
interaction only.

**Work**:
- `components/app/HomeHero.tsx`: rewritten — two uppercase display rows
  (SELIM / MISHU) with row-mask enter, colour portrait panel behind the
  type, CTA row (fill-wipe pill + ghost underline link), pointer-follow on
  the portrait, scroll scrub where the two name lines slide APART
  (±nameRange) while the portrait drifts down (existing constants).
- `app/globals.css`: hero block replaced — `.hero__stage` (flex, no
  shrink), `.big-name` sized `min(22vw, 38vh, 26em)` (width AND height cap
  so 720px-tall laptops never clip the CTA), `.hero__portrait` 4:5 straight
  crop + grounding shadow + top scrim (letter legibility over the warm
  backdrop), `.hero__cta`, `.link-ghost` (44px+ tap target), mobile block
  updated (21vw lines, 56vw portrait, wrap CTAs). Removed: `.hero__glow`
  focus light, cut-out dissolve masks, old `.hero__name` band.
- `lib/motion-config.ts`: hero comment updated for the apart-slide
  semantics (values unchanged, still from measured research).
- Docs: DESIGN_SYSTEM (type table + interaction catalogue), PROJECT_STATE,
  this worklog.

**Decisions** (with reasons):
- Type IN FRONT of the photo (not behind): first cut had the portrait in
  front and VLM QA showed ~40% of the name illegible (portrait ate LI/ISH);
  flipping z-order keeps every letter readable while preserving depth.
- Straight editorial crop, no arc: the arched panel read "app icon" in two
  QA rounds; the arc stays a curtain/menu gesture.
- Top scrim inside the panel: guarantees white-letter contrast over the
  photo's bright tan backdrop without touching the photo itself.
- Ghost link blue only on hover/focus: owner chose accent-on-interaction.
- Dropped the "Selim M / Mishu" middle initial: SELIM/MISHU = 5+5 letters,
  the symmetric poster staircase needs the match.

**Verification**:
- `tsc --noEmit` pass; `eslint components/app/HomeHero.tsx` clean
  (repo-wide pre-existing lint debt unchanged — 4 errors in other files,
  listed in the 2026-12-24 start report, lint-cleanup task pending).
- `next build` clean, 16 routes.
- Browser QA (headless Chromium + VLM screenshots): desktop 9/10 ship-ready
  after 3 iterations (fixed: CTA below fold via single-line role + stage
  budget; letter legibility via z-order flip; arc removed); mobile 375/320
  no overflow, 30px+ gutter behind MISHU, CTAs tappable.
- 14 viewport widths 320–1920: `scrollWidth == innerWidth` everywhere
  (zero horizontal overflow); MISHU right gutter 26–120px.
- Scroll scrub measured: SELIM −131px / MISHU +131px apart at 350px scroll;
  portrait drifts slower than page (parallax confirmed).
- Reduced-motion emulation: all hero elements static-visible, no gsap
  hidden states; curtain transition CTA → /work and back both clean; zero
  console/page errors.

**Unfinished / next**: owner real-device pass (OLED legibility, parallax
feel), merge branch `redesign/hero-poster-depth`, deploy to Cloudflare
Pages (needs owner approval — production).

## 2026-12-23 — v2.0 build & ship

**Task**: Full portfolio, Dennis-Snellenberg-inspired, owner content.

**Work**:
- Scaffolded Next.js 16 + TS (no Tailwind — hand-written system in globals.css).
- Research digested: every timing in `lib/motion-config.ts` cites the measured
  reference values (curtain .5/.8s, magnetic budgets, cursor lerp ÷12/7/6, etc.).
- Core systems: `lib/transition.ts` (Barba-style curtain on App Router),
  preloader (session-skip), 3-layer cursor + preview strip, magnetic + fill,
  word-mask/fade reveals, Lenis lerp 0.1, menu with arc edge, footer hem scrub,
  marquee, view toggle (rows/columns, 14d persistence).
- Content files: identity (verified socials from mishu.dev), 3 projects
  (owner's own words), 3 draft articles, research areas.
- Images: owner portraits + Intactic brand banner processed to webp
  (`scripts/optimize-images.py`); 9 art-directed placeholder covers generated.

**Verification**:
- `npm run build` clean (16 static routes).
- Headless QA at 1440/768/375 via agent-browser + VLM screenshots: fixed word
  spacing in masks, button-fill geometry (parked-above resting state),
  portrait parallax/centering transform conflicts, page-header padding
  shorthand bug, hamburger focus-color leak, footer CTA contrast on dark,
  clock double-0.6em, mobile name sizing + viewport-scaled parallax.
- Prod smoke: no console errors, transition click-through verified, fonts+images OK.

**Deviation register** (improvements over the reference, kept on purpose):
- `prefers-reduced-motion` support; skip-link + focus-visible styles; session
  preloader skip; view persistence via localStorage instead of cookies;
  mailto form instead of PHP POST; no counter in preloader (2022 parity).

**Unfinished / next**: see PROJECT_STATE.md owner-review items.

## 2026-12-22 — research phase (pre-build, by owner)

Owner-supplied post-mortem of the reference site lives in
`/research/research/` (one level above the repo in the build sandbox);
constants were extracted from there into motion-config.
