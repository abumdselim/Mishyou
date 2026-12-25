# Interactions — Magnetic Buttons

Fully measured: displacement formula, per-element strengths, chase/return curves.

## 1. Mechanic (from index-new.js `initMagneticButtons`, verified live)

```
strength      = el.dataset.strength       // button displacement budget (px)
strengthText  = el.dataset.strengthText   // inner label displacement budget

// on mousemove:
relX = (mouseX − rect.left)/width − 0.5          // −0.5…0.5 across the button
relY = (mouseY − rect.top)/height − 0.5
gsap.to(btn,  { x: relX * strength,     y: relY * strength,     rotate: 0.001,
                duration: 1.5, ease: Power4.easeOut })
gsap.to(text, { x: relX * strengthText, y: relY * strengthText, … })   // label lags at ~½

// on mouseleave:
gsap.to([btn, text], { x: 0, y: 0, duration: 1.5, ease: Elastic.easeOut })
```

Verified live: corner probe gave btn (−4.78, 1.03) / text (−2.39, 0.52) — exact ½ ratio; elastic return measured with overshoot −0.28px at 132ms and zero-crossings at 49/283/516/749ms → Elastic.easeOut, ~1.5s settle, period ≈0.46s.

**Key subtlety**: the tween duration (1.5s) + ease means every mousemove *retargets* an in-flight tween — the button continuously chases the pointer with an exponential power4.out approach, then snaps home elastically. This "always mid-tween" chase is what reads as liquid; a linear binding (x = relX * strength directly) would feel stiff.

## 2. Measured strength map (DOM attributes, all 19 pages)

| Element | `data-strength` | `data-strength-text` |
|---|---|---|
| Hamburger "Menu" | **50** | **25** |
| Menu nav links (Home/Work/About/Contact) | 24 | 12 |
| Socials (Awwwards/Instagram/Twitter) + footer socials | 20 | 10 |
| Footer CTA circle "Get in touch" | **100** | **50** |
| Work rows / archive rows / next-case | 25 | 15 |
| Filter pills (toggle) | 25 | 15 (work page ×8) |
| Case-page CTA | 100 | 50 |
| Styleguide samples | 17–28 various | ~½ |

Per-page counts: home 23 magnets, work 27, contact 25, cases ~20, styleguide 28.

Gating: **only > 540px** (`if(window.innerWidth > 540)` in JS; measured at 375 — zero displacement).

## 3. Companion fill + colour flip (`.btn-click.magnetic` hover)

| Effect | Params |
|---|---|
| `.btn-fill` circle slide-in | startAt y 76% → 0%, **.6s Power2.easeInOut** (leave: y → −76%) |
| Label colour | `#1C1D20 → #FFFFFF` **.3s Power3.easeIn** (leave: reverse with **delay .3**) |
| Fill background | `background-color .25s ease-in-out` (allows blue→white on white hovers) |

The fill is a 150%×200% circle resting above the button (−76%) that slides down through the center on enter and exits through the top on leave — a circular wipe, not a fade.

## 4. Rules for the clone

1. Adopt the **data-attribute budget** model (strength in px, text ½) rather than a single 0.35 multiplier — the hierarchy (100 CTA > 50 hamburger > 24 nav > 20 socials) is part of the feel.
2. quickTo (current clone) approximates the chase but **loses the 1.5s Elastic return** — add explicit leave tween `Elastic.easeOut 1.5` (or gsap.to on leave alongside quickTo) to match.
3. Fill = circle 150%×200% slide (not scale), colour flip .3s with .3 delay on leave.
4. Disable ≤540px and on touch; keep GPU hints (`rotate 0.001deg`, will-change).
5. Buttons that are links vs pills share the same magnetic wrapper — one implementation, strength varies by usage.
