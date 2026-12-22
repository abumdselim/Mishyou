'use client';
/**
 * Work page — the rows/columns view toggle with the reference's filter
 * choreography (fade .25s → scrollTo top 700ms [0.7,0,0.35,1] → swap →
 * fade in; staging 300/700/1000ms) and 14-day persistence
 * (localStorage instead of cookies). research: micro-interactions.md.
 */
import { useEffect, useState } from 'react';
import Image from 'next/image';
import PageIntro from '@/components/app/PageIntro';
import WorkList from '@/components/app/WorkList';
import Footer from '@/components/app/Footer';
import Reveal from '@/components/app/Reveal';
import { CURSOR } from '@/lib/bus';
import { getLenis } from '@/lib/lenis';
import { gsap } from '@/lib/gsap';
import { projects } from '@/content/projects';

type View = 'rows' | 'columns';
const STORAGE_KEY = 'mishu-view';

export default function WorkPage() {
  const [view, setView] = useState<View>('rows');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as View | null;
      if (saved === 'rows' || saved === 'columns') setView(saved);
    } catch {
      /* private mode */
    }
    setReady(true);
  }, []);

  const swapView = (next: View) => {
    if (next === view) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setView(next);
      persist(next);
      return;
    }

    // filter choreography — timeline callbacks, not setTimeout chains
    const tl = gsap.timeline();
    tl.to('[data-view-swap]', { opacity: 0, y: 40, duration: 0.25, ease: 'power1.out', stagger: 0.03 })
      .add(() => {
        // deterministic 700ms jump — lerp:1 bypasses smoothing (reference: disableLerp)
        getLenis()?.scrollTo(0, {
          duration: 0.7,
          lerp: 1,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          force: true,
        });
      })
      .add(() => {
        setView(next);
        persist(next);
      }, '+=0.35')
      .fromTo('[data-view-swap]', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power1.in', stagger: 0.05 });
  };

  const persist = (v: View) => {
    try {
      localStorage.setItem(STORAGE_KEY, v);
      const expiry = Date.now() + 14 * 24 * 3600 * 1000;
      localStorage.setItem(`${STORAGE_KEY}-expiry`, String(expiry));
    } catch {
      /* ignore */
    }
  };

  return (
    <main>
      <PageIntro>
        <section className="container page-header">
          <p className="h5-label">({projects.length} projects)</p>
          <h1>Works</h1>
          <p className="subtitle">
            Products, platforms and the occasional out-of-the-box website —
            built with care from Dhaka.
          </p>
        </section>
      </PageIntro>

      <section className="section-sm container" style={{ paddingBottom: 0 }}>
        <div className="section-header" style={{ marginBottom: '2em' }}>
          <p className="h5-label">All works / 2024 — present</p>
          <div className="view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={view === 'rows' ? 'is-active' : ''}
              onClick={() => swapView('rows')}
              aria-pressed={view === 'rows'}
            >
              <span className="btn-fill" aria-hidden="true" />
              Rows
            </button>
            <button
              type="button"
              className={view === 'columns' ? 'is-active' : ''}
              onClick={() => swapView('columns')}
              aria-pressed={view === 'columns'}
            >
              <span className="btn-fill" aria-hidden="true" />
              Columns
            </button>
          </div>
        </div>

        <div data-view-swap>
          {ready && view === 'rows' ? (
            <WorkList />
          ) : (
            <TileGrid />
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

function TileGrid() {
  useEffect(() => {
    const canHover =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth > 540 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover) return;
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('.tile[data-tile-link]').forEach((tile) => {
      const onEnter = () => CURSOR.activate('big');
      const onLeave = () => CURSOR.deactivate();
      tile.addEventListener('mouseenter', onEnter);
      tile.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        tile.removeEventListener('mouseenter', onEnter);
        tile.removeEventListener('mouseleave', onLeave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <Reveal>
      <div className="tiles">
        {projects.map((p) => (
          <a key={p.slug} href={`/work/${p.slug}`} data-transition-label={p.title}>
            <span className="tile" data-tile-link data-reveal="fade">
              <Image src={p.image} alt={p.title} width={1100} height={825} sizes="(max-width: 720px) 100vw, 46vw" />
            </span>
            <span className="tile__caption">
              <span className="h4" style={{ fontSize: 'clamp(1.2em,1.9vw,1.7em)' }}>{p.title}</span>
              <span className="h5-label">{p.field}</span>
            </span>
          </a>
        ))}
      </div>
    </Reveal>
  );
}
