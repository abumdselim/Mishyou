'use client';
/**
 * Footer.tsx — dark footer with the rounded hem that scrubs flat as the
 * section rises (research §A 20), the magnetic circle CTA (100/50) and the
 * 1s-tick local clock (Asia/Dhaka).
 */
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { site, socials } from '@/content/site';
import { SocialIcon, ArrowIcon } from '@/components/icons';

function Clock() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: M.clock.timeZone,
      hour: '2-digit',
      hour12: true,
      minute: 'numeric',
    });
    const update = () => {
      if (ref.current) ref.current.textContent = fmt.format(new Date());
    };
    update();
    const id = window.setInterval(update, M.clock.tick);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="clock" ref={ref} aria-live="off">
      —
    </span>
  );
}

export default function Footer() {
  const hemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hem = hemRef.current;
    if (!hem) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        hem,
        { height: '7.5vh' },
        {
          height: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: hem.parentElement,
            start: 'top 96%',
            end: 'bottom 100%',
            scrub: true,
          },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" id="footer">
      <div className="footer__hem" ref={hemRef} aria-hidden="true" />
      <div className="footer__inner container">
        <div className="footer__cta">
          <h2 className="h2">
            Let&apos;s build
            <br />
            something great.
          </h2>
          <a
            href="/contact"
            className="btn-circle"
            data-magnetic="cta"
            data-fill
            data-transition-label="Contact"
          >
            <span className="btn-fill" aria-hidden="true" />
            <span data-magnetic-label>
              Get in touch
              <br />
              <ArrowIcon />
            </span>
          </a>
        </div>

        <div className="footer__bottom">
          <p className="h5-label">
            © {new Date().getFullYear()} {site.name} — {site.version}
          </p>
          <div className="social-icons on-dark">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="social-icon"
                data-magnetic="social"
                aria-label={s.label}
              >
                <span className="btn-fill" aria-hidden="true" />
                <SocialIcon name={s.key} />
              </a>
            ))}
          </div>
          <p className="h5-label" style={{ display: 'flex', gap: '.8em', alignItems: 'baseline' }}>
            <span>{site.timezoneLabel}</span>
            <Clock />
          </p>
        </div>
      </div>
    </footer>
  );
}
