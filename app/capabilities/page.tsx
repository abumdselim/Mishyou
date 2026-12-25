import PageIntro from '@/components/app/PageIntro';
import CapabilityList from '@/components/app/CapabilityList';
import Footer from '@/components/app/Footer';

export const metadata = {
  title: 'Capabilities',
  description:
    'What I do & what I offer to do: Design & Developments, Automation & AI and Consultancy — each discipline opens its own page.',
};

export default function CapabilitiesPage() {
  return (
    <main>
      <PageIntro>
        <section className="container page-header page-header--caps">
          <p className="h5-label">Capabilities</p>
          <h1>What I do &amp; what I offer</h1>
          <p className="subtitle">
            Three disciplines, one design-led practice. Each opens its own page.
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
