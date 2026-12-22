'use client';
/**
 * PostGrid.tsx — three writing cards with thumbnails (fade-in reveal),
 * hover scale + cursor "Read" state.
 */
import { useEffect, useRef } from 'react';
import { initReveals } from '@/lib/reveals';
import { CURSOR } from '@/lib/bus';
import { posts } from '@/content/posts';
import { ArrowIcon } from '@/components/icons';
import Image from 'next/image';

export default function PostGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = gridRef.current;
    if (!root) return;
    const cleanReveals = initReveals(root);

    const canHover =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth > 540 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: (() => void)[] = [];
    if (canHover) {
      root.querySelectorAll<HTMLElement>('.post-card').forEach((card) => {
        const onEnter = () => CURSOR.activate('big');
        const onLeave = () => CURSOR.deactivate();
        card.addEventListener('mouseenter', onEnter);
        card.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('mouseenter', onEnter);
          card.removeEventListener('mouseleave', onLeave);
        });
      });
    }
    return () => {
      cleanups.forEach((fn) => fn());
      cleanReveals();
    };
  }, []);

  return (
    <div className="post-grid" ref={gridRef}>
      {posts.map((post) => (
        <a key={post.slug} href={`/writing/${post.slug}`} className="post-card" data-transition-label={post.title}>
          <div className="tile" data-reveal="fade">
            <Image
              src={post.image}
              alt=""
              width={1200}
              height={686}
              sizes="(max-width: 840px) 100vw, 33vw"
            />
          </div>
          <div className="post-card__body">
            <div className="post-card__meta">
              <p className="h5-label">{post.category}</p>
            </div>
            <h3 className="post-card__title">{post.title}</h3>
            <p className="post-card__excerpt">{post.excerpt}</p>
            <p className="read-more">
              <span className="text-link read-more-link">
                Read more <ArrowIcon className="inline-icon" />
              </span>
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
