'use client';
/**
 * Preloader.tsx — first-visit curtain intro.
 * 9 greetings cycle at a 150ms beat, cascade upward (y −50, .8s power4.out),
 * fonts/media load behind the curtain, then it lifts (.8s power4.inOut)
 * with the hem flattening — research §A 1–3. Skips on repeat visits
 * within the session (improvement, flagged in docs).
 */
import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { transition } from '@/lib/transition';
import { M } from '@/lib/motion-config';
import { greetings } from '@/content/site';
import { appState } from '@/lib/bus';

const STORAGE_KEY = 'mishu-preloaded';

export default function Preloader() {

  useEffect(() => {
    let skip = false;
    try {
      skip = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      skip = false;
    }

    if (skip || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.remove('is-loading');
      if (!appState.entered) transition.enterWithoutPreloader();
      return;
    }


    let cancelled = false;
    let wordTweens: gsap.core.Tween[] = [];

    const run = async () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* private mode — preloader just repeats, harmless */
      }

      const wordEl = document.querySelector<HTMLElement>('.preloader-word');
      const start = performance.now();

      // 1 — greeting cycle: each word appears, drifts up and fades.
      greetings.forEach((text, i) => {
        window.setTimeout(() => {
          if (cancelled || !wordEl) return;
          wordEl.textContent = text;
          wordEl.classList.toggle('bn', /[\u0980-\u09FF]/.test(text));
          wordTweens.push(
            gsap.fromTo(
              wordEl,
              { yPercent: 0, opacity: 1 },
              { yPercent: -38, opacity: 0, duration: M.preloader.word.duration, ease: M.preloader.word.ease },
            ),
          );
        }, i * M.preloader.beat * 1000);
      });

      // 2 — wait for fonts + load, bounded by min/max time.
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      const loaded = new Promise<void>((res) => {
        if (document.readyState === 'complete') res();
        else window.addEventListener('load', () => res(), { once: true });
      });
      const elapsed = () => (performance.now() - start) / 1000;
      const minWait = new Promise<void>((res) =>
        window.setTimeout(res, Math.max(0, M.preloader.minTime - elapsed()) * 1000),
      );

      await Promise.race([
        Promise.all([fontsReady, loaded, minWait]),
        new Promise<void>((res) => window.setTimeout(res, M.preloader.maxTime * 1000)),
      ]);
      if (cancelled) return;

      // 3 — lift the curtain.
      gsap.killTweensOf(wordEl);
      gsap.to(wordEl, { opacity: 0, yPercent: -38, duration: 0.3, ease: 'power2.out' });
      await new Promise((r) => window.setTimeout(r, 220));
      if (cancelled) return;

      await transition.preloaderExit();
      if (cancelled) return;

      transition.enterWithoutPreloader();
    };

    void run();
    return () => {
      cancelled = true;
      wordTweens.forEach((t) => t.kill());
    };
  }, []);

  return null; // the curtain + word markup live in AppShell
}
