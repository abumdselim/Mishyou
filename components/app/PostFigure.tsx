'use client';
/**
 * PostFigure — interactive architecture diagrams for the Writing posts.
 *
 * content/posts.ts lays out each diagram: nodes (boxes on a 1200-wide
 * canvas) and edges (arrows, auto S-curves or explicit paths). Hovering
 * (fine pointer), tapping (touch) and keyboard focus all select a node:
 * the box lights amber, its edges highlight, and the panel under the
 * canvas explains it in plain words. The canvas keeps a readable minimum
 * width and scrolls inside its frame on phones (same pattern as wide
 * tables). Motion is transitions only, so reduced-motion users get the
 * identical behaviour without animation.
 */
import { useId, useState } from 'react';
import type { Figure } from '@/content/posts';

const AMBER = '#D08C4A';
const LINE_H = 34;
const SUB_H = 26;

export default function PostFigure({ figure }: { figure: Figure }) {
  const [active, setActive] = useState<string | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const byId = new Map(figure.nodes.map((n) => [n.id, n]));
  const node = active ? byId.get(active) : null;

  return (
    <figure className="post-figure" data-reveal="fade">
      <div className="post-figure__scroll">
        <svg
          viewBox={`0 0 1200 ${figure.h}`}
          role="group"
          aria-label={figure.caption}
          style={{ minWidth: figure.minW ?? 780 }}
        >
          <defs>
            <marker
              id={`arw-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#8A8C92" />
            </marker>
            <marker
              id={`arwa-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill={AMBER} />
            </marker>
          </defs>

          {figure.edges.map((e) => {
            const a = byId.get(e.from);
            const b = byId.get(e.to);
            if (!a || !b) return null;
            const d =
              e.d ??
              `M ${a.x + a.w / 2 + 6} ${a.y} C ${(a.x + b.x) / 2} ${a.y}, ${(a.x + b.x) / 2} ${b.y}, ${b.x - b.w / 2 - 6} ${b.y}`;
            const lit = active === e.from || active === e.to;
            return (
              <path
                key={`${e.from}-${e.to}`}
                d={d}
                className="fig-edge"
                fill="none"
                stroke={lit ? AMBER : 'rgba(255,255,255,0.25)'}
                strokeWidth={lit ? 2.5 : 1.6}
                strokeDasharray={e.dashed ? '7 7' : undefined}
                markerEnd={`url(#${lit ? 'arwa' : 'arw'}-${uid})`}
              />
            );
          })}

          {figure.notes?.map((t) => (
            <text key={t.text} x={t.x} y={t.y} textAnchor="middle" className="fig-note">
              {t.text}
            </text>
          ))}

          {figure.nodes.map((n) => {
            const on = active === n.id;
            const human = n.tone === 'human';
            const lines = n.label.split('\n');
            const blockH = lines.length * LINE_H + (n.sub ? SUB_H : 0);
            const firstY = n.y - blockH / 2 + LINE_H / 2;
            const subY = n.y - blockH / 2 + lines.length * LINE_H + SUB_H / 2 - 2;
            return (
              <g
                key={n.id}
                className="fig-node"
                role="button"
                tabIndex={0}
                aria-label={n.label.replace('\n', ' ')}
                aria-pressed={on}
                onMouseEnter={() => setActive(n.id)}
                onMouseLeave={() => setActive(null)}
                onClick={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                onKeyDown={(ev) => {
                  if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    setActive(n.id);
                  }
                }}
              >
                <rect
                  x={n.x - n.w / 2}
                  y={n.y - n.h / 2}
                  width={n.w}
                  height={n.h}
                  rx={n.shape === 'pill' ? n.h / 2 : 14}
                  fill={n.tone === 'warm' ? '#241D15' : '#1B1C1F'}
                  stroke={on ? AMBER : human ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.24)'}
                  strokeWidth={on ? 2.5 : 1.6}
                  strokeDasharray={human ? '6 6' : undefined}
                  style={on ? { filter: 'drop-shadow(0 0 14px rgba(208,140,74,0.45))' } : undefined}
                />
                {lines.map((ln, i) => (
                  <text
                    key={i}
                    x={n.x}
                    y={firstY + i * LINE_H}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fig-label"
                  >
                    {ln}
                  </text>
                ))}
                {n.sub && (
                  <text
                    x={n.x}
                    y={subY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fig-sub"
                  >
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="post-figure__panel">
        {node ? (
          <>
            <p className="h5-label post-figure__panel-label">{node.label.replace('\n', ' ')}</p>
            <p className="post-figure__detail">{node.detail}</p>
          </>
        ) : (
          <p className="h5-label post-figure__hint">Hover or tap any box to read what it does</p>
        )}
        <p className="post-figure__caption">{figure.caption}</p>
      </figcaption>
    </figure>
  );
}
