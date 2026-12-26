# PROJECT OVERVIEW

**Owner**: Selim M Mishu — Developer & Founder (Chattogram, Bangladesh · GMT+6)
**Product**: personal portfolio at mishu.dev
**Status**: v1.0 shipped — pushed to GitHub (abumdselim/Mishyou) and deployed to Cloudflare.

## Goal

A premium portfolio with the "feel" of dennissnellenberg.com — dark curtain page
transitions, three-layer sticky cursor, magnetic buttons, smooth lerped scroll,
word-mask reveals — but Mishu's own identity, content and imagery, plus the
owner-requested sections: hero → intro (no "About me" heading) → Works →
Writings → Researches & Collaborations → socials (icon-only) → simple footer.

## How it was built

1. Research: the owner supplied a full measured post-mortem of the reference
   (timings, easing curves, lerp constants, layout geometry). Every motion
   constant in `lib/motion-config.ts` cites that research.
2. Stack: Next.js 16 static export + GSAP 3 + Lenis. The reference is a
   PHP/Kirby + Barba site; the Barba sync:true curtain semantics were re-built
   on the App Router with a link-interception transition controller
   (`lib/transition.ts`).
3. Content: owner-provided identity (socials, email, Intactic domain, four
   flagship projects — Intactic, Ongko, Ainangon, Standby.im — real portraits,
   Intactic brand banner). Article copy is
   an owner-review draft (see PROJECT_STATE).

## Source of truth

- Design tokens: `app/globals.css` (top of file)
- Motion constants: `lib/motion-config.ts`
- Identity/content: `content/*.ts`
