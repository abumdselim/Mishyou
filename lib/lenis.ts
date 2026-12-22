'use client';
/**
 * lenis.ts — single smooth-scroll instance for the session.
 * Reference: Locomotive lerp 0.1, native on touch (research §A 7).
 */
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;
let rafBound = false;

const raf = (time: number) => {
  lenis?.raf(time);
};

export function initLenis(): Lenis | null {
  if (lenis) return lenis;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return null; // native scroll, no smoothing

  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    // syncTouch stays false → native scrolling on touch, exactly like the reference
  });

  lenis.on('scroll', ScrollTrigger.update);
  if (!rafBound) {
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    rafBound = true;
  }
  return lenis;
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
