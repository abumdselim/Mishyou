#!/usr/bin/env python3
"""v3.1 hero batch — owner request (2026-12-26 screenshot):

1. Display name is ONE line on mobile and PC ("Selim M Mishu"), bold —
   replaces the two-line staircase (line-1 left / line-2 right).
2. "Available for new projects" status tag removed from the hero
   (component + CSS + keyframes, no dead code).
3. The portrait sits a bit higher on every device.

The apart-slide scroll animation (±nameRange) loses its meaning with a
single line — removed from the component and from motion-config.
"""
import re

# ---------- HomeHero.tsx ----------------------------------------------------
p = 'components/app/HomeHero.tsx'
s = open(p).read()

s = s.replace(
    """ * the two giant display lines ("SELIM M" flush left, "MISHU" flush
 * right — the owner's full display name) cross the poster IN FRONT.
 * The role line sits at the bottom as the single quiet caption, right
 * above the CTA row (owner request: no location line).""",
    """ * the owner's full display name crosses the poster IN FRONT as one
 * bold line (owner request 2026-12-26: one line on mobile and PC).
 * The role line sits at the bottom as the single quiet caption, right
 * above the CTA row (owner request: no location line, no status tag).""")
s = s.replace(
    """ *   scroll : the photo scales UP to 1.18 and drifts gently down (edge-safe:
 *            the layer carries a -3% bleed and the square never fills the
 *            viewport, so no edge ever shows) while the two name lines slide
 *            APART ("SELIM M" left, "MISHU" right) so the gap widens as you
 *            scroll; the arrow turns.""",
    """ *   scroll : the photo scales UP to 1.18 and drifts gently down (edge-safe:
 *            the layer carries a -3% bleed and the square never fills the
 *            viewport, so no edge ever shows) and rides a little higher on
 *            every device (owner request); the arrow turns.""")

# one bold line instead of the staircase
s = s.replace(
    """          <span className="row-mask" data-hero-line-1>
            <span
              className="row"
              ref={(el) => {
                rowRefs.current[0] = el;
              }}
            >
              Selim M
            </span>
          </span>
          <span className="row-mask row-mask--2" data-hero-line-2>
            <span
              className="row"
              ref={(el) => {
                rowRefs.current[1] = el;
              }}
            >
              Mishu
            </span>
          </span>""",
    """          <span className="row-mask" data-hero-line-1>
            <span
              className="row"
              ref={(el) => {
                rowRefs.current[0] = el;
              }}
            >
              Selim M Mishu
            </span>
          </span>""")

# the apart-slide scrub has no meaning on a single line — remove it
s = s.replace(
    """      // name lines slide APART — the gap widens as you scroll
      gsap.fromTo(
        '[data-hero-line-1]',
        { x: 0 },
        {
          x: M.hero.nameRange * k,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      gsap.fromTo(
        '[data-hero-line-2]',
        { x: 0 },
        {
          x: -M.hero.nameRange * k,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      // arrow rotates 90° on scrub""",
    """      // arrow rotates 90° on scrub""")

# remove the status tag (owner: hero must not carry it)
s = s.replace(
    """        <div className="hero__role" data-hero-role data-hero-fade>
          <p className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            Available for new projects
          </p>
          <h1 className="h4">""",
    """        <div className="hero__role" data-hero-role data-hero-fade>
          <h1 className="h4">""")
assert 'hero__status' not in s and 'Selim M Mishu' in s and 'nameRange' not in s
open(p, 'w').write(s)
print('HomeHero ok')

# ---------- motion-config.ts --------------------------------------------------
p = 'lib/motion-config.ts'
s = open(p).read()
s = s.replace(
    """   *  edge covered) while the two name lines slide APART (±nameRange). */
  hero: {
    portraitRange: 60,
    portraitScale: 1.18,
    roleRange: -45,
    nameRange: -337,
    arrowDeg: 90,
  },""",
    """   *  edge covered); the display name stays put (owner: one bold line,
   *  no slide-apart on a single row). */
  hero: {
    portraitRange: 60,
    portraitScale: 1.18,
    roleRange: -45,
    arrowDeg: 90,
  },""")
assert 'nameRange' not in s
open(p, 'w').write(s)
print('motion-config ok')

# ---------- globals.css -------------------------------------------------------
p = 'app/globals.css'
s = open(p).read()

# status tag styles + pulse keyframes: all dead now
s = s.replace("""
.hero__status {
  display: flex;
  align-items: center;
  gap: 0.6em;
  margin-bottom: 0.85em;
  font-size: 0.78em;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(235, 236, 240, 0.72);
}

.hero__status-dot {
  flex: none;
  width: 0.55em;
  height: 0.55em;
  border-radius: 50%;
  background: var(--color-blue);
  animation: status-pulse 2.6s ease-out infinite;
}

@keyframes status-pulse {
  0% { box-shadow: 0 0 0 0 rgba(69, 92, 233, 0.5); }
  70%, 100% { box-shadow: 0 0 0 0.5em rgba(69, 92, 233, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .hero__status-dot { animation: none; }
}
""", '\n')
assert 'status-pulse' not in s

# big-name: one bold line sized to fit 320 → 1920 (uppercase full name
# measures ~8.4em wide; 9.7vw leaves slack at every pad cap)
s = s.replace(
    """/* "SELIM M" flush left, "MISHU" flush right — the staircase the portrait
   bridges (owner: the display name is the full "Selim M Mishu").
   The type sits IN FRONT of the photo: every letter stays readable while
   the layering keeps the poster depth (reference DNA: name over portrait). */
.big-name {
  display: flex;
  flex-direction: column;
  gap: clamp(0.75rem, 2vh, 2rem);
  padding-inline: var(--container-pad);""",
    """/* One bold display line — the owner's full "Selim M Mishu" on a single
   row on mobile and PC (owner request 2026-12-26). The type sits IN FRONT
   of the photo: every letter stays readable while the layering keeps the
   poster depth (reference DNA: name over portrait). Sized to fill the
   container without ever wrapping: the uppercase name is ~8.4em wide, so
   9.7vw keeps 320px (pad 8vw) through 1920px (pad 7.5rem cap) on one line
   — playwright-measured scrollWidth < clientWidth at every breakpoint. */
.big-name {
  padding-inline: var(--container-pad);""")
s = s.replace(
    """  /* sized by width AND height so a 720px-tall laptop never clips the
     second line or pushes the role/CTA block below the fold — and low
     enough that the portrait's face stays clear above the letters */
  font-size: min(19vw, 23vh, 22em);
  line-height: 0.84;
  font-weight: 500;""",
    """  /* height-capped so a 720px-tall laptop never pushes the role/CTA block
     below the fold — and low enough that the portrait's face stays clear
     above the letters */
  font-size: min(9.7vw, 21vh);
  line-height: 0.84;
  font-weight: 700;""")

# the second mask's right alignment is gone with the staircase
s = s.replace("""
.big-name .row-mask--2 {
  align-self: flex-end;
}
""", '\n')
assert 'row-mask--2' not in s

# desktop portrait rides higher
s = s.replace(
    """  /* landscape screens: lift the medallion so the eyes/glasses clear the
     first display line (measured 1280×720 → 1920×1080); the shirt stays
     behind the letters — the poster's depth cue survives */
  transform: translateY(-3vh);""",
    """  /* landscape screens: lift the medallion so the eyes/glasses clear the
     display line (measured 1280×720 → 1920×1080) — owner 2026-12-26 wants
     the photo a touch higher still; the shirt stays behind the letters —
     the poster's depth cue survives */
  transform: translateY(-6vh);""")

# ≤720px block: one-line sizing is inherited from the base rule now
s = s.replace(
    """  .big-name {
    /* 19vw: "SELIM M" + word-spacing needs guaranteed slack at 320–430
       (21vw measured 1–2px — one fallback-font rounding from shaving M) */
    font-size: 19vw;
    gap: clamp(0.5rem, 1.5vh, 1.25rem);
  }

  .hero__portrait-frame {
    /* phones are portrait: the face already clears the type with room —
       keep the medallion optically centred, no lift */
    transform: none;
  }""",
    """  .hero__portrait-frame {
    /* phones: owner 2026-12-26 — the photo rides a little higher */
    transform: translateY(-4vh);
  }""")

# short-viewport block: the display cap follows the new one-line width
s = s.replace(
    """@media (max-height: 560px) {
  .big-name {
    font-size: min(19vw, 16vh);
  }""",
    """@media (max-height: 560px) {
  .big-name {
    font-size: min(9.7vw, 16vh);
  }""")
s = s.replace(
    """overrides so it wins on narrow short screens as well (mobile
   `transform: none` and `19vw` are same-specificity). */""",
    """overrides so it wins on narrow short screens as well (the mobile
   lift and the one-line type cap are same-specificity). */""")
assert '19vw' not in s
open(p, 'w').write(s)
print('css ok')
