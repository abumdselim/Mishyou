'use client';
/**
 * SocialsBand.tsx — the "Elsewhere" section: icon-only social buttons.
 * Owner instruction: icons only, click goes straight to the profile.
 */
import { socials } from '@/content/site';
import { SocialIcon } from '@/components/icons';

export default function SocialsBand() {
  return (
    <section className="section-sm container on-light" aria-label="Social media">
      <div className="section-header" style={{ marginBottom: 'clamp(1.8em, 5vh, 3em)' }}>
        <div>
          <p className="h5-label">(Elsewhere)</p>
          <h2 className="h3">Find me around</h2>
        </div>
      </div>
      <div className="social-icons">
        {socials.map((s) => (
          <a
            key={s.key}
            href={s.href}
            target="_blank"
            rel="noreferrer noopener"
            className="social-icon"
            data-magnetic="social"
            aria-label={`${s.label} — opens in a new tab`}
          >
            <span className="btn-fill" aria-hidden="true" />
            <SocialIcon name={s.key} />
          </a>
        ))}
        <a
          href="mailto:hi@mishu.dev"
          className="social-icon"
          data-magnetic="social"
          aria-label="Email"
        >
          <span className="btn-fill" aria-hidden="true" />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="M4 7l8 6 8-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
