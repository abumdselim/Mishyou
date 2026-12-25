'use client';
/** ContactView — numbered form + details columns. */
import PageIntro from '@/components/app/PageIntro';
import ContactForm from '@/components/app/ContactForm';
import Footer from '@/components/app/Footer';
import SocialsBand from '@/components/app/SocialsBand';
import { site, socials } from '@/content/site';
import { SocialIcon, Icon, ArrowUpRightIcon } from '@/components/icons';

export default function ContactView() {
  return (
    <main>
      <PageIntro>
        <section className="container page-header">
          <p className="h5-label">(Say hello)</p>
          <h1>
            Let&apos;s build
            <br />
            something.
          </h1>
          <p className="subtitle p-big">
            A website, a platform, or an AI-driven system, tell me what the
            room needs. Replies within 48 hours.
          </p>
        </section>
      </PageIntro>

      <section className="section-sm container">
        <div className="contact-grid">
          <div>
            <ContactForm />
          </div>
          <div className="contact-details">
            <div className="contact-details__item">
              <p className="h5-label contact-details__label">
                <Icon name="mail" />
                Email
              </p>
              <p>
                <a className="text-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>
            <div className="contact-details__item">
              <p className="h5-label contact-details__label">
                <Icon name="pin" />
                Studio
              </p>
              <p>
                Intactic, design-led software company,
                <br />
                Dhaka, Bangladesh &amp; Singapore.
              </p>
              <p style={{ marginTop: '0.6em' }}>
                <a className="text-link" href="https://intactic.net" target="_blank" rel="noreferrer noopener">
                  intactic.net
                  <ArrowUpRightIcon className="ext-arrow" />
                </a>
              </p>
            </div>
            <div className="contact-details__item">
              <p className="h5-label">Social links</p>
              <div className="social-icons" style={{ marginTop: '0.5em' }}>
                {socials.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="social-icon"
                    data-magnetic="social"
                    aria-label={s.label}
                  >
                    <span className="btn-fill" aria-hidden="true" />
                    <SocialIcon name={s.key} />
                  </a>
                ))}
              </div>
            </div>
            <div className="contact-details__item">
              <p className="h5-label contact-details__label">
                <Icon name="globe" />
                Base
              </p>
              <p>
                {site.location}, GMT+6,
                <br />
                working worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SocialsBand />
      <Footer />
    </main>
  );
}
