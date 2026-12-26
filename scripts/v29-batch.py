#!/usr/bin/env python3
"""v2.9 polish batch — editorial counters, hero status, scrollbar,
service-title bump, capability intro icons."""
import re

# ---------- 1. content: discipline icon keys -------------------------------
p = 'content/capabilities.ts'
s = open(p).read()
s = s.replace(
    """export type Capability = {
  slug: string;
  title: string;""",
    """export type Capability = {
  slug: string;
  icon: IconName;
  title: string;""",
    1)
# add icon to each discipline (find the slug lines)
pairs = [
    ("    slug: 'design-development',", "    slug: 'design-development',\n    icon: 'web',"),
    ("    slug: 'automation-ai',", "    slug: 'automation-ai',\n    icon: 'chip',"),
    ("    slug: 'consultancy',", "    slug: 'consultancy',\n    icon: 'advisory',"),
]
for a, b in pairs:
    assert a in s, a
    s = s.replace(a, b, 1)
open(p, 'w').write(s)
print('content ok')

# ---------- 2. CapabilityView: intro icon + dynamic counters ---------------
p = 'components/app/CapabilityView.tsx'
s = open(p).read()
s = s.replace(
    "import { ArrowIcon, Icon } from '@/components/icons';",
    "import { ArrowIcon, Icon } from '@/components/icons';")
s = s.replace(
    """          <p className="h5-label">Capabilities</p>
          <h1>{capability.title}</h1>""",
    """          <p className="h5-label cap-intro__label">
            (Capabilities)
            <Icon name={capability.icon} />
          </p>
          <h1>{capability.title}</h1>""")
# dynamic count after the services section-header
s = s.replace(
    """            <p className="h5-label section-header__sub">The services behind the discipline</p>
          </div>""",
    """            <p className="h5-label section-header__sub">The services behind the discipline</p>
          </div>
          <p className="section-header__count" aria-hidden="true">
            ({String(capability.services.length).padStart(2, '0')})
          </p>""")
# dynamic count on related work header — find its structure first
assert 'The work behind the label' in s
s = s.replace(
    """            <p className="h5-label section-header__sub">The work behind the label</p>
          </div>""",
    """            <p className="h5-label section-header__sub">The work behind the label</p>
          </div>
          <p className="section-header__count" aria-hidden="true">
            ({String(related.length).padStart(2, '0')})
          </p>""")
open(p, 'w').write(s)
print('capabilityview ok — related var:', 'related' in s)

# ---------- 3. home page counts --------------------------------------------
p = 'app/page.tsx'
s = open(p).read()
s = s.replace(
    """            <h2 className="h2">Capabilities</h2>
            <p className="h5-label section-header__sub">What I do &amp; what I offer to do</p>
          </div>""",
    """            <h2 className="h2">Capabilities</h2>
            <p className="h5-label section-header__sub">What I do &amp; what I offer to do</p>
          </div>
          <p className="section-header__count" aria-hidden="true">(03)</p>""")
s = s.replace(
    """            <h2 className="h2">Projects</h2>
            <p className="section-header__sub-bold">That I built, teams I lead</p>
          </div>""",
    """            <h2 className="h2">Projects</h2>
            <p className="section-header__sub-bold">That I built, teams I lead</p>
          </div>
          <p className="section-header__count" aria-hidden="true">(03)</p>""")
s = s.replace(
    """            <p className="h5-label section-header__sub">Case studies, Blogs &amp; Opinions</p>
          </div>""",
    """            <p className="h5-label section-header__sub">Case studies, Blogs &amp; Opinions</p>
          </div>
          <p className="section-header__count" aria-hidden="true">(03)</p>""")
open(p, 'w').write(s)
print('home ok')

# ---------- 4. about page count --------------------------------------------
p = 'app/about/page.tsx'
s = open(p).read()
s = s.replace(
    """              <h2 className="h2">What I do</h2>
            </div>""",
    """              <h2 className="h2">What I do</h2>
            </div>
            <p className="section-header__count" aria-hidden="true">(04)</p>""")
open(p, 'w').write(s)
print('about ok')

# ---------- 5. HomeHero: availability status -------------------------------
p = 'components/app/HomeHero.tsx'
s = open(p).read()
s = s.replace(
    """        <div className="hero__role" data-hero-role data-hero-fade>
          <h1 className="h4">""",
    """        <div className="hero__role" data-hero-role data-hero-fade>
          <p className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            Available for new projects
          </p>
          <h1 className="h4">""")
open(p, 'w').write(s)
print('hero ok')
