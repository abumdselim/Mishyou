import HomeHero from '@/components/app/HomeHero';
import WorkList from '@/components/app/WorkList';
import CapabilityList from '@/components/app/CapabilityList';
import PostGrid from '@/components/app/PostGrid';
import SocialsBand from '@/components/app/SocialsBand';
import Footer from '@/components/app/Footer';
import Reveal from '@/components/app/Reveal';
import { ArrowIcon } from '@/components/icons';
import { researchAreas } from '@/content/site';

/** Owner (2026-12-25): hide the Researches & Collaborations section for
 *  now — flip to true to bring it back. Content stays in content/site.ts. */
const SHOW_RESEARCH_SECTION = false;

export default function HomePage() {
  return (
    <main>
      <HomeHero />

      {/* ---- intro: what I do, no "About me" heading (owner instruction) --- */}
      <section className="section container intro">
        <Reveal>
          <p className="p-big" data-reveal="words">
            I&apos;m the founder of Intactic, a design-led software company from
            Dhaka and Singapore. I design and engineer websites, SaaS platforms
            and AI-driven systems: products built with care, from first sketch
            to production.
          </p>
        </Reveal>
        <div className="intro__cta">
          <a href="/about" className="btn-click" data-magnetic="pill" data-fill data-transition-label="About">
            <span className="btn-fill" aria-hidden="true" />
            <span data-magnetic-label>Explore More</span>
            <ArrowIcon />
          </a>
        </div>
      </section>

      {/* ---- capabilities (owner request: before the projects) ----------- */}
      <section className="section container" id="capabilities" aria-label="Capabilities">
        <div className="section-header">
          <div>
            <h2 className="h2">Capabilities</h2>
            <p className="h5-label section-header__sub">What I do &amp; what I offer to do</p>
          </div>
        </div>
        <CapabilityList />
        <div className="u-left mt-cta">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/capabilities" className="btn-click" data-magnetic="pill" data-fill data-transition-label="Capabilities">
            <span className="btn-fill" aria-hidden="true" />
            <span data-magnetic-label>Explore More Capabilities</span>
            <ArrowIcon />
          </a>
        </div>
      </section>

      {/* ---- projects ------------------------------------------------------ */}
      <section className="section container" id="works" aria-label="Projects">
        <div className="section-header">
          <div>
            <h2 className="h2">Projects</h2>
            <p className="h5-label section-header__sub">That I built, teams I lead</p>
          </div>
        </div>
        <WorkList />
        <div className="u-left mt-cta">
          {/* plain <a> on purpose: the curtain transition controller
              (lib/transition.ts) intercepts anchor clicks — same pattern
              as every other internal link on the site */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/work" className="btn-click" data-magnetic="pill" data-fill data-transition-label="Projects">
            <span className="btn-fill" aria-hidden="true" />
            <span data-magnetic-label>Explore More Projects</span>
            <ArrowIcon />
          </a>
        </div>
      </section>

      {/* ---- services marquee: REMOVED (owner 2026-12-25: it did nothing
           for him and he asked why it was kept — the capabilities section
           now carries the services story) ------------------------------- */}

      {/* ---- writings ------------------------------------------------------ */}
      <section className="section container" id="writings" aria-label="Writing">
        <div className="section-header">
          <div>
            <h2 className="h2">Writings</h2>
            <p className="h5-label section-header__sub">Case studies, Blogs &amp; Opinions</p>
          </div>
        </div>
        <PostGrid />
      </section>

      {/* ---- researches & collaborations (hidden — SHOW_RESEARCH_SECTION) --- */}
      {SHOW_RESEARCH_SECTION && (
      <section className="section container" id="research" aria-label="Research and collaborations">
        <div className="research-grid">
          <Reveal>
            <div>
              <h2 className="h2">
                Researches &amp;
                <br />
                Collaborations
              </h2>
              <p className="p-big" data-reveal="words" style={{ marginTop: '1.2em', fontSize: 'clamp(1.15em,1.8vw,1.5em)' }}>
                The questions behind the products, and the people I&apos;d like
                to answer them with.
              </p>
              <p style={{ marginTop: '1.6em', color: 'var(--color-text-soft)' }}>
                Open to research collaborations and joint ventures, through{' '}
                <a className="text-link" href="https://intactic.net" target="_blank" rel="noreferrer noopener">
                  Intactic
                </a>
                . <a className="text-link" href="/contact" data-transition-label="Contact">Get in touch</a>.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="research-list">
              {researchAreas.map((area, i) => (
                <div className="research-item" key={area.title} data-reveal="fade">
                  <span className="index">0{i + 1}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      )}

      {/* ---- socials -------------------------------------------------------- */}
      <SocialsBand />

      <Footer />
    </main>
  );
}
