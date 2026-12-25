'use client';
/**
 * interactions.ts — page-scoped interaction bindings that re-run after every
 * route change (the reference re-binds everything per Barba container).
 *
 *  - magnetic buttons  (data-magnetic + data-magnetic-label)
 *  - button fill wipe  (data-fill + .btn-fill child)
 */
import { gsap, ScrollTrigger } from './gsap';
import { M } from './motion-config';

type Cleanup = () => void;

export function initMagnetic(root: HTMLElement): Cleanup {
  if (typeof window === 'undefined') return () => {};
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const magnets = Array.from(root.querySelectorAll<HTMLElement>('[data-magnetic]'));

  if (!canHover || reduced || window.innerWidth <= M.magnetic.gate) {
    return () => {};
  }

  const cleanups: Cleanup[] = [];

  magnets.forEach((el) => {
    const key = el.dataset.magnetic ?? 'social';
    const [strength, strengthText] = M.magnetic.budget[key] ?? [20, 10];
    const label = (el.querySelector('[data-magnetic-label]') ?? el) as HTMLElement;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const relX = (e.clientX - r.left) / r.width - 0.5;
      const relY = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, {
        x: relX * strength,
        y: relY * strength,
        rotate: 0.001,
        duration: M.magnetic.chase.duration,
        ease: M.magnetic.chase.ease,
      });
      if (label !== el) {
        gsap.to(label, {
          x: relX * strengthText,
          y: relY * strengthText,
          duration: M.magnetic.chase.duration,
          ease: M.magnetic.chase.ease,
        });
      }
    };
    const onLeave = () => {
      gsap.to([el, label], {
        x: 0,
        y: 0,
        duration: M.magnetic.leave.duration,
        ease: M.magnetic.leave.ease,
      });
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf([el, label]);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export function initFill(root: HTMLElement): Cleanup {
  if (typeof window === 'undefined') return () => {};
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buttons = Array.from(root.querySelectorAll<HTMLElement>('[data-fill]'));

  if (!canHover || reduced) return () => {};

  const cleanups: Cleanup[] = [];

  buttons.forEach((btn) => {
    const fill = btn.querySelector<HTMLElement>('.btn-fill');
    const label = btn.querySelector<HTMLElement>("[data-magnetic-label]"); // kept for cleanup targeting
    if (!fill) return;

    /**
     * Two fill geometries (reference: circle slides through the centre):
     *  - wipe (pill): circle 150%×200%, anchored at centre via CSS
     *    translate(-50%,-50%). Fully-below = yPercent +25, centre = -50,
     *    fully-above = -125 (percent of the fill's own height).
     *  - rise (circle CTA / icon buttons): inset 0 circle; below = +100,
     *    covering = 0, above = -100.
     */
    const isRise = btn.classList.contains('btn-circle') || btn.classList.contains('social-icon');
    const covering = isRise ? 0 : -50;
    const below = isRise ? 100 : 25;
    const above = isRise ? -100 : -125;

    gsap.set(fill, { yPercent: above });

    const onEnter = () => {
      gsap.fromTo(
        fill,
        { yPercent: below },
        { yPercent: covering, duration: M.fill.enter.duration, ease: M.fill.enter.ease },
      );
    };
    const onLeave = () => {
      gsap.to(fill, { yPercent: above, duration: M.fill.leave.duration, ease: M.fill.leave.ease });
    };
    btn.addEventListener('mouseenter', onEnter);
    btn.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      btn.removeEventListener('mouseenter', onEnter);
      btn.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf([fill, label].filter(Boolean));
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/** Kill every ScrollTrigger owned by the page — Barba parity (research §A 6). */
export function killTriggers() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
}
