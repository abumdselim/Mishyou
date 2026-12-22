'use client';
/**
 * HomeHero.tsx — 115vh gray hero: role top-left, portrait right (parallax
 * +306px), name band bottom (parallax −337px horizontal), arrow rotating
 * 90° on scroll (desktop). once-in entrances from 50vh. research §A 3/9.
 */
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { initParallax } from '@/lib/reveals';
import { site } from '@/content/site';
import { ArrowDownIcon } from '@/components/icons';
import PageIntro from './PageIntro';

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = sectionRef.current;
    if (!root) return;

    // measured px ranges are 1440-based — scale down proportionally so
    // mobile keeps the drift without pushing content off-screen
    const k = Math.min(1, window.innerWidth / 1440);
    const portraitRange = M.hero.portraitRange * k;
    const roleRange = M.hero.roleRange * k;
    const nameRange = M.hero.nameRange * k;

    const ctx = gsap.context(() => {
      // portrait: −3 speed → +306px through the hero
      gsap.fromTo(
        '[data-hero-portrait]',
        { y: 0 },
        {
          y: portraitRange,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      // role text: +1 speed → −45px
      gsap.fromTo(
        '[data-hero-role]',
        { y: 0 },
        {
          y: roleRange,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      // name band: +4 speed → −337px horizontal
      gsap.fromTo(
        '[data-hero-name]',
        { x: 0 },
        {
          x: nameRange,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
      // arrow rotates 90° on scrub — desktop only (721px gate, reference parity)
      if (window.matchMedia('(min-width: 721px)').matches) {
        gsap.fromTo(
          arrowRef.current,
          { rotate: 0 },
          {
            rotate: M.hero.arrowDeg,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      <PageIntro>
        <div className="hero__top">
          <div data-once-in>
            <div className="hero__role" data-hero-role>
              <h1 className="h4">
                {site.role}
                <span className="sr-only"> — {site.name}</span>
              </h1>
              <p className="h5-label">
                Based in {site.location}
                <br />
                Working worldwide
              </p>
            </div>
          </div>

          <div className="hero__arrow" ref={arrowRef} data-once-in aria-hidden="true">
            <ArrowDownIcon />
          </div>

          <div className="hero__portrait">
            <div data-once-in>
              <div className="hero__portrait-inner" data-hero-portrait>
                <Image
                  src="/images/portrait-hero.webp"
                  alt={`Portrait of ${site.name}`}
                  width={900}
                  height={1085}
                  priority
                  sizes="(max-width: 720px) 42vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hero__name" data-once-in>
          <h2 className="big-name" data-hero-name>
            <span className="row-1">Selim M</span>
            <span className="row-2">Mishu</span>
          </h2>
        </div>
      </PageIntro>
    </section>
  );
}
