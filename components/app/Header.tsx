'use client';
/**
 * Header.tsx — the scrolled-state header.
 *
 * At rest the bar sits above the viewport. Once the page has scrolled 30%
 * (body.scrolled, set by AppShell) the Menu pill glides down from the top
 * right — nothing else floats (owner request: no name in the scrolled bar,
 * only the menu). While the menu is open the pill flips to its filled state.
 */
import { useEffect, useRef, useState } from 'react';
import { MENU } from '@/lib/bus';

export default function Header() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onClose = () => {
      setOpen(false);
      // keep focus out of the closed menu
      btnRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('menu:open', onOpen);
    window.addEventListener('menu:close', onClose);
    return () => {
      window.removeEventListener('menu:open', onOpen);
      window.removeEventListener('menu:close', onClose);
    };
  }, []);

  return (
    <header className={`site-header${open ? ' is-menu-open' : ''}`}>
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
    </header>
  );
}
