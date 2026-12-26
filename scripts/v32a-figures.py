#!/usr/bin/env python3
"""v3.2a — inline figures for the three new Writing posts.

Writes three hand-coded SVG diagrams (public/images/) in the site's
editorial language: transparent ground, hairline strokes, soft white
labels, one amber accent. SVG text renders as real text, so it stays
crisp at every width. Also teaches PostView to render an optional
per-section figure and adds the .post-figure styles.
"""

# ---------- shared SVG vocabulary -------------------------------------------
INK = '#E8E9ED'
SOFT = '#9DA0A8'
AMBER = '#D08C4A'
LINE = 'rgba(255,255,255,0.30)'
LINE_SOFT = 'rgba(255,255,255,0.16)'
FONT = 'ui-sans-serif, system-ui, sans-serif'


def label(x, y, text, size=24, fill=INK, anchor='start', ls='1', weight=600):
    lsattr = f' letter-spacing="{ls}"'
    if ls in (None, '0'):
        lsattr = ''
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" '
            f'fill="{fill}" text-anchor="{anchor}"{lsattr} '
            f'font-weight="{weight}">{text}</text>')


def sub(x, y, text, size=19, fill=SOFT, anchor='start'):
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" '
            f'fill="{fill}" text-anchor="{anchor}" letter-spacing="0.5">{text}</text>')


def box(x, y, w, h, stroke=LINE, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" '
            f'fill="rgba(255,255,255,0.03)" stroke="{stroke}"{d}/>')


def arrow(x1, y1, x2, y2, stroke=LINE):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" '
            f'stroke="{stroke}" stroke-width="1.5"/>')


def head(x, y, text):
    return label(x, y, text, size=23, fill=INK, ls='3')


# ---------- figure 1: the portfolio loop ------------------------------------
def fig_portfolio():
    cx, cy, r = 600, 330, 215
    pts = [(cx, cy - r), (cx + r * 0.87, cy - r * 0.35), (cx + r * 0.55, cy + r * 0.9),
           (cx - r * 0.55, cy + r * 0.9), (cx - r * 0.87, cy - r * 0.35)]
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" role="img">']
    # the loop ring
    s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{LINE_SOFT}" stroke-width="1.5"/>')
    s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{AMBER}" stroke-width="1.5" '
             f'stroke-dasharray="90 1250" transform="rotate(-90 {cx} {cy})"/>')
    steps = [('Do the work', 'the real thing, finished'),
             ('Write the story', 'problem, constraint, decision'),
             ('Show it publicly', 'one link you own'),
             ('Earn trust', 'strangers pre-verify you'),
             ('Better work arrives', 'inbound, anchored, warmer')]
    for i, ((px, py), (t, sub_t)) in enumerate(zip(pts, steps)):
        s.append(f'<circle cx="{px}" cy="{py}" r="5" fill="{AMBER if i == 2 else INK}"/>')
        dy = -34 if py < cy else 52
        anchor = 'middle' if abs(px - cx) < r * 0.6 else ('start' if px > cx else 'end')
        s.append(label(px, py + dy, t, anchor=anchor))
        s.append(sub(px, py + dy + 26, sub_t, anchor=anchor))
    s.append(label(cx, cy - 8, 'THE', size=21, fill=SOFT, anchor='middle', ls='4'))
    s.append(label(cx, cy + 30, 'PORTFOLIO LOOP', size=26, fill=INK, anchor='middle', ls='4'))
    s.append('</svg>')
    return ''.join(s)


# ---------- figure 2: the Cloudflare free stack ------------------------------
def fig_cloudflare():
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" role="img">']
    # visitor
    s.append(box(60, 265, 240, 110))
    s.append(label(80, 310, 'Visitor'))
    s.append(sub(80, 338, 'anywhere on earth'))
    s.append(arrow(300, 320, 420, 320))
    s.append(label(360, 300, '1', size=19, fill=AMBER, anchor='middle'))
    # edge column
    s.append(box(420, 235, 280, 170, stroke=AMBER))
    s.append(label(445, 285, 'Cloudflare edge'))
    s.append(sub(445, 313, 'free DNS, SSL, cache'))
    s.append(sub(445, 340, 'your domain lives here'))
    # services
    svcs = [('Pages', 'the site: static, unlimited requests'),
            ('Workers', 'the API: 100,000 requests a day'),
            ('R2', 'the files: 10 GB, zero egress fees'),
            ('Email Routing', 'the inbox: forwarding, free')]
    y0 = 105
    for i, (t, d) in enumerate(svcs):
        y = y0 + i * 115
        s.append(box(820, y, 320, 92))
        s.append(label(845, y + 38, t))
        s.append(sub(845, y + 64, d, size=17))
        s.append(arrow(700, 320, 820, y + 46))
        s.append(label(760, y + 34, str(i + 2), size=19, fill=AMBER, anchor='middle'))
    s.append(label(600, 590, 'ONE ACCOUNT, ONE EVENING, NO CARD CHARGED', size=20,
                   fill=SOFT, anchor='middle', ls='4'))
    s.append('</svg>')
    return ''.join(s)


# ---------- figure 3: the reasoning pipeline ---------------------------------
def fig_pipeline():
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" role="img">']
    y = 265
    steps = [('The question', 'what the user actually asked'),
             ('Your knowledge', 'only the documents you allow'),
             ('Your policy', 'the rules you would hand a new hire'),
             ('The model', 'an API call, the smallest part'),
             ('Your guardrails', 'confidence checks, hard triggers')]
    x0, w, gap = 55, 200, 34
    for i, (t, d) in enumerate(steps):
        x = x0 + i * (w + gap)
        stroke = AMBER if i in (2, 4) else LINE
        s.append(box(x, y, w, 110, stroke=stroke))
        s.append(label(x + 16, y + 44, t, size=21))
        s.append(sub(x + 16, y + 72, d, size=15.5))
        if i < 4:
            s.append(arrow(x + w, y + 55, x + w + gap, y + 55))
    # outcome branch
    x_end = x0 + 4 * (w + gap) + w
    s.append(arrow(x_end, y + 40, x_end + 30, 170))
    s.append(arrow(x_end, y + 75, x_end + 30, 470))
    s.append(box(x_end + 32, 130, 250, 80, stroke=LINE))
    s.append(label(x_end + 52, 165, 'Answer', size=21))
    s.append(sub(x_end + 52, 192, 'grounded in your text', size=16))
    s.append(box(x_end + 32, 435, 250, 80, dash='7 6'))
    s.append(label(x_end + 52, 470, 'Escalate', size=21))
    s.append(sub(x_end + 52, 497, 'a human, politely, fast', size=16))
    s.append(label(600, 590, 'THE MODEL DRAFTS, YOUR LOGIC DECIDES', size=20,
                   fill=SOFT, anchor='middle', ls='4'))
    s.append('</svg>')
    return ''.join(s)


figs = {
    'public/images/figure-portfolio-loop.svg': fig_portfolio(),
    'public/images/figure-cloudflare-stack.svg': fig_cloudflare(),
    'public/images/figure-reasoning-pipeline.svg': fig_pipeline(),
}
for path, svg in figs.items():
    open(path, 'w').write(svg)
    print('wrote', path, len(svg), 'bytes')

# ---------- PostView: optional per-section figure ----------------------------
p = 'components/app/PostView.tsx'
s = open(p).read()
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
                {section.figure && (
                  <figure className="post-figure" data-reveal="fade">
                    {/* plain <img> on purpose: hand-coded SVG diagrams are
                        served as-is, no raster pipeline touches them */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={section.figure.src} alt={section.figure.caption} />
                    <figcaption className="h5-label">{section.figure.caption}</figcaption>
                  </figure>
                )}
              </section>""")
assert 'post-figure' in s
open(p, 'w').write(s)
print('PostView ok')

# ---------- posts.ts: teach the body type the figure field -------------------
p = 'content/posts.ts'
s = open(p).read()
s = s.replace(
    "  body: { heading?: string; paragraphs: string[] }[];",
    "  body: { heading?: string; paragraphs: string[]; figure?: { src: string; caption: string } }[];")
assert 'figure?: { src: string; caption: string }' in s
open(p, 'w').write(s)
print('posts type ok')

# ---------- CSS ---------------------------------------------------------------
p = 'app/globals.css'
s = open(p).read()
s = s.replace(
    """/* CTA row — one primary action, one quiet ghost */""",
    """/* article figures — the hand-coded SVG diagrams sit in a hairline frame,
   captioned like the rest of the editorial system */
.post-figure {
  margin-top: 2.4em;
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.02);
  padding: clamp(1em, 2.5vw, 1.6em);
}

.post-figure img {
  display: block;
  width: 100%;
  height: auto;
}

.post-figure figcaption {
  margin-top: 1em;
  color: var(--color-text-soft);
}

/* CTA row — one primary action, one quiet ghost */""")
assert '.post-figure' in s
open(p, 'w').write(s)
print('css ok')
