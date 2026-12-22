import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Noto_Sans_Bengali } from 'next/font/google';
import './globals.css';
import AppShell from '@/components/app/AppShell';
import { site } from '@/content/site';

const instrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
});

const bengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500'],
  variable: '--font-bengali',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mishu.dev'),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: ['Selim M Mishu', 'Intactic', 'Ongko', 'Ainangon', 'developer', 'founder', 'Bangladesh'],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: '/',
    siteName: site.name,
    images: [{ url: '/images/hero-abstract.webp', width: 864, height: 1152, alt: site.name }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: '#141517',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const preloaderBootstrap = `try{if(!sessionStorage.getItem('mishu-preloaded')){document.documentElement.classList.add('is-loading');}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${bengali.variable}`}>
      <head>
        {/* Curtain covers the first paint before React boots — no FOUC. */}
        <script dangerouslySetInnerHTML={{ __html: preloaderBootstrap }} />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
