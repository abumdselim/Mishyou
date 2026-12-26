'use client';
/**
 * About page — header, portrait + story, "What I do" services with the
 * white → #E9EAEB background scrub (research §A 21).
 */
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import PageIntro from '@/components/app/PageIntro';
import Reveal from '@/components/app/Reveal';
import Footer from '@/components/app/Footer';
import { site } from '@/content/site';
import { Icon, type IconName } from '@/components/icons';

const services: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Design',
    icon: 'nib',
    text: 'Brand, product and interface design that starts with positioning: the visual language your company can keep using after launch.',
  },
  {
    title: 'Development',
    icon: 'web',
    text: 'Full-stack engineering with TypeScript, React and Node, from marketing sites to platforms that run entire operations.',
  },
  {
    title: 'AI Systems',
    icon: 'chip',
    text: 'Applied AI that earns its place: offline-friendly, on-device where it matters, always explainable to the people using it.',
  },
  {
    title: 'Product Strategy',
    icon: 'plan',
    text: 'Venture building through Intactic: research, validation and shipping products like Ongko and Ainangon end to end.',
  },
];

export default function AboutPage() {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // about bg scrub: white → #E9EAEB across the services section (§A 21)
    const el = servicesRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { backgroundColor: '#FFFFFF' },
        {
          backgroundColor: '#E9EAEB',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom 40%', scrub: true },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main>
      <PageIntro>
        <section className="container page-header">
          <p className="h5-label">(The short version)</p>
          <h1>
            A developer who
            <br />
            builds companies.
          </h1>
          <p className="subtitle p-big">
            {site.name}, {site.role} of Intactic.
          </p>
        </section>
      </PageIntro>

      <section className="section container">
        <div className="about-grid">
          <div className="about-grid__image" data-reveal="fade">
            <Image
              src="/images/about-river.webp"
              alt={`${site.name} by the river in Chattogram`}
              width={1100}
              height={1375}
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </div>
          <Reveal>
            <div className="about-grid__text">
              <p className="p-big" data-reveal="words">
                I&apos;m a wanderer who writes software. These days I&apos;m the
                founder of Intactic, a design-led software company from Dhaka,
                Bangladesh and Singapore, where strategy, design, engineering
                and AI sit under one roof.
              </p>
              <p data-reveal="fade">
                Before Intactic, I spent years engineering software independently
                for clients around the world, shipping products across time
                zones and learning what actually survives contact with real
                users. That period built the conviction behind the company:
                great software comes from one team owning the whole problem.
              </p>
              <p data-reveal="fade">
                Intactic&apos;s vision is simple to say and hard to do: build
                ventures and client work with the same care: Ongko brings
                offline-first, AI-driven management to shops; Ainangon brings
                that discipline to advocates and their chambers. Care, passion
                and professionalism are not slogans there; they are acceptance
                criteria.
              </p>
              <p data-reveal="fade">
                Outside the editor, I&apos;m still wandering: {site.location},
                GMT+6, and wherever the next interesting problem lives.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div ref={servicesRef} className="bg-scrub">
        <section className="section container" aria-label="What I do">
          <div className="section-header">
            <div>
              <p className="h5-label">(Capabilities)</p>
              <h2 className="h2">What I do</h2>
            </div>
            <p className="section-header__count" aria-hidden="true">(04)</p>
          </div>
          <Reveal>
            <div className="services-list">
              {services.map((s, i) => (
                <div className="service-row" key={s.title} data-reveal="fade">
                  <span className="index">0{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                  <span className="icon-tile" aria-hidden="true">
                    <Icon name={s.icon} />
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      </div>

      <Footer />
    </main>
  );
}
