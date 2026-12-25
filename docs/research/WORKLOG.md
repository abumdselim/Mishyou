# WORKLOG — research phase

## 2026-12-22 — Full post-mortem research session (this session)

**Goal**: measured post-mortem of dennissnellenberg.com — every page, every interaction, every parameter — before any development.

**Work done**
1. **Raw capture**: all 19 pages (home, work, 11 cases, about, contact, success, archive, 404, styleguide) + robots/sitemap + all CSS (style-new 76KB, styleguide 28KB, components, normalize, locomotive) + custom JS (index-new.js 36.8KB, unminified) + locomotive source.
2. **Static analysis**: library versions from CDN tags; breakpoint census (12 breakpoints, gates 540/721/1024); easing census (6 CSS beziers with counts, full GSAP ease list); duration census; token extraction (colours/type/motion/spacing); magnetic strength map from DOM (50/25, 24/12, 20/10, 100/50, 25/15); per-page interaction counts (19 pages).
3. **Runtime measurement (Playwright + Chromium 143)**, 4 passes + 2 diagnostics:
   - Pass 1 (1440/1920/768/375): preloader word timeline + curtain + once-in (3 viewports), transition home→work, cursor lerp samples, FPS 59.8/CLS 0, introspection (gsap 3.9.1, barba 2.10.3, jQuery 3.5.1 globals + fonts).
   - Diagnosis: hamburger 0×0 until scrolled (scale(0) discovered); CDP wheel doesn't reach Locomotive headless.
   - Pass 2 (fixed probes): menu navX 623→0 curve + link stagger, magnetic rise + elastic return (crossings 49/283/516/749ms), work-row hover ±11.52px + dim .33.
   - Pass 3: scrolled threshold 270px (top −30%), parallax inventory.
   - Pass 4: full parallax maps home/work/case/about (portrait +306px, name −337px horizontal, section-layer architecture confirmed), once-in decay on /work, about bg scrub.
4. **Web research (subagent, URL-verified)**: SOTD Apr 4 2022 (7.35) + Developer Award (7.47); **no official GitHub technique repos**; **no official YouTube channel** (popular "his tutorial" claims are third-party); Locomotive v4 defaults (lerp .1, smooth off tablet/phone); Barba sync semantics; Neue Montreal licensing → Instrument Sans/Inter/Switzer substitutes; Kirby identity.
5. **Codebase gap analysis**: current astro-portfolio (Astro 5.18 + TS + GSAP 3.13 + Lenis 1.3, live at test.mishu.dev) read against measurements → visual/animation/implementation gap docs with file-level change lists.
6. **Stack evaluation** (owner-mandated 3-way): Vanilla TS+GSAP+Barba vs Astro+TS+GSAP vs Next.js+TS+GSAP → **Astro kept** (architecture-class match with reference; measured feel is stack-agnostic constants; ClientRouter already proves Barba-sync equivalent; least JS).
7. **Writing**: 19 research docs + MASTER-RESEARCH-REPORT (answers to the 4 questions) + IMPLEMENTATION-ROADMAP (7 phases) + TODO + this worklog + evidence JSONs (6 files) + screenshots (14) + recordings (2 webm) packaged under `research/`.

**Key surprises (vs popular assumptions)**
- The reference is NOT TypeScript/React/Next — it's PHP/Kirby + jQuery + GSAP 3.9 (2022 stack).
- No preloader percentage counter exists (counter patterns seen in clones are inventions).
- Smooth scroll is **off** on tablet/phone (Locomotive defaults) — the "butter" is desktop-only.
- Magnetic/once-in/curtains branch at a hard **540px** gate, not 720/768.
- Marquee does not scale with scroll velocity (only direction flips).
- Word reveals **replay backwards** on scroll-up (toggleActions reset) — most clones miss this.

**Honest unknowns left** (§B of master report): real-wheel latency feel, ≤540 menu-during-transition, iOS specifics, ultrawide name overflow, preview-bounce curve magnitude, form POST round-trip.

**Artifacts**: `research/` (this folder), raw measurement JSON in `engineering/evidence/`, screenshots/recordings inside research/, sandbox scripts in `scripts/` (static_inventory.py, runtime_measure{,2,3,4}.py, wheel_diag.py).
