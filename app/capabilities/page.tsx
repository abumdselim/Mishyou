import PageIntro from '@/components/app/PageIntro';
import CapabilityList from '@/components/app/CapabilityList';
import Footer from '@/components/app/Footer';

export const metadata = {
  title: 'Capabilities',
  description:
    'What I do & what I offer to do: UI/UX & prototypes, full-stack builds, websites and web apps, product planning, consultancy, AI systems, legal tech, e-commerce, offline-first and SaaS.',
};

export default function CapabilitiesPage() {
  return (
    <main>
      <PageIntro>
        <section className="container page-header">
          <p className="h5-label">Capabilities</p>
          <h1>What I do &amp; what I offer</h1>
          <p className="subtitle">
            Ten disciplines, one design-led practice. Each opens its own page.
          </p>
        </section>
      </PageIntro>

      <section className="section-sm container">
        <CapabilityList />
      </section>

      <Footer />
    </main>
  );
}
