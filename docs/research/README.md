# Research — measured post-mortem of the reference site

The owner's research on dennissnellenberg.com (the design reference behind
this portfolio). Every timing, easing curve, lerp divisor, strength budget,
breakpoint and layout ratio in this folder is **measured** (captured CSS/JS +
headless runtime sampling at 1440/768/375), not guessed. `MASTER-RESEARCH-REPORT.md`
is the synthesis; `engineering/evidence/` holds the raw samples.

## How this folder binds the build

1. `lib/motion-config.ts` is the port of the constants table
   (`engineering/animation-architecture.md` §2). Every new motion number must
   land there with a research citation comment — never hard-code in components.
2. Responsive gates are binding: behavioural gate **540px** (magnetic/cursor off,
   once-in 10vh, hem 5vh), GSAP desktop-effect split **721px**, smooth-scroll off
   at **1024px** (native touch below).
3. Layout rhythm stays viewport-proportional (`clamp(5em,21vh,12em)` etc.) —
   never fixed px paddings; work-row columns stay **44/20/22/14**.
4. No interaction outside the research catalogue
   (`comparisons/implementation-gaps.md` "standing rules").
5. Owner-directed deviations (documented in code comments + PROJECT_STATE):
   Poster-Depth full-bleed hero architecture, menu-only scrolled header,
   brighter label opacity, once-in mobile 12vh.

## Not included here

`screenshots/` (14 PNGs) and `recordings/` (2 webm, ~7.7MB) live in the
owner's `research-folder.zip` — excluded from git to keep the repo light.
Ask the owner for the zip if a visual comparison is needed.
