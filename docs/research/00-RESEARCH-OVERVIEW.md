# 00 — Research Overview

**Subject**: Engineering post-mortem of https://dennissnellenberg.com/ (the 2022 award-winning edition still live in 2026) — design language, motion system and micro-interactions only.
**Purpose**: Provide every development decision for the clone with *measured* facts, not guesses. No text content, project data, imagery or fonts are copied from the reference; only behaviour and geometry are documented.
**Method**: raw HTML/CSS/JS capture of all 19 live pages → static analysis → headless-browser runtime measurement (Playwright + Chromium, 1920/1440/768/375 viewports, 16–30 ms sampling) → verified web research (awards, library docs, font licensing). Every number in these documents traces to a captured file or a recorded sample series in `engineering/evidence/`.

## The four questions this research must answer (per project owner)

1. **Which interactions are reliably identified?** → `MASTER-RESEARCH-REPORT.md` §A + full catalog in `animations/` and `interactions/`
2. **Which behaviours are still not fully understood?** → `MASTER-RESEARCH-REPORT.md` §B (each with confidence level + what's needed to close the gap)
3. **Which stack best reproduces the experience and why?** → `engineering/stack-evaluation.md` + `MASTER-RESEARCH-REPORT.md` §C
4. **What exactly must change in the current astro-portfolio to approach the reference?** → `comparisons/implementation-gaps.md` + `IMPLEMENTATION-ROADMAP.md`

**Rule observed throughout**: anything not directly measured or read from the reference's own code is labelled `UNMEASURED`, `APPROXIMATE` or `HYPOTHESIS`. Nothing is presented as a reference property without evidence.

## Folder map

| Path | Contents |
|---|---|
| `reference/` | Original-site analysis (architecture, tech, evidence register) |
| `design/` | Typography, layout geometry, colour/spacing, responsive behaviour |
| `animations/` | Preloader, hero, smooth scrolling, navigation, page transitions, scroll animations — with measured timings/easings |
| `interactions/` | Custom cursor, magnetic buttons, project hover, remaining micro-interactions |
| `comparisons/` | Current astro-portfolio vs reference: visual, animation and implementation gaps |
| `engineering/` | Stack evaluation, animation architecture, performance strategy, raw `evidence/` JSON + reference JS |
| `screenshots/` | Verified viewport captures (1440 desktop, 768 tablet, 375 mobile) |
| `recordings/` | Screen recordings of preloader/scroll/menu/transition flows |
| `MASTER-RESEARCH-REPORT.md` | Synthesis + answers to the 4 questions |
| `IMPLEMENTATION-ROADMAP.md` | Phased, evidence-linked build plan |
| `TODO.md` / `WORKLOG.md` | Checklist + dated research log |

## Key measured constants (quick reference)

| Property | Value | Source |
|---|---|---|
| Smooth scroll | Locomotive v4, `lerp 0.1`, disabled on tablet/smartphone | loco source + live instance |
| Section scroll | each `data-scroll-section` translated separately | runtime frames |
| Hero name parallax | `data-scroll-speed 4` horizontal, 0 → −337px @ 2747px page | parallax map |
| Curtain cover / reveal | 0.5s `Power4.easeIn` / 0.8s `Power3.easeInOut` | index-new.js + measured curve |
| Preloader beat | greeting words ~150ms apart, curtain 0.8s, once-in 1.5s `Expo.easeOut` stagger 0.07 | measured samples |
| Magnetic strengths | Menu 50/25 · nav 24/12 · socials 20/10 · footer CTA 100/50 · rows 25/15 (`btn`/`btn-text`) | DOM attributes |
| Magnetic return | `Elastic.easeOut`, 1.5s | index-new.js + measured crossings |
| Cursor lerp | image ÷12 · button ÷7 · label ÷6 per 16ms tick | index-new.js line-level |
| Hamburger reveal | hidden at top (`scale(0)`), `main.scrolled` ≥270px (30vh) → `scale(1)` `.4s cubic-bezier(.34,1.5,.64,1)` | measured threshold + CSS |
| Menu panel | slides from `translate(100%+6vw)`, `.8s cubic-bezier(.7,0,.2,1)`; links `translate(15vw)` → 0, delays .1/.13/.16/.19s | CSS + measured navX curve |
| Type | Neue Montreal 300/450/800 self-hosted as 'Dennis Sans'; body clamp(16px,1.2vw,19px); h1 max(9em,15vw) | styleguide.css + fonts API |
| Colours | `#1C1D20` `#141517` `#FFF` `#455CE9` `#334BD3` `#999D9E` `#E9EAEB` + border alphas | styleguide.css |
| Viewport breakpoints | 1200 / 1024 / 1000 / 900 / 840 / 720 / 620 / 540 / 460 / 450 / 390 / 380 (mobile gate = 540) | CSS census |
| GSAP stack | gsap 3.9.1 + ScrollTrigger 3.9.1, jQuery 3.5.1, Barba 2.10.3 | CDN tags + live globals |
