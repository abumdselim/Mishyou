'use client';
/**
 * CaseView.tsx — case page body: header + once-in intro, cover image,
 * content blocks with per-block bg colours, device frames, next-case CTA.
 */
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import PageIntro from '@/components/app/PageIntro';
import Reveal from '@/components/app/Reveal';
import Footer from '@/components/app/Footer';
import type { Project } from '@/content/projects';
import { ArrowIcon, ArrowUpRightIcon } from '@/components/icons';

export default function CaseView({ project, next }: { project: Project; next: Project }) {
  const nextRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-next__img',
        { y: 90 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: nextRef.current, start: 'top 90%', end: 'bottom 100%', scrub: true },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  const introBlock = project.caseBlocks[0]?.kind === 'text' ? project.caseBlocks[0] : undefined;

  return (
    <main>
      <PageIntro>
        <section className="container page-header">
          <p className="h5-label">({project.field})</p>
          <h1>{project.title}</h1>
          <p className="subtitle p-big">{project.description}</p>
        </section>
      </PageIntro>

      <section className="container case-intro">
        <div className="case-intro__grid">
          <Reveal>
            <div className="case-block__text">
              {introBlock && (
                <>
                  <h2 className="h4">{introBlock.title}</h2>
                  {introBlock.body.map((p, i) => (
                    <p key={i} data-reveal="words" style={{ marginTop: i ? '1.1em' : '0.7em' }}>
                      {p}
                    </p>
                  ))}
                </>
              )}
            </div>
          </Reveal>
          <div className="case-meta">
            <div className="case-meta__item" data-reveal="fade">
              <p className="h5-label">Project</p>
              <p>{project.title}</p>
            </div>
            <div className="case-meta__item" data-reveal="fade">
              <p className="h5-label">Field</p>
              <p>{project.field}</p>
            </div>
            {project.live && (
              <div className="case-meta__item" data-reveal="fade">
                <p className="h5-label">Live</p>
                <p>
                  <a className="text-link" href={project.live} target="_blank" rel="noreferrer noopener">
                    {project.live.replace('https://', '')}
                    <ArrowUpRightIcon className="ext-arrow" />
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="case-image" data-reveal="fade">
          <Image
            src={project.image}
            alt={`${project.title} cover`}
            width={1600}
            height={900}
            priority
            sizes="100vw"
          />
        </div>
      </section>

      {project.caseBlocks.slice(1).map((block, i) => (
        <CaseBlock block={block} key={i} />
      ))}

      <a
        href={`/work/${next.slug}`}
        className="case-next"
        ref={nextRef}
        data-transition-label={next.title}
      >
        <p className="h5-label case-next__label">(Next project)</p>
        <p className="case-next__title">
          {next.title}
          <ArrowIcon />
        </p>
        <span className="case-next__img">
          <Image src={next.image} alt="" width={1100} height={825} sizes="16vw" />
        </span>
      </a>

      <Footer />
    </main>
  );
}

function CaseBlock({ block }: { block: Project['caseBlocks'][number] }) {
  if (block.kind === 'text') {
    return (
      <section
        className="case-block case-block--text"
        style={block.bg ? { background: block.bg } : undefined}
      >
        <div className="container">
          <Reveal>
            <div className="case-block__text">
              <h3>{block.title}</h3>
              {block.body.map((p, i) => (
                <p key={i} data-reveal="words">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (block.kind === 'logo') {
    return (
      <section className="case-block case-block--image" style={{ background: '#141517' }}>
        <div className="container">
          <div className="case-image" data-reveal="fade">
            <Image src={block.image} alt={block.note ?? 'Brand'} width={1600} height={900} sizes="100vw" />
          </div>
          {block.note && (
            <p className="case-caption p-small" style={{ color: 'rgba(255,255,255,.55)' }}>
              {block.note}
            </p>
          )}
        </div>
      </section>
    );
  }

  const isDevice = block.variant === 'device';
  return (
    <section
      className={`case-block case-block--${isDevice ? 'device' : 'image'}`}
      style={block.bg && !isDevice ? { background: block.bg } : undefined}
    >
      <div className="container">
        <div
          data-reveal="fade"
          style={{
            maxWidth: isDevice ? '62em' : undefined,
            marginInline: isDevice ? 'auto' : undefined,
          }}
        >
          {isDevice ? (
            <div className="device-frame">
              <div className="device-frame__bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <Image
                src={block.image}
                alt={block.caption ?? ''}
                width={1100}
                height={825}
                sizes="(max-width: 720px) 100vw, 62em"
              />
            </div>
          ) : (
            <div className="case-image">
              <Image src={block.image} alt={block.caption ?? ''} width={1100} height={825} sizes="100vw" />
            </div>
          )}
          {block.caption && <p className="case-caption p-small">{block.caption}</p>}
        </div>
      </div>
    </section>
  );
}
