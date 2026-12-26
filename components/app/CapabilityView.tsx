'use client';
/**
 * CapabilityView — one capability's own page (owner request: every
 * capability, new and old, opens its own page interactively).
 * Header → lead + body → what I offer (services) → what's included →
 * related work → next capability.
 */
import PageIntro from '@/components/app/PageIntro';
import Reveal from '@/components/app/Reveal';
import Footer from '@/components/app/Footer';
import { ArrowIcon, Icon } from '@/components/icons';
import {
  nextCapability,
  type Capability,
} from '@/content/capabilities';
import { getProject } from '@/content/projects';

export default function CapabilityView({ capability }: { capability: Capability }) {
  const next = nextCapability(capability.slug);
  const related = capability.projectSlugs
    .map((slug) => getProject(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main>
      <PageIntro>
        <section className="container page-header page-header--caps">
          <p className="h5-label cap-intro__label">
            (Capabilities)
            <Icon name={capability.icon} />
          </p>
          <h1>{capability.title}</h1>
          <p className="subtitle">{capability.tagline}</p>
        </section>
      </PageIntro>

      {/* ---- lead + body ------------------------------------------------ */}
      <section
        className="section-sm container"
        style={{ maxWidth: '46em', paddingBottom: 0 }}
      >
        <Reveal>
          <p className="p-big" data-reveal="words">
            {capability.lead}
          </p>
          {capability.body.map((para, i) => (
            <p key={i} data-reveal="words" style={{ marginTop: '1.2em' }}>
              {para}
            </p>
          ))}
        </Reveal>
      </section>

      {/* ---- what I offer (the owner's own sub-items) --------------------- */}
      <section className="section-sm container">
        <div className="section-header" style={{ marginBottom: '2em' }}>
          <div>
            <h2 className="h4">What I offer</h2>
            <p className="h5-label section-header__sub">The services behind the discipline</p>
          </div>
          <p className="section-header__count" aria-hidden="true">
            ({String(capability.services.length).padStart(2, '0')})
          </p>
        </div>
        <Reveal>
          <ol className="cap-services">
            {capability.services.map((s, i) => (
              <li key={s.title} data-reveal="fade">
                <span className="h5-label cap-services__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="cap-services__body">
                  <span className="cap-services__title">{s.title}</span>
                  <span className="cap-services__text">{s.text}</span>
                </span>
                <span className="icon-tile" aria-hidden="true">
                  <Icon name={s.icon} />
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ---- what's included -------------------------------------------- */}
      <section className="section-sm container">
        <div className="section-header" style={{ marginBottom: '2em' }}>
          <div>
            <h2 className="h4">What&apos;s included</h2>
            <p className="h5-label section-header__sub">The work behind the label</p>
          </div>
          <p className="section-header__count" aria-hidden="true">
            ({String(related.length).padStart(2, '0')})
          </p>
        </div>
        <Reveal>
          <ul className="cap-includes">
            {capability.includes.map((item) => (
              <li key={item} data-reveal="fade">
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ---- related work ------------------------------------------------- */}
      {related.length > 0 && (
        <section className="section-sm container">
          <div className="section-header" style={{ marginBottom: '2em' }}>
            <div>
              <h2 className="h4">Related work</h2>
              <p className="h5-label section-header__sub">Where this capability shipped</p>
            </div>
          </div>
          <Reveal>
            <div className="cap-related">
              {related.map((p) => (
                <a
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  className="cap-related__row"
                  data-reveal="fade"
                  data-transition-label={p.title}
                >
                  <span className="cap-related__title">{p.title}</span>
                  <span className="h5-label">{p.field}</span>
                  <span className="cap-related__arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      <a
        href={`/capabilities/${next.slug}`}
        className="case-next"
        data-transition-label={next.title}
      >
        <p className="h5-label case-next__label">(Next capability)</p>
        <p className="case-next__title">
          {next.title}
          <ArrowIcon />
        </p>
      </a>

      <Footer />
    </main>
  );
}
