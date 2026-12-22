'use client';
/**
 * HomeHero.tsx — dark cinematic hero.
 *
 * The owner's brief: a charcoal field that flows seamlessly into his cut-out,
 * black-and-white portrait, with a soft "focus light" pooling around him.
 * Motion values follow the measured reference (research §A 3/9).
 *
 * Choreography:
 *   enter  : portrait zooms OUT from 1.12 and settles (expo.out), name rows
 *            unmask upward, role slides in from below — all off the
 *            `site:enter` signal so it starts the instant the curtain lifts.
 *   scroll : the portrait drifts down slower than the page while scaling to
 *            0.9 (the zoom-out), the name band slides left, the arrow turns.
 *   hover  : the light and the portrait follow the pointer, heavily lerped.
 */
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { site } from '@/content/site';
import { appState } from '@/lib/bus';
import { ArrowDownIcon } from '@/components/icons';

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = sectionRef.current;
    if (!root) return;

    // measured px ranges are 1440-based — scale down proportionally so
    // mobile keeps the drift without pushing content off-screen
    const k = Math.min(1, window.innerWidth / 1440);
    const portraitDrift = 260 * k;
    let mouseHandler: ((e: MouseEvent) => void) | null = null;

    const ctx = gsap.context(() => {
      // ---------- initial states (set while the curtain still covers) ------
      gsap.set(portraitRef.current, { scale: 1.12, yPercent: 5 });
      gsap.set(
        rowRefs.current.filter(Boolean),
        { yPercent: 112 },
      );
      gsap.set('[data-hero-role]', { y: '3.5rem', autoAlpha: 0 });
      gsap.set('[data-hero-arrow]', { autoAlpha: 0 });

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
            '[data-hero-role]',
            { y: '3.5rem', autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1.1 },
            0.35,
          )
          .fromTo(
            '[data-hero-arrow]',
            { autoAlpha: 0, rotate: -12 },
            { autoAlpha: 1, rotate: 0, duration: 1 },
            0.6,
          );
      };
      if (appState.entered) {
        window.setTimeout(play, 40);
      } else {
        window.addEventListener('site:enter', play, { once: true });
      }

      // ---------- scroll: drift + zoom-out --------------------------------
      // NOTE: the scrub owns the OUTER wrapper; the entrance owns the inner
      // element. Nested transforms compose, so both can drive `scale`
      // without one clobbering the other.
      gsap.fromTo(
        '[data-hero-scroll]',
        { y: 0, scale: 1 },
        {
          y: portraitDrift,
          scale: 0.9,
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
      // name band slides left
      gsap.fromTo(
        '[data-hero-name]',
        { x: 0 },
        {
          x: M.hero.nameRange * k,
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

      // ---------- pointer: light + subject follow, heavily lerped ---------
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 720) {
        const px = gsap.quickTo(portraitRef.current, 'x', { duration: 1.2, ease: 'power3.out' });
        const py = gsap.quickTo(portraitRef.current, 'y', { duration: 1.2, ease: 'power3.out' });
        const gx = gsap.quickTo(glowRef.current, 'x', { duration: 1.6, ease: 'power3.out' });
        const gy = gsap.quickTo(glowRef.current, 'y', { duration: 1.6, ease: 'power3.out' });
        const onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          px(nx * 14);
          py(ny * 10);
          gx(nx * 46);
          gy(ny * 34);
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
      {/* the focus light — pools behind the subject, melts into the charcoal */}
      <div className="hero__glow" ref={glowRef} aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__top">
        <div className="hero__role" data-hero-role>
          <h1 className="h4">
            {site.role}
            <span className="sr-only">: {site.name}</span>
          </h1>
          <p className="h5-label hero__location">
            Based in {site.location}
            <br />
            Working worldwide
          </p>
        </div>

        <div className="hero__arrow" data-hero-arrow aria-hidden="true">
          <ArrowDownIcon />
        </div>
      </div>

      <div className="hero__portrait" data-hero-scroll>
        <div className="hero__portrait-inner" ref={portraitRef} data-hero-portrait>
          <Image
            src="/images/portrait-hero.webp"
            alt={`Portrait of ${site.name}`}
            width={900}
            height={1005}
            priority
            sizes="(max-width: 720px) 52vw, 30vw"
          />
        </div>
      </div>

      <div className="hero__name" data-hero-name>
        <h2 className="big-name">
          <span className="row-mask">
            <span
              className="row"
              ref={(el) => {
                rowRefs.current[0] = el;
              }}
            >
              Selim M
            </span>
          </span>
          <span className="row-mask">
            <span
              className="row row-2"
              ref={(el) => {
                rowRefs.current[1] = el;
              }}
            >
              Mishu
            </span>
          </span>
        </h2>
      </div>
    </section>
  );
}
