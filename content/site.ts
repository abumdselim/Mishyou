/** site.ts — identity, socials, nav. All handles verified with the owner. */
export const site = {
  name: 'Selim M Mishu',
  shortName: 'Mishu',
  role: 'Developer & Founder',
  location: 'Chattogram, Bangladesh',
  timezone: 'Asia/Dhaka',
  timezoneLabel: 'Chattogram, Bangladesh',
  email: 'hi@mishu.dev',
  domain: 'mishu.dev',
  version: 'Portfolio v2.0',
  description:
    'Selim M Mishu, developer & founder. Founder of Intactic, building design-led software, AI products and legal tech from Bangladesh.',
} as const;

export const socials = [
  { label: 'GitHub', href: 'https://github.com/abumdselim', key: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aabumdselim', key: 'linkedin' },
  { label: 'Facebook', href: 'https://www.facebook.com/mishuexists', key: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/mishuexists', key: 'instagram' },
] as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Projects', href: '/work' },
  { label: 'Writing', href: '/writing' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Preloader greeting cycle — 9 words, 150ms beat (research §A 1). */
export const greetings = [
  'Hello',
  'নমস্কার',
  'Bonjour',
  'Hallo',
  'Ciao',
  'Olá',
  'Hola',
  'Merhaba',
  'Salam',
];

/** Services marquee strip. */
export const services = [
  'Design',
  'Development',
  'AI Systems',
  'Legal Tech',
  'E-Commerce',
  'Product Strategy',
  'Offline-First',
  'SaaS',
];

/** Research & collaboration areas — derived from the three flagship projects. */
export const researchAreas = [
  {
    title: 'Offline-First Systems',
    text: 'Local-first data and sync that survive unreliable networks, the architecture behind Ongko.',
  },
  {
    title: 'Applied AI for Business',
    text: 'AI-driven workflows for shops, chambers and operations teams, intelligence where the work happens.',
  },
  {
    title: 'Legal Tech & Access to Justice',
    text: 'Software for advocates and chambers, built with the care the profession deserves (Ainangon).',
  },
  {
    title: 'Design-Led Engineering',
    text: 'Brand, product and engineering shaped together from day one, the Intactic way of building.',
  },
];
