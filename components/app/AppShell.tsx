'use client';
/**
 * AppShell.tsx — the persistent client shell around every page:
 * smooth scroll, curtain, preloader, cursor, hamburger, menu.
 * Link interception produces the Barba-style curtain transitions.
 */
import { useEffect, useRef, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ScrollTrigger } from '@/lib/gsap';
import { initLenis, scrollToTopImmediate } from '@/lib/lenis';
import { transition } from '@/lib/transition';
import { initMagnetic, initFill } from '@/lib/interactions';
import { MENU } from '@/lib/bus';
import Preloader from './Preloader';
import CursorLayers from './CursorLayers';
import Header from './Header';
import Menu from './Menu';

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const curtainRoot = useRef<HTMLDivElement>(null);
  const curtainHem = useRef<HTMLDivElement>(null);
  const curtainWord = useRef<HTMLHeadingElement>(null);
  const curtainWordWrap = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // ---- boot: gsap + lenis + curtain binding --------------------------------
  useEffect(() => {
    initLenis();
    transition.bind(
      curtainRoot.current,
      curtainHem.current,
      curtainWord.current,
      curtainWordWrap.current,
    );

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  // ---- link interception → curtain navigation -------------------------------
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const anchor = (e.target as HTMLElement).closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      if (href.startsWith('//')) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      if (href.includes('#')) return;
      const target = href.split('?')[0].replace(/\/$/, '') || '/';
      const current = (pathname || '/').replace(/\/$/, '') || '/';
      if (target === current) return;

      e.preventDefault();
      const label = anchor.dataset.transitionLabel ?? '';
      void transition.navigate(label, () => router.push(href));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [pathname, router]);

  // ---- back/forward → quick curtain -----------------------------------------
  useEffect(() => {
    const onPop = () => {
      const next = window.location.pathname.replace(/\/$/, '') || '/';
      const current = (pathname || '/').replace(/\/$/, '') || '/';
      if (next !== current) void transition.beginQuick();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [pathname]);

  // ---- new route rendered → reveal (or first-paint settle) ------------------
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const handled = await transition.onRouteReady();
      if (cancelled) return;
      if (!handled) {
        scrollToTopImmediate();
        // First paint: the preloader owns the enter signal while it runs.
        if (!document.documentElement.classList.contains('is-loading')) {
          transition.enterWithoutPreloader();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  // ---- page-scoped interactions rebind after every navigation ---------------
  // scoped to body (not #main) so the persistent header + menu buttons
  // keep their magnetic and fill behaviours too.
  useEffect(() => {
    const scope = document.body;
    const cleanMag = initMagnetic(scope);
    const cleanFill = initFill(scope);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      cleanMag();
      cleanFill();
    };
  }, [pathname]);

  // ---- scrolled state for the Menu pill -------------------------------------
  // Home: the pill must never sit on the full-bleed hero photo (owner
  // request) — it floats in only after the hero has fully scrolled past.
  // Every other page has a half-viewport intro; the short 35% gate there
  // keeps the menu reachable without covering anything art-directed.
  useEffect(() => {
    const onScroll = () => {
      const gate =
        window.location.pathname === '/' ? window.innerHeight : window.innerHeight * 0.35;
      document.body.classList.toggle('scrolled', window.scrollY > gate);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onScroll);
    };
  }, []);

  // ---- Escape closes the menu (reference's only keyboard binding) ----------
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') MENU.close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Preloader />

      {/* Curtain — preloader + transitions */}
      <div className="curtain" ref={curtainRoot} aria-hidden="true">
        <div className="curtain__hem" ref={curtainHem} />
        <div className="preloader-words" aria-hidden="true">
          <h2 className="preloader-word" />
        </div>
        <div className="curtain__word-wrap" ref={curtainWordWrap}>
          <h2 className="curtain__word" ref={curtainWord} />
        </div>
      </div>

      <CursorLayers />
      <Header />
      <Menu />

      <div id="main" ref={mainRef}>
        {children}
      </div>
    </>
  );
}
