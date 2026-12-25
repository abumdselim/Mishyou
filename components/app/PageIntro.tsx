'use client';
/**
 * PageIntro.tsx — plays the once-in entrance for `[data-once-in]` elements
 * when the site:enter signal fires (preloader exit or transition reveal).
 * Home: 1.5s expo.out, stagger .07, from 50vh. Pages: 1s, .05.
 */
import { useEffect, useRef, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { appState } from '@/lib/bus';

export default function PageIntro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll('[data-once-in]');
    if (!els.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isHome = pathname === '/';
    const cfg = isHome ? M.preloader.onceInHome : M.preloader.onceInPage;
    const from = window.innerWidth <= 540 ? M.preloader.onceInFromMobile : M.preloader.onceInFromDesktop;

    gsap.set(els, { y: from });

    const play = () => {
      gsap.to(els, {
        y: 0,
        duration: cfg.duration,
        ease: cfg.ease,
        stagger: cfg.stagger,
        overwrite: true,
      });
    };

    if (appState.entered) {
      // enter already fired (e.g. quick mount after reveal) — play now
      const id = window.setTimeout(play, 60);
      return () => window.clearTimeout(id);
    }
    window.addEventListener('site:enter', play, { once: true });
    return () => window.removeEventListener('site:enter', play);
  }, [pathname]);

  return <div ref={ref}>{children}</div>;
}
