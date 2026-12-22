'use client';
/**
 * Hamburger.tsx — fixed top-right pill. scale(0) until the page has scrolled
 * 30% of the viewport (body.scrolled, set by AppShell), pops in with
 * .4s cubic-bezier(.34,1.5,.64,1) — research §A 11. Magnetic 50/25.
 */
import { useEffect, useRef, useState } from 'react';
import { MENU } from '@/lib/bus';

export default function Hamburger() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onClose = () => {
      setOpen(false);
      // keep focus out of the closed menu
      ref.current?.focus({ preventScroll: true });
    };
    window.addEventListener('menu:open', onOpen);
    window.addEventListener('menu:close', onClose);
    return () => {
      window.removeEventListener('menu:open', onOpen);
      window.removeEventListener('menu:close', onClose);
    };
  }, []);

  return (
    <div className={`hamburger${open ? ' is-open' : ''}`}>
      <button
        ref={ref}
        type="button"
        className="btn-click"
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
    </div>
  );
}
