'use client';
/**
 * lenis.ts — single smooth-scroll instance for the session.
 * Reference: Locomotive lerp 0.1, native on touch (research §A 7).
 *
 * Binding gate (research design/responsive-behaviour.md): smooth scroll is
 * OFF at ≤1024px — the reference's Locomotive tablet breakpoint. Below the
 * gate the page scrolls natively while scroll-driven transforms (parallax,
 * reveals, scrubs) stay active, exactly like Locomotive's non-smooth mode.
 */
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;
let rafBound = false;
let resizeBound = false;

/** px — research tablet breakpoint (binding; see header comment). */
const SMOOTH_GATE = 1024;

const raf = (time: number) => {
  lenis?.raf(time);
};

const bindRaf = () => {
  if (!rafBound) {
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    rafBound = true;
  }
};

const unbindRaf = () => {
  if (rafBound) {
    gsap.ticker.remove(raf);
    rafBound = false;
  }
};

/** Crossing the gate re-evaluates smoothing; ScrollTrigger keeps working off
 *  native scroll either way (it listens to window scroll by default). */
const onResize = () => {
  const below = window.innerWidth <= SMOOTH_GATE;
  if (below && lenis) {
    lenis.destroy();
    lenis = null;
    unbindRaf();
  } else if (!below && !lenis) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) create();
  }
};

function create(): Lenis {
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    // syncTouch stays false → native scrolling on touch, exactly like the reference
  });

  lenis.on('scroll', ScrollTrigger.update);
  bindRaf();
  return lenis;
}

export function initLenis(): Lenis | null {
  if (lenis) return lenis;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return null; // native scroll, no smoothing
  if (window.innerWidth <= SMOOTH_GATE) return null; // research tablet gate

  if (!resizeBound) {
    window.addEventListener('resize', onResize, { passive: true });
    resizeBound = true;
  }
  return create();
}

export function getLenis(): Lenis | null {
  return lenis;
}

/** Jump to top without animation — used on route change before the reveal. */
export function scrollToTopImmediate() {
  window.scrollTo(0, 0);
  lenis?.scrollTo(0, { immediate: true, force: true });
}

export function stopScroll() {
  lenis?.stop();
}

export function startScroll() {
  lenis?.start();
}
