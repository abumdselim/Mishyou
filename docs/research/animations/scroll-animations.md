# Animations — Scroll-Triggered Animations (the ScrollTrigger catalogue)

Every ScrollTrigger the reference registers, with exact params from `index-new.js` and measured behaviour. Desktop/mobile split via `ScrollTrigger.matchMedia` (`(min-width: 721px)` vs `(max-width: 720px)`).

## 1. Global triggers (all pages)

| Trigger | Config | Animation |
|---|---|---|
| Scrolled-state | `start: 'top -30%'` on body/main scroll | toggles `main.scrolled` (onUpdate/onLeaveBack) — hamburger reveal (measured 270px @900) |
| Video autoplay (`.playpauze`) | per video: start `0% 120%`, end `100% -20%` | onEnter/onEnterBack → `video.play()`; onLeave/onLeaveBack → `pause()` |
| Footer hamburger shadow (`.footer-wrap`) | trigger footer, `start: 50% 100%`, `end: 100% 120%`, **scrub 0** | `boxShadow` from `0 0 0 0 rgb(0,0,0)` (pre-arms button shadow as footer enters) |

## 2. Text reveals — `.span-lines.animate` (the Tricks/T.RICKS pattern)

- `initTricksWords` wraps every word: regex → `<span class="span-line"><span class="span-line-inner">word</span></span>`; CSS: `.span-line { inline-flex; overflow: hidden }`.
- GSAP per block: trigger the paragraph, `start: 0% 100%`, `end: 100% 0%`, **toggleActions 'play none none reset'** (replays backwards when scrolled out!), from `y: 100%`, **stagger .01s per word**, **1s power3.out**.
- Used on: home intro paragraph ("…set the new status quo…"), about text blocks, case intro, styleguide samples.
- This is a **word-mask** reveal (per word, not per line despite the class name).

## 3. Fade-ins — `.fade-in.animate`

- Per element: trigger self, start `0% 110%`, toggleActions play/reset, from `y: 2em, opacity: 0`, **1.75s expo.out**.
- Used on work tiles, center CTA buttons, case blocks, about services blocks.

## 4. Footer hem scrub (all pages)

- Trigger `.footer-footer-wrap`, `start 0% 100% → end 100% 100%`, scrub 0: `.footer-rounded-div .rounded-div-wrap` **height → 0** + footer arrow `rotate: 15 → 0` (from).
- Case pages variant (`.footer-case-wrap`): same hem-only.

## 5. Desktop-only (`min-width: 721px`)

| Trigger | Scrub | Animation |
|---|---|---|
| Hero arrow | header `100% 100% → 100% 0%` | arrow `rotate: 0→90°` |
| Footer general | as §4 | hem + arrow |
| About portrait arrow | `.about-image` `15% 100% → 100% 0%` | arrow `rotate 60°` |
| About services bg | `.about-services` `-25% 100% → 100% 100%` | `backgroundColor: #FFFFFF → #E9EAEB` (measured frames confirm mid-scroll blend) on `.about-header, .line-globe, .about-image, .about-services` — a **section-crossing background scrub** |
| Globe | main `100% 100% → 100% 0%` | `.digital-ball .globe` `rotate 90°` |
| Footer case hem | same pattern | height → 0 |

## 6. Mobile-only (`max-width: 720px`)

- Footer hem scrub (same as desktop §4) — everything else desktop-specific drops out. (Note: the reference's matchMedia mobile ceiling is 720 while its behavioural gate is 540 — two different lines for different systems; clone keeps both.)

## 7. Marquee letters — `initScrollLetters` (home)

- Two rolling timelines (name 18s, services text 10s reversed); a container-wide ScrollTrigger flips `timeScale` sign on direction change (`overwrite: true`).
- Clone-and-roll mechanic: originals duplicated, `xPercent ±100`, `repeat: -1`, `onReverseComplete` pushes playhead forward 10 iterations (prevents end-stall).

## 8. Awwwards badge — `.awwwards-badge`

- Badge svg `rotate: -90°` scrubbed across `0% 100% → 100% 0%` (about page awards section).

## 9. What the reference does NOT animate (negative findings)

- No scale/zoom effects on scroll (no "image grows" scrub) — images parallax (translate) and video plays, but never zoom.
- No pinning anywhere (`pin` unused) — the "sections as layers" approach replaces pins.
- No horizontal scroll sections (the name band drifts, but it's a marquee, not scrolljack).
- No counters on scroll, no parallax on text besides the named speed elements.
- Scroll velocity affects nothing except marquee direction (no skew-on-velocity effect).

These negative findings matter: they keep the composited surface small and the feel consistent — resist adding extra scrubs in the clone beyond this catalogue.
