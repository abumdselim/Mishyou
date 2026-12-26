#!/usr/bin/env python3
"""v3.0 batch — owner feedback fixes + Standby.im project entry.

1. Projects sub-line to the h5-label weight (same as other sections)
2. Remove ALL section-header counters (home x3, about, capability pages x2)
   + their CSS rule (no dead code)
3. Explore More CTA under the Capabilities section on home
4. Standby.im as the fourth project — content sourced from the owner's own
   blueprint package (sby-main), facts verified from README/SDD
5. .case-image img height:auto (real aspect ratio for the wide diagrams)
"""
import re

# ---------- 1+2. app/page.tsx ----------------------------------------------
p = 'app/page.tsx'
s = open(p).read()
s = s.replace(
    '<p className="section-header__sub-bold">That I built, teams I lead</p>',
    '<p className="h5-label section-header__sub">That I built, teams I lead</p>')
assert 'section-header__count' not in s or s.count('section-header__count') == 3
s = s.replace('''
          <p className="section-header__count" aria-hidden="true">(03)</p>''', '')
assert 'section-header__count' not in s

# 3. Explore More under Capabilities (same CTA pattern as Projects)
s = s.replace(
    '''        <CapabilityList />
      </section>''',
    '''        <CapabilityList />
        <div className="u-left mt-cta">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/capabilities" className="btn-click" data-magnetic="pill" data-fill data-transition-label="Capabilities">
            <span className="btn-fill" aria-hidden="true" />
            <span data-magnetic-label>Explore More Capabilities</span>
            <ArrowIcon />
          </a>
        </div>
      </section>''')
open(p, 'w').write(s)
print('page.tsx ok')

# ---------- 2. about page counter ------------------------------------------
p = 'app/about/page.tsx'
s = open(p).read()
s = re.sub(r"\n\s*<p className=\"section-header__count\"[^>]*>\(04\)</p>", '', s)
assert 'section-header__count' not in s
open(p, 'w').write(s)
print('about ok')

# ---------- 2. CapabilityView dynamic counters ------------------------------
p = 'components/app/CapabilityView.tsx'
s = open(p).read()
s = re.sub(
    r"\n\s*<p className=\"section-header__count\" aria-hidden=\"true\">\n\s*\(\{String\(capability\.services\.length\)\.padStart\(2, '0'\)\}\)\n\s*</p>",
    '', s)
s = re.sub(
    r"\n\s*<p className=\"section-header__count\" aria-hidden=\"true\">\n\s*\(\{String\(related\.length\)\.padStart\(2, '0'\)\}\)\n\s*</p>",
    '', s)
assert 'section-header__count' not in s
open(p, 'w').write(s)
print('capabilityview ok')

# ---------- 2+5. globals.css ------------------------------------------------
p = 'app/globals.css'
s = open(p).read()
s = s.replace('''
.section-header__count {
  font-size: 0.8em;
  letter-spacing: 0.12em;
  color: var(--color-text-soft);
  font-variant-numeric: tabular-nums;
  align-self: flex-end;
  padding-bottom: 0.45em;
}
''', '')
assert 'section-header__count' not in s

# sub-bold rule is dead now (owner: same weight as other sections)
s = s.replace('''
/* owner request: the projects section subtitle sits under the heading in a
   genuinely bold face (replaces the tiny label pattern) */
.section-header__sub-bold {
  display: block;
  margin-top: 0.4em;
  font-size: clamp(1.05em, 1.5vw, 1.35em);
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.3;
  color: var(--color-text);
}
''', '\n')
assert 'sub-bold' not in s

# real aspect ratio for case images (wide engineering diagrams)
s = s.replace('''.case-image img {
  width: 100%;
  object-fit: cover;
}''', '''.case-image img {
  width: 100%;
  height: auto;
  object-fit: cover;
}''')
open(p, 'w').write(s)
print('css ok')

# ---------- 4. projects.ts: Standby.im --------------------------------------
p = 'content/projects.ts'
s = open(p).read()
if "slug: 'standby'" not in s:  # idempotent guard
  standby = '''
  {
    slug: 'standby',
    title: 'Standby.im',
    field: 'SaaS Product',
    tagline: 'Your Telegram is your helpdesk',
    image: '/images/project-standby.webp',
    description:
      'A website chat widget whose inbox is Telegram — visitor messages land in the owner\\u2019s Telegram in under a second, live at standby.im.',
    live: 'https://standby.im',
    caseBlocks: [
      {
        kind: 'text',
        title: 'Your Telegram is your helpdesk',
        body: [
          'Standby is a website chat widget whose inbox is Telegram. A visitor opens the chat on any site, the message lands in the owner\\u2019s Telegram instantly, and a reply typed under that notification routes back to the exact visitor\\u2019s window in under a second. No second app to open, no separate inbox to babysit.',
          'It is live today at standby.im: registration, the Mini App dashboard, team answering and premium self-serve checkout, all running on a single Cloudflare Worker at a monthly cost of zero.',
        ],
      },
      {
        kind: 'image',
        image: '/images/project-standby-widget.webp',
        variant: 'device',
        caption: 'The live demo on standby.im — a real visitor message in flight, delivered with the double tick; the answer comes back from Telegram.',
      },
      {
        kind: 'text',
        title: 'Built so a customer message is never lost',
        body: [
          'Every message is durable in D1 before Telegram is ever called. If Telegram is down, a D1 outbox with exponential backoff keeps reconciling for 24 hours — a crash or an outage loses nothing.',
          'Routing is an invariant, not a guard: one visitor message equals one notification equals one stored telegram_message_id, and replies route only by the anchor they reply to. The broadcast-reply bug that haunts this category is structurally impossible here. Multi-tenancy was in the first schema — every row keys to a site, every query is owner-scoped.',
        ],
      },
      {
        kind: 'image',
        image: '/images/standby-flow.webp',
        caption: 'Anatomy of one message: the steps between a visitor\\u2019s keyboard and the owner\\u2019s Telegram, and back.',
      },
      {
        kind: 'image',
        image: '/images/standby-architecture.webp',
        caption: 'The whole system: one Worker, three stores with three contracts, Telegram as the only external dependency.',
      },
      {
        kind: 'text',
        title: 'Honest capacity, measured not modeled',
        body: [
          'The synthetic load test runs the real handlers against real D1 and audits the live schema: ten rows written per visitor message, twenty-one per full round-trip. That math means the free-tier cap of 100k rows written per day buys roughly 4,700 round-trips a day, about ten thousand visitor messages.',
          'The plan split keeps the promise honest: Free covers 100 visitor messages a day with compressed photos; Premium unlocks fair-use unlimited messaging, full-quality media up to 8 MB, 365-day history, team answering and the monthly Telegram report with CSV and HTML exports.',
        ],
        bg: '#E9EAEB',
      },
      {
        kind: 'logo',
        image: '/images/standby-lockup.webp',
        note: 'The Standby mark: the hexagon stands for stability, the diagonal band for the transition between the two planes, visitor and owner.',
      },
    ],
  },
];
'''.replace('\\u2019', '\u2019')
s = s.replace('''
];
''', standby, 1)
assert "slug: 'standby'" in s
open(p, 'w').write(s)
print('projects ok')
