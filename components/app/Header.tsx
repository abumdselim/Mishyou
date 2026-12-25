'use client';
/**
 * Header.tsx — the scrolled-state header.
 *
 * At rest the bar sits above the viewport. Once the page is scrolled past
 * its gate (AppShell: past the hero on `/`, 35% elsewhere) the pill glides
 * down from the top right — nothing else floats (owner request).
 *
 * Owner request (2026-12-25): on the home page the pill is the Menu opener;
 * on every inner page it becomes a HOME button — the label reads "Home"
 * and flips smoothly to "Back" on hover/focus, and clicking navigates
 * home through the curtain transition. The bars icon only makes sense for
 * the menu, so it is hidden on inner pages.
 */
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { MENU } from '@/lib/bus';
import { transition } from '@/lib/transition';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  // only return focus to the pill when the menu was ACTUALLY open —
  // Menu.tsx fires menu:close on every route change (belt & suspenders)
  // and focusing on those would show a stray focus ring
  const wasOpen = useRef(false);
  const isHome = pathname === '/';

  useEffect(() => {
    const onOpen = () => {
      wasOpen.current = true;
      setOpen(true);
    };
    const onClose = () => {
      const shouldRefocus = wasOpen.current;
      wasOpen.current = false;
      setOpen(false);
      // keep focus out of the closed menu
      if (shouldRefocus) btnRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('menu:open', onOpen);
    window.addEventListener('menu:close', onClose);
    return () => {
      window.removeEventListener('menu:open', onOpen);
      window.removeEventListener('menu:close', onClose);
    };
  }, []);

  const goHome = () => {
    void transition.navigate('Home', () => router.push('/'));
  };

  return (
    <header className={`site-header${open ? ' is-menu-open' : ''}${isHome ? '' : ' site-header--inner'}`}>
      {isHome ? (
        <button
          ref={btnRef}
          type="button"
          className="btn-click site-header__menu"
          data-magnetic="hamburger"
          data-fill
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => (open ? MENU.close() : MENU.open())}
        >
          <span className="btn-fill" aria-hidden="true" />
          <span data-magnetic-label>Menu</span>
          <span className="bars" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      ) : (
        <button
          ref={btnRef}
          type="button"
          className="btn-click site-header__menu"
          data-magnetic="hamburger"
          data-fill
          aria-label="Back to home"
          onClick={goHome}
        >
          <span className="btn-fill" aria-hidden="true" />
          <span className="pill-flip" data-magnetic-label>
            <span className="pill-flip__face">Home</span>
            <span className="pill-flip__face pill-flip__face--alt" aria-hidden="true">
              Back
            </span>
          </span>
        </button>
      )}
    </header>
  );
}
