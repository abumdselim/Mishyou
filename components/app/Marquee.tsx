'use client';
/**
 * Marquee.tsx — infinite services strip, 18s period, direction flips with
 * scroll direction (research §A 22: no velocity scaling, direction only).
 */
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { services } from '@/content/site';
import { getLenis } from '@/lib/lenis';

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tween = gsap.fromTo(
      track,
      { xPercent: 0 },
      { xPercent: -50, duration: M.marquee.duration, ease: 'none', repeat: -1 },
    );

    let dir = 1;
    const lenis = getLenis();
    const onScrollDir = (direction: number) => {
      const next = direction >= 0 ? 1 : -1;
      if (next !== dir) {
        dir = next;
        gsap.to(tween, { timeScale: dir, duration: 0.6, ease: 'power2.out', overwrite: false });
      }
    };

    if (lenis) {
      lenis.on('scroll', (e: { direction: number }) => onScrollDir(e.direction));
    } else {
      // native fallback (reduced motion off but lenis absent)
      let last = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        onScrollDir(y >= last ? 1 : -1);
        last = y;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        tween.kill();
      };
    }

    return () => tween.kill();
  }, []);

  const items = [...services, ...services];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" ref={trackRef}>
        {items.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
            <span className="dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
