'use client';
/**
 * reveals.ts — scroll-driven text and media reveals.
 *
 *  - data-reveal="words" → per-word mask, y 110%, 1s power3.out, stagger .01,
 *    fully reversible (re-arms when you scroll back) — research §A 18.
 *  - data-reveal="fade"  → y 2em + opacity, 1.75s expo.out — research §A 19.
 *
 * Splitting happens in useLayoutEffect (before paint, no flash, no CLS).
 */
import { gsap, ScrollTrigger } from './gsap';
import { M } from './motion-config';

export function initReveals(root: HTMLElement) {
  const ctx = gsap.context(() => {
    // ---- word masks -------------------------------------------------------
    root.querySelectorAll<HTMLElement>('[data-reveal="words"]').forEach((el) => {
      const text = el.textContent ?? '';
      if (!text.trim()) return;
      const words = text.split(/\s+/).filter(Boolean);
      el.textContent = '';
      el.setAttribute('aria-label', text);
      words.forEach((w, i) => {
        const mask = document.createElement('span');
        mask.className = 'word-mask';
        mask.setAttribute('aria-hidden', 'true');
        const inner = document.createElement('span');
        inner.className = 'word';
        inner.textContent = w;
        mask.appendChild(inner);
        el.appendChild(mask);
        // real space text-nodes keep natural word spacing & wrapping
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
      gsap.fromTo(
        el.querySelectorAll('.word'),
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: M.reveal.words.duration,
          ease: M.reveal.words.ease,
          stagger: M.reveal.words.stagger,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'restart none none reset', // reversible — parity
          },
        },
      );
    });

    // ---- fade-ins ---------------------------------------------------------
    root.querySelectorAll<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: M.reveal.fade.y, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: M.reveal.fade.duration,
          ease: M.reveal.fade.ease,
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' },
        },
      );
    });
  }, root);
  return () => ctx.revert();
}

/**
 * Parallax layers — `[data-parallax]` with data-speed measured in the research:
 * hero portrait −3 (306px), role +1 (−45px), name band +4 (−337px horizontal).
 * Generic form: data-parallax="y|x" data-range="<px>" data-scrub="<selector|self>"
 */
export function initParallax(root: HTMLElement) {
  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const axis = el.dataset.parallax === 'x' ? 'x' : 'y';
      const range = parseFloat(el.dataset.range ?? '0');
      if (!range) return;
      const scopeSelector = el.dataset.scrub;
      const scope = (scopeSelector ? root.querySelector(scopeSelector) : el) ?? el;
      gsap.fromTo(
        el,
        { [axis]: 0 },
        {
          [axis]: range,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    });
  }, root);
  return () => ctx.revert();
}
