export const dynamic = "force-static";

import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://mishu.dev';
  const now = new Date();
  const routes = [
    '',
    '/about',
    '/capabilities',
    '/capabilities/ui-ux-prototypes',
    '/capabilities/full-stack-builds',
    '/capabilities/websites-web-apps',
    '/capabilities/product-planning',
    '/capabilities/consultancy',
    '/capabilities/ai-systems',
    '/capabilities/legal-tech',
    '/capabilities/e-commerce',
    '/capabilities/offline-first-pwa',
    '/capabilities/saas-products',
    '/work',
    '/work/intactic',
    '/work/ongko',
    '/work/ainangon',
    '/writing',
    '/writing/ongko-offline-first',
    '/writing/legal-tech-deserves-care',
    '/writing/intactic-origin',
    '/contact',
  ];
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: r === '' ? 1 : 0.7,
  }));
}
