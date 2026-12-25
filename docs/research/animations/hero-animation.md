# Animations — Hero (home header)

The home hero is the densest choreography on the site: preloader handoff + 3 parallax layers + rolling name marquee + scrub effects. All values measured or read from source.

## 1. Structure under animation

```
header.section.home-header.theme-dark   (min-height 115vh, bg #999D9E, overflow hidden)
 ├─ .overlay.personal-image  [data-scroll-speed -3]   portrait column
 ├─ .row > h4 (role)          [data-scroll-speed 1]
 ├─ .big-name .name-h1        [data-scroll-speed 4, direction horizontal]  rolling name
 ├─ .arrow                    (rotates 90° scrubbed, desktop only)
 └─ .hanger pill + "© 2024" label
```

## 2. Entrance (handoff from preloader)

Elements tagged `.once-in` inside the header (role h4, container, overlay image, name rows — 7 on home total) are released by the preloader's final tween: **y 50vh→0, 1.5s, Expo.easeOut, stagger .07** (home variant). Measured: portrait/rows held at 450px during the loader, released 1.2s into the curtain rise, settled ~1.4s later. Mobile: from 10vh instead.

Note the stagger order is DOM order (role text first, portrait column, then name band) — the site reads top-down as it assembles.

## 3. Scroll parallax (measured, home_parallax_map)

| Element | speed | Direction | Measured travel (full page, limit 2747px) |
|---|---|---|---|
| `.overlay.personal-image` | −3 | vertical | 0 → **+306px** (drifts down as you scroll; clamps at its section exit) |
| role h4 block | +1 | vertical | 0 → −45px (clamped early) |
| `.name-h1` (rolling name) | +4 | **horizontal** | 0 → **−337px** leftward (the name band slides sideways as it leaves) |
| hanger pill | — | — | static (only once-in) |

Locomotive semantics: speed 0 = moves with scroll; **+speed = moves with scroll × (1 + speed/10)** (element scrolls faster, appears to slide left/up); **−speed = slower than scroll** (appears to sink). The portrait's −3 is what produces the "photo sinking behind the gray panel" effect; the name's +4 horizontal gives the marquee extra lateral drift as it exits.

## 4. Rolling name marquee — `initScrollLetters`

- The name text is duplicated (clone node placed after original) and the pair tweened `xPercent: -100` on an infinite loop: base duration **18s** per wrap (`.big-name .name-wrap`), plus a secondary `rollingText02` at **10s** (services strip, reversed).
- Direction couples to scroll: a ScrollTrigger on the container watches `self.direction`; on flip it inverts `timeScale` (with `overwrite: true`) — **scrolling up plays the marquee backwards**.
- Scroll velocity does NOT scale marquee speed on the reference (only direction flips) — the current astro-portfolio's velocity-coupled timeScale is an intentional enhancement (keep, but it deviates from reference — flagged in comparisons/).
- Resize handling re-positions clones preserving playhead time (the roll helper records totalTime, re-places clones, restores).

## 5. Scrub effects (desktop, GSAP matchMedia `(min-width: 721px)`)

- Header arrow: `rotate 0→90°`, scrub, trigger header `start 100% 100%` → `end 100% 0%` — arrow turns from ↘ to → as the header exits.
- The gray hero panel has no scrub on its own background — the panel simply scrolls away.

## 6. Mobile differences

- Name band bottom `calc(var(--vh)*33)`, once-in from 10vh, marquee same mechanism (Speed unchanged), arrow rotation still active (it's CSS-compat), portrait parallax: Locomotive smooth is off (≤540 also parallax still applied? — parallax transforms still run in non-smooth mode, but with lighter feel; verified Locomotive v4 keeps data-scroll transforms in native mode).

## 7. Rules for the clone

1. Keep 115vh gray `#999D9E` panel, portrait absolutely centered, `.once-in` release at 50vh/1.5s/Expo/stagger .07.
2. Parallax speeds: portrait −3, role +1, name +4 horizontal — apply with Lenis + ScrollTrigger scrub equivalents (Lenis has no data-scroll; implement via ScrollTrigger scrub 1-element tweens with the measured travel distances as ranges: portrait y 0→306, role y 0→−45, name x 0→−337 per full-page progress, clamped to header inview).
3. Marquee: clone-and-xPercent infinite roll 18s, direction flip on scroll direction change; keep the current velocity enhancement OFF if strict reference parity is wanted (decision point in roadmap).
4. Arrow 90° scrub desktop-only.
