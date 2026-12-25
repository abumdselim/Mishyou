'use client';
/**
 * CapabilityView — one capability's own page (owner request: every
 * capability, new and old, opens its own page interactively).
 * Header → lead + body → what's included → related work → next capability.
 */
import PageIntro from '@/components/app/PageIntro';
import Reveal from '@/components/app/Reveal';
import Footer from '@/components/app/Footer';
import { ArrowIcon } from '@/components/icons';
import {
  capabilities,
  nextCapability,
  type Capability,
} from '@/content/capabilities';
import { getProject } from '@/content/projects';

export default function CapabilityView({ capability }: { capability: Capability }) {
  const idx = capabilities.findIndex((c) => c.slug === capability.slug);
  const num = String(idx + 1).padStart(2, '0');
  const next = nextCapability(capability.slug);
  const related = capability.projectSlugs
    .map((slug) => getProject(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main>
      <PageIntro>
        <section className="container page-header">
          <p className="h5-label">Capabilities / {num}</p>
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

      {/* ---- what's included -------------------------------------------- */}
      <section className="section-sm container">
        <div className="section-header" style={{ marginBottom: '2em' }}>
          <div>
            <h2 className="h4">What&apos;s included</h2>
            <p className="h5-label section-header__sub">The work behind the label</p>
          </div>
        </div>
        <Reveal>
          <ul className="cap-includes">
            {capability.includes.map((item, i) => (
              <li key={item} data-reveal="fade">
                <span className="h5-label">{String(i + 1).padStart(2, '0')}</span>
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
