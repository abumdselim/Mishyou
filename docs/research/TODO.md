# TODO — research-to-build checklist

Legend: ☐ open · ✔ done (this research phase). Build-phase items mirror IMPLEMENTATION-ROADMAP.md phases.

## Research phase (COMPLETE ✔)
- ✔ Capture all 19 reference pages raw (HTML/CSS/JS/sitemap/robots)
- ✔ Library + version identification with hard evidence (PHP/Kirby, jQuery 3.5.1, GSAP 3.9.1, Barba 2.10.3, Locomotive v4, lazyload 17, js-cookie 2.2, Neue Montreal)
- ✔ Full static inventory of 19 pages (data-scroll-speed/strength/once-in/span-lines/magnetic counts)
- ✔ Runtime measurement pass 1: preloader (3 viewports), transition home→work, cursor lerp, menu, FPS/CLS
- ✔ Runtime pass 2 (fixed probes): menu navX curve, magnetic rise + elastic return, row hover shift/dim
- ✔ Runtime pass 3: scrolled threshold (270px), hamburger reveal, parallax inventory
- ✔ Runtime pass 4: full parallax maps (home/work/case/about), once-in decay curve, about bg scrub
- ✔ Responsive screenshots 1440/768/375 (verified non-blank, distinct)
- ✔ Screen recordings (desktop flow + mobile flow)
- ✔ Verified web research: awards (SOTD 2022-04-04 + Dev Award), no official GitHub/YouTube sources, library docs, font licensing
- ✔ Current codebase gap analysis (visual/animation/implementation)
- ✔ Stack evaluation A/B/C → decision: keep Astro + TS + GSAP + Lenis
- ✔ Evidence register with claim→source mapping + honest gaps (§E)
- ✔ All research docs written (19 files + 4 top-level)
- ✔ Push to GitHub + zip to download

## Build phase (next — do not start before owner reviews research)
- ☐ Phase 0: motion-config constants + parity_check harness
- ☐ Phase 1: transition character + once-in drama + curtain word
- ☐ Phase 2: magnetic budgets/elastic + 3-layer cursor + preview strip
- ☐ Phase 3: no-navbar architecture + hamburger reveal + menu arc/stagger
- ☐ Phase 4: hero parallax ranges + marquee parity + reversible reveals
- ☐ Phase 5: rows/filters/about-scrub/contact numbering/case scrubs/footer clock
- ☐ Phase 6: type scale + h5-label pattern + tiered borders + 540 gates
- ☐ Phase 7: close §B unknowns (wheel latency, mobile menu-transition, ultrawide, iOS) + full parity re-run
- ☐ Owner sign-off checkpoints after Phases 1, 2, 3 (feel-critical)

## Decision queue (owner calls, defaults in parentheses)
- ☐ Preloader counter: remove for parity (default: remove)
- ☐ Marquee velocity coupling: keep enhancement or strict 18s flip-only (default: strict parity, revisit after Phase 4 demo)
- ☐ Inline desktop nav: remove entirely (default: remove — matches reference)
- ☐ Contact form async submit: keep (default: keep — clone improvement)
