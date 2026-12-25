/**
 * motion-config.ts — single source of truth for every timing/ease on the site.
 * All values are ported from the measured reference research
 * (research/engineering/animation-architecture.md §2) — see each comment.
 */
export const M = {
  /** Preloader greeting cycle + curtain exit (research §A 1–3) */
  preloader: {
    beat: 0.15, // word swap beat
    word: { duration: 0.8, ease: 'power4.out', y: -50 },
    exit: { duration: 0.8, ease: 'power4.inOut' },
    hem: { duration: 1.0, ease: 'power3.inOut' },
    minTime: 1.9, // greeting cycle 9×.15 + settle
    maxTime: 4.2, // never hold the curtain longer than this
    onceInHome: { duration: 1.5, ease: 'expo.out', stagger: 0.07 },
    onceInPage: { duration: 1.0, ease: 'expo.out', stagger: 0.05 },
    onceInFromDesktop: '50vh', // elements enter from 50vh below
    onceInFromMobile: '12vh', // research: mobile 10/20vh — softened
  },
  /** Page transition cover/reveal (research §A 4–6) */
  transition: {
    cover: { duration: 0.5, ease: 'power4.in' },
    reveal: { duration: 0.8, ease: 'power3.inOut' },
    hem: { duration: 0.85, ease: 'power3.inOut', delay: 0.15 },
    word: { duration: 0.8, ease: 'power4.out' },
    quick: { cover: 0.32, reveal: 0.5 }, // popstate back/forward
    onceInDelay: 0.12, // intro starts just behind the reveal
    timeout: 7000, // Barba parity safety valve
  },
  /** Magnetic buttons (research: magnetic-buttons.md) */
  magnetic: {
    budget: {
      hamburger: [50, 25],
      nav: [24, 12],
      social: [20, 10],
      cta: [100, 50],
      row: [25, 15],
      pill: [25, 15],
    } as Record<string, [number, number]>,
    chase: { duration: 1.5, ease: 'power4.out' },
    leave: { duration: 1.5, ease: 'elastic.out(1, 0.3)' },
    gate: 540, // px — below this width magnets are off
  },
  /** Button fill wipe + colour flip (research §A 15) */
  fill: {
    enter: { duration: 0.6, ease: 'power2.inOut', from: 76 },
    leave: { duration: 0.6, ease: 'power2.inOut', to: -76 },
    color: 0.3,
    colorLeaveDelay: 0.3,
  },
  /** 3-layer sticky cursor (research: custom-cursor.md) */
  cursor: {
    lerp: { image: 12, btn: 7, label: 6 },
    bigScale: 1.66,
    hoverScale: 1.45,
    pressScale: 0.86,
    resize: 0.4, // size change duration
    gate: 540,
  },
  /** Menu panel choreography (research §A 12–13) */
  menu: {
    panel: { duration: 0.8, ease: 'power4.inOut' }, // cubic-bezier(.7,0,.2,1)
    arc: { duration: 0.85, ease: 'power3.inOut' },
    link: { duration: 0.8, from: 15, delays: [0.1, 0.13, 0.16, 0.19, 0.22] }, // vw
    backdropOpacity: 0.35,
  },
  /** Scroll-driven reveals (research §A 18–19) */
  reveal: {
    words: { duration: 1.0, ease: 'power3.out', stagger: 0.01 },
    fade: { duration: 1.75, ease: 'expo.out', y: '2em' },
  },
  /** Hero parallax — measured px ranges (research §A 9). Poster Depth
   *  full-bleed: the photo fills the hero, so the scrub keeps a small
   *  drift and scales UP (never below 1 — the -3% bleed keeps every
   *  edge covered) while the two name lines slide APART (±nameRange). */
  hero: {
    portraitRange: 60,
    portraitScale: 1.18,
    roleRange: -45,
    nameRange: -337,
    arrowDeg: 90,
  },
  marquee: { duration: 18 },
  clock: { timeZone: 'Asia/Dhaka', tick: 1000 },
} as const;

/** Behavioural breakpoint (research §A 31) */
export const GATE = 540;
