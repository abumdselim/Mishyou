#!/usr/bin/env python3
"""v3.2 infra — PostView renders inline images + interactive PostFigure
diagrams; CSS for the figure frame (scrollable canvas, detail panel),
inline images and captions."""

# ---------- PostView.tsx ----------
p = 'components/app/PostView.tsx'
s = open(p).read()

s = s.replace(
    """import { posts, type Post } from '@/content/posts';""",
    """import { posts, type Post } from '@/content/posts';
import PostFigure from '@/components/app/PostFigure';""")

s = s.replace(
    """                {section.paragraphs.map((p, j) => (
                  <p key={j} data-reveal="words" style={{ marginTop: j ? '1.2em' : 0 }}>
                    {p}
                  </p>
                ))}
              </section>""",
    """                {section.paragraphs.map((p, j) => (
                  <p key={j} data-reveal="words" style={{ marginTop: j ? '1.2em' : 0 }}>
                    {p}
                  </p>
                ))}
                {section.image && (
                  <figure className="post-inline" data-reveal="fade">
                    <Image
                      src={section.image.src}
                      alt=""
                      width={1200}
                      height={640}
                      sizes="(max-width: 840px) 100vw, 44em"
                    />
                    <figcaption className="post-figure__caption">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}
                {section.figure && <PostFigure figure={section.figure} />}
              </section>""")
assert 'PostFigure figure=' in s
open(p, 'w').write(s)
print('PostView ok')

# ---------- globals.css ----------
p = 'app/globals.css'
s = open(p).read()

css = """
/* ---- post body visuals (v3.2): inline illustrations + interactive
   architecture diagrams (PostFigure) ---- */
.post-inline {
  margin-top: 2.2em;
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.02);
  padding: clamp(0.6em, 1.5vw, 1em);
}

.post-inline img {
  display: block;
  width: 100%;
  height: auto;
}

.post-figure {
  margin-top: 2.2em;
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.02);
  padding: clamp(0.7em, 1.8vw, 1.2em) clamp(0.7em, 1.8vw, 1.2em) 1em;
}

/* the canvas keeps a readable minimum width; phones swipe inside the
   frame instead of squinting at shrunken labels (wide-table pattern) */
.post-figure__scroll {
  overflow-x: auto;
  scrollbar-width: thin;
  -webkit-overflow-scrolling: touch;
}

.post-figure__scroll svg {
  display: block;
  width: 100%;
  height: auto;
}

.fig-edge {
  transition: stroke 0.25s ease, stroke-width 0.25s ease;
}

.fig-node {
  cursor: pointer;
  outline: none;
}

.fig-node rect {
  transition: stroke 0.25s ease, fill 0.25s ease;
}

.fig-node text {
  pointer-events: none;
  user-select: none;
}

.fig-label {
  fill: #ecebef;
  font-size: 27px;
  font-weight: 600;
}

.fig-sub {
  fill: #a6a8ae;
  font-size: 20px;
}

.fig-note {
  fill: rgba(235, 236, 240, 0.45);
  font-size: 21px;
  letter-spacing: 5px;
}

.post-figure__panel {
  margin-top: 0.9em;
  border-top: 1px solid var(--color-border);
  padding-top: 0.9em;
}

.post-figure__panel-label {
  color: #ecebef;
}

.post-figure__hint {
  color: rgba(235, 236, 240, 0.5);
}

.post-figure__detail {
  margin-top: 0.5em;
  color: var(--color-text-soft);
  line-height: 1.6;
  font-size: 0.92em;
}

.post-figure__caption,
.post-inline figcaption {
  margin-top: 0.8em;
  color: rgba(235, 236, 240, 0.45);
  font-size: 0.78em;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

@media (prefers-reduced-motion: reduce) {
  .fig-edge,
  .fig-node rect {
    transition: none;
  }
}
"""
open(p, 'a').write(css)
print('css ok')
