'use client';
/** PageIntroClient — inner-page header wrapped in the once-in intro. */
import PageIntro from './PageIntro';

export default function PageIntroClient({
  label,
  title,
  subtitle,
}: {
  label?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <PageIntro>
      <section className="container page-header">
        {label && <p className="h5-label">{label}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="subtitle p-big">{subtitle}</p>}
      </section>
    </PageIntro>
  );
}
