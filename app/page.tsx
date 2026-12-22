import HomeHero from '@/components/app/HomeHero';
import WorkList from '@/components/app/WorkList';
import Marquee from '@/components/app/Marquee';
import PostGrid from '@/components/app/PostGrid';
import SocialsBand from '@/components/app/SocialsBand';
import Footer from '@/components/app/Footer';
import Reveal from '@/components/app/Reveal';
import { ArrowIcon } from '@/components/icons';
import { researchAreas, site } from '@/content/site';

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

      {/* ---- works ------------------------------------------------------- */}
      <section className="section container" id="works" aria-label="Works">
        <div className="section-header">
          <h2 className="h2">Works</h2>
        </div>
        <WorkList />
        <div className="u-left mt-cta">
          <a href="/work" className="btn-click" data-magnetic="pill" data-fill data-transition-label="Work">
            <span className="btn-fill" aria-hidden="true" />
            <span data-magnetic-label>Explore More Projects</span>
            <ArrowIcon />
          </a>
        </div>
      </section>

      {/* ---- services marquee --------------------------------------------- */}
      <Marquee />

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

      {/* ---- researches & collaborations ----------------------------------- */}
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

      {/* ---- socials -------------------------------------------------------- */}
      <SocialsBand />

      <Footer />
    </main>
  );
}
