'use client';
/**
 * Reveal.tsx — a display:contents wrapper that owns the reveal ScrollTriggers
 * for its subtree (word masks + fade-ins), cleaned up on unmount.
 */
import { useEffect, useRef, ReactNode } from 'react';
import { initReveals } from '@/lib/reveals';

export default function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const clean = initReveals(ref.current);
    return () => clean();
  }, []);

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}
