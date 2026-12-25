'use client';
/**
 * Menu.tsx — right-side dark panel with the arc edge.
 * Panel slides in .8s cubic-bezier(.7,0,.2,1); links cascade from 15vw,
 * delays computed per link (0.1 + i×.03 — six nav links since v2.3);
 * backdrop fades to .35; Escape/backdrop closes; smooth scroll pauses
 * while open. research §A 12–13.
 *
 * Layout: nav block is vertically centered (owner feedback: the links were
 * cramped against the top) with generous per-link rhythm; contact foot is
 * pinned to the bottom of the panel.
 */
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MENU } from '@/lib/bus';
import { navLinks, socials, site } from '@/content/site';
import { SocialIcon } from '@/components/icons';
import { stopScroll, startScroll } from '@/lib/lenis';

export default function Menu() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      stopScroll();
      document.body.style.overflow = 'hidden';
    };
    const onClose = () => {
      setOpen(false);
      startScroll();
      document.body.style.overflow = '';
    };
    window.addEventListener('menu:open', onOpen);
    window.addEventListener('menu:close', onClose);
    return () => {
      window.removeEventListener('menu:open', onOpen);
      window.removeEventListener('menu:close', onClose);
      document.body.style.overflow = '';
    };
  }, []);

  // close on route change (belt & suspenders — transitions close it too)
  useEffect(() => {
    MENU.close();
  }, [pathname]);

  const current = (pathname || '/').replace(/\/$/, '') || '/';

  return (
    <>
      <div
        className={`menu-backdrop${open ? ' is-open' : ''}`}
        onClick={() => MENU.close()}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        id="site-menu"
        className={`menu${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
      >
        <span className="menu__arc" aria-hidden="true" />
        <div className="menu__inner">
          <nav className="menu__nav" aria-label="Site navigation">
            <p className="h5-label menu__label">Navigation</p>
            <div className="menu__links">
              {navLinks.map((link, i) => {
                const href = link.href.replace(/\/$/, '') || '/';
                const isActive = href === current;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    data-transition-label={link.label}
                    className={`menu__link${isActive ? ' is-active' : ''}`}
                    style={{ ['--link-delay' as string]: `${0.1 + i * 0.03}s` }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="row-line" data-magnetic-label>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </nav>

          <div className="menu__foot">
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
            <a className="menu__email" href={`mailto:${site.email}`} data-magnetic="social">
              {site.email}
            </a>
            <p className="h5-label menu__location">{site.location}</p>
          </div>
        </div>
      </div>
    </>
  );
}
