'use client';
/**
 * WorkList.tsx — project rows in the reference's 44/20/22/14 grid.
 * Row hover: floating image preview trails the cursor (tile-strip swap,
 * .6s power2.inOut), title shifts −0.1×container-pad, siblings dim to .33.
 * research: project-hover.md.
 */
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { initReveals } from '@/lib/reveals';
import { CURSOR } from '@/lib/bus';
import { projects, type Project } from '@/content/projects';
import { ArrowIcon } from '@/components/icons';

export default function WorkList({ items = projects }: { items?: Project[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = listRef.current;
    if (!root) return;

    const canHover =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth > 540 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cleanups: (() => void)[] = [];
    if (canHover) {
      root.querySelectorAll<HTMLElement>('.work-row').forEach((row) => {
        const index = Number(row.dataset.index ?? 0);
        const onEnter = () => CURSOR.activate('list', index);
        const onLeave = () => CURSOR.deactivate();
        row.addEventListener('mouseenter', onEnter);
        row.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          row.removeEventListener('mouseenter', onEnter);
          row.removeEventListener('mouseleave', onLeave);
        });
      });
      const onLeaveAll = () => CURSOR.deactivate();
      root.addEventListener('mouseleave', onLeaveAll);
      cleanups.push(() => root.removeEventListener('mouseleave', onLeaveAll));
    }

    const cleanReveals = initReveals(root);
    return () => {
      cleanups.forEach((fn) => fn());
      cleanReveals();
    };
  }, [items]);

  return (
    <div className="work-list" ref={listRef}>
      {items.map((project, i) => (
        <a
          key={project.slug}
          href={`/work/${project.slug}`}
          className="work-row"
          data-index={i}
          data-magnetic="row"
          data-transition-label={project.title}
        >
          <span className="work-row__title">{project.title}</span>
          <span className="work-row__field">{project.field}</span>
          <span className="work-row__tagline">{project.tagline}</span>
          <span className="work-row__arrow">
            <ArrowIcon />
          </span>
        </a>
      ))}
    </div>
  );
}
