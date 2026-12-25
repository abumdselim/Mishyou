'use client';
/**
 * Footer.tsx — dark footer with the rounded hem that scrubs flat as the
 * section rises (research §A 20), the magnetic circle CTA (100/50), the
 * Quick Links / Contributions columns (owner request) and the 1s-tick local
 * clock (Asia/Dhaka).
 */
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { site, socials, navLinks } from '@/content/site';
import { projects } from '@/content/projects';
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
      &nbsp;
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
            <span className="btn-circle__label" data-magnetic-label>
              Get in touch
              <ArrowIcon />
            </span>
          </a>
        </div>

        <div className="footer__columns">
          <nav className="footer__col" aria-label="Quick links">
            <p className="h5-label footer__col-title">Quick Links</p>
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} data-transition-label={link.label}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer__col">
            <p className="h5-label footer__col-title">Contributions</p>
            <ul className="footer__links">
              {projects.map((p) => (
                <li key={p.slug}>
                  <a href={`/work/${p.slug}`} data-transition-label={p.title}>
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="h5-label">
            &copy; {new Date().getFullYear()} {site.name} · {site.version}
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
