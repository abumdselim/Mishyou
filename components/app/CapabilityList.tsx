'use client';
/**
 * CapabilityList.tsx — the interactive capability rows (home + /capabilities).
 *
 * Two-column hairline grid; hover follows the work-row gestures the site
 * already speaks: siblings dim to .33, the title shifts −0.1×container-pad,
 * the arrow slides and picks up the blue accent. Every row is a real link
 * (curtain transition) to its own capability page — owner request.
 */
import { useEffect, useRef } from 'react';
import { initReveals } from '@/lib/reveals';
import { capabilities } from '@/content/capabilities';
import { ArrowIcon } from '@/components/icons';

export default function CapabilityList() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const clean = initReveals(root);
    return clean;
  }, []);

  return (
    <div className="cap-grid" ref={ref}>
      {capabilities.map((cap, i) => (
        <a
          key={cap.slug}
          href={`/capabilities/${cap.slug}`}
          className="cap-card"
          data-reveal="fade"
          data-transition-label={cap.title}
        >
          <span className="cap-card__index">0{i + 1}</span>
          <span className="cap-card__body">
            <span className="cap-card__title">{cap.title}</span>
            <span className="cap-card__tag">{cap.tagline}</span>
          </span>
          <span className="cap-card__arrow" aria-hidden="true">
            <ArrowIcon />
          </span>
        </a>
      ))}
    </div>
  );
}
