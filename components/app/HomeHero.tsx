'use client';
/**
 * HomeHero.tsx — "Poster Depth" hero, zoomed-out portrait edition.
 *
 * The graded colour studio portrait sits as a centred square (min(88vw,
 * 86vh)) on the charcoal field, edges dissolving into a warm key-light
 * wash that bridges the photo's umber backdrop into the site charcoal;
 * the two giant display lines ("SELIM M" flush left, "MISHU" flush
 * right — the owner's full display name) cross the poster IN FRONT.
 * The role line sits at the bottom as the single quiet caption, right
 * above the CTA row (owner request: no location line).
 *
 * Choreography (all from the closed interaction catalogue — DESIGN_SYSTEM.md):
 *   enter  : portrait zooms OUT from 1.12 and settles (expo.out), name rows
 *            unmask upward, role + CTA + arrow fade in — off the
 *            `site:enter` signal so it starts the instant the curtain lifts.
 *   scroll : the photo scales UP to 1.18 and drifts gently down (edge-safe:
 *            the layer carries a -3% bleed and the square never fills the
 *            viewport, so no edge ever shows) while the two name lines slide
 *            APART ("SELIM M" left, "MISHU" right) so the gap widens as you
 *            scroll; the arrow turns.
 *   hover  : the portrait follows the pointer, heavily lerped.
 */
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { site } from '@/content/site';
import { appState } from '@/lib/bus';
import { ArrowDownIcon, ArrowIcon } from '@/components/icons';

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = sectionRef.current;
    if (!root) return;

    // measured px ranges are 1440-based — scale down proportionally so
    // mobile keeps the drift without pushing content off-screen
    const k = Math.min(1, window.innerWidth / 1440);
    // full-bleed layer: small drift only — the -3% bleed + scale-up scrub
    // (1 → 1.18) guarantee the edges never show at any scroll position
    const portraitDrift = M.hero.portraitRange * k;
    let mouseHandler: ((e: MouseEvent) => void) | null = null;

    const ctx = gsap.context(() => {
      // ---------- initial states (set while the curtain still covers) ------
      gsap.set(portraitRef.current, { scale: 1.12, yPercent: 5 });
      gsap.set(rowRefs.current.filter(Boolean), { yPercent: 112 });
      gsap.set('[data-hero-fade]', { y: '2.5rem', autoAlpha: 0 });

      // ---------- enter: zoom-out settle + masked name rise ---------------
      const play = () => {
        const rows = rowRefs.current.filter(Boolean) as HTMLSpanElement[];
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.fromTo(
          portraitRef.current,
          { scale: 1.12, yPercent: 5 },
          { scale: 1, yPercent: 0, duration: 1.8 },
          0,
        )
          .fromTo(rows, { yPercent: 112 }, { yPercent: 0, duration: 1.3, stagger: 0.09 }, 0.15)
          .fromTo(
            '[data-hero-fade]',
            { y: '2.5rem', autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.12 },
            0.4,
          );
      };
      if (appState.entered) {
        window.setTimeout(play, 40);
      } else {
        window.addEventListener('site:enter', play, { once: true });
      }

      // ---------- scroll: drift + gentle scale-up -----------------------
      // NOTE: the scrub owns the OUTER wrapper; the entrance owns the inner
      // element. Nested transforms compose, so both can drive `scale`
      // without one clobbering the other. Scale >= 1 keeps the full-bleed
      // layer edge-safe at every scroll position.
      gsap.fromTo(
        '[data-hero-scroll]',
        { y: 0, scale: 1 },
        {
          y: portraitDrift,
          scale: M.hero.portraitScale,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      // role text: +1 speed
      gsap.fromTo(
        '[data-hero-role]',
        { y: 0 },
        {
          y: M.hero.roleRange * k,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      // name lines slide APART — the gap widens as you scroll
      gsap.fromTo(
        '[data-hero-line-1]',
        { x: 0 },
        {
          x: M.hero.nameRange * k,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      gsap.fromTo(
        '[data-hero-line-2]',
        { x: 0 },
        {
          x: -M.hero.nameRange * k,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      // arrow rotates 90° on scrub — desktop only (reference parity)
      if (window.matchMedia('(min-width: 721px)').matches) {
        gsap.fromTo(
          '[data-hero-arrow]',
          { rotate: 0 },
          {
            rotate: M.hero.arrowDeg,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
          },
        );
      }

      // ---------- pointer: the portrait follows, heavily lerped -----------
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 720) {
        const px = gsap.quickTo(portraitRef.current, 'x', { duration: 1.2, ease: 'power3.out' });
        const py = gsap.quickTo(portraitRef.current, 'y', { duration: 1.2, ease: 'power3.out' });
        const onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          px(nx * 26);
          py(ny * 16);
        };
        mouseHandler = onMove;
        window.addEventListener('mousemove', onMove, { passive: true });
      }
    }, root);

    return () => {
      if (mouseHandler) window.removeEventListener('mousemove', mouseHandler);
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      {/* film grain — one static layer over the whole poster, photo included */}
      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__top">
        <div className="hero__arrow" data-hero-arrow data-hero-fade aria-hidden="true">
          <ArrowDownIcon />
        </div>
      </div>

      {/* ---- the portrait: centred square backdrop, dissolving edges ----- */}
      <div className="hero__portrait" data-hero-scroll>
        <div className="hero__portrait-inner" ref={portraitRef} data-hero-portrait>
          <div className="hero__portrait-frame">
            <Image
              src="/images/portrait-about.webp"
              alt={`Studio portrait of ${site.name}`}
              width={640}
              height={640}
              priority
              sizes="100vw"
            />
          </div>
        </div>
      </div>

      {/* ---- the poster: two full-width lines over the photo -------------- */}
      <div className="hero__stage">
        <h2 className="big-name" aria-label={site.name}>
          <span className="row-mask" data-hero-line-1>
            <span
              className="row"
              ref={(el) => {
                rowRefs.current[0] = el;
              }}
            >
              Selim M
            </span>
          </span>
          <span className="row-mask row-mask--2" data-hero-line-2>
            <span
              className="row"
              ref={(el) => {
                rowRefs.current[1] = el;
              }}
            >
              Mishu
            </span>
          </span>
        </h2>
      </div>

      {/* ---- bottom: the role caption + CTAs (owner: role low, no location) */}
      <div className="hero__bottom">
        <div className="hero__role" data-hero-role data-hero-fade>
          <p className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            Available for new projects
          </p>
          <h1 className="h4">
            {site.role}
            <span className="sr-only">: {site.name}</span>
          </h1>
        </div>

        <div className="hero__cta" data-hero-fade>
        {/* plain <a> on purpose: the curtain transition controller
            (lib/transition.ts) intercepts anchor clicks — same pattern
            as every other internal link on the site */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/work"
          className="btn-click on-dark"
          data-magnetic="pill"
          data-fill
          data-transition-label="Projects"
        >
          <span className="btn-fill" aria-hidden="true" />
          <span data-magnetic-label>View Projects</span>
          <ArrowIcon />
        </a>
        <a className="link-ghost" href="/contact" data-transition-label="Contact">
          Get in Touch
        </a>
        </div>
      </div>
    </section>
  );
}
