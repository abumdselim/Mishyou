import { notFound } from 'next/navigation';
import { capabilities, getCapability } from '@/content/capabilities';
import CapabilityView from '@/components/app/CapabilityView';

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cap = getCapability(slug);
  if (!cap) return {};
  return {
    title: `${cap.title} — Capabilities`,
    description: cap.tagline,
  };
}

export default async function CapabilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cap = getCapability(slug);
  if (!cap) notFound();
  return <CapabilityView capability={cap} />;
}
