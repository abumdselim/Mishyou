/** projects.ts — the flagship works. Descriptions are the owner's own words. */

export type Block =
  | { kind: 'text'; title?: string; body: string[]; bg?: string }
  | { kind: 'image'; image: string; variant?: 'fullwidth' | 'device' | 'framed'; caption?: string; bg?: string }
  | { kind: 'logo'; image: string; bg?: string; note?: string };

export type Project = {
  slug: string;
  title: string;
  field: string;
  tagline: string;
  image: string; // row-hover preview + tile
  description: string;
  live?: string;
  caseBlocks: Block[];
};

export const projects: Project[] = [
  {
    slug: 'intactic',
    title: 'Intactic',
    field: 'Corporate Website',
    tagline: 'Out of the box design',
    image: '/images/intactic-logo.webp',
    description:
      'Designed and developed the Intactic corporate website, responsive on every device, with an out-of-the-box design.',
    live: 'https://intactic.net',
    caseBlocks: [
      {
        kind: 'text',
        title: 'A studio site that breaks the template',
        body: [
          'Intactic is a design-led software company, the site had to say that in the first five seconds. Instead of another corporate template, we built the brand’s own visual language: strong typography, generous negative space and motion that carries the story from section to section.',
          'Every breakpoint was designed, not just made to fit. The layout recomposes itself across phones, tablets and desktops while keeping the same editorial rhythm, responsive in the true sense of the word.',
        ],
      },
      {
        kind: 'image',
        image: '/images/project-intactic.webp',
        variant: 'device',
        caption: 'The site’s design language, layered depth and a single electric blue accent.',
      },
      {
        kind: 'logo',
        image: '/images/intactic-logo.webp',
        note: 'The Intactic mark, a pixel-built “I” that assembles like the company itself.',
      },
      {
        kind: 'text',
        title: 'Built to be kept',
        body: [
          'Beyond the surface, the site is engineered for longevity: a strict design token system, performance budgets on every page, and a structure the team can extend without breaking the brand.',
          'Design, development and content, all under one roof, exactly how Intactic works with its clients.',
        ],
        bg: '#E9EAEB',
      },
    ],
  },
  {
    slug: 'ongko',
    title: 'Ongko',
    field: 'AI Shop Management',
    tagline: 'Offline-first, always on',
    image: '/images/project-ongko.webp',
    description:
      "The country's first offline-based, AI-driven shop management system. I lead Team Ongko.",
    caseBlocks: [
      {
        kind: 'text',
        title: "The shop doesn't stop when the internet does",
        body: [
          'Retail in Bangladesh runs on thin margins and thinner connectivity. Ongko was designed offline-first: every sale, ledger and inventory change happens locally and syncs when a connection appears, the shop never waits for the cloud.',
          'I lead the team building Ongko, from the data model that makes offline sync safe, to the interface a shop assistant can learn in minutes.',
        ],
      },
      {
        kind: 'image',
        image: '/images/project-ongko.webp',
        variant: 'device',
        caption: 'Counters, ledgers and inventory, reimagined as calm software.',
      },
      {
        kind: 'text',
        title: 'AI where it earns its place',
        body: [
          'The AI in Ongko is not decoration, it reads the shop’s own history to surface what actually matters: what to restock, what’s leaking margin, what the next week looks like.',
          'Intelligence on local data, explained in plain language, on hardware the shop already owns.',
        ],
        bg: '#E9EAEB',
      },
    ],
  },
  {
    slug: 'ainangon',
    title: 'Ainangon',
    field: 'Legal Tech',
    tagline: 'Built for Advocates',
    image: '/images/project-ainangon.webp',
    description:
      'An AI-driven chamber management system, legal tech built with care, passion and professionalism for Advocates.',
    caseBlocks: [
      {
        kind: 'text',
        title: 'Chambers deserve better software',
        body: [
          'An advocate’s chamber runs on cases, dates, documents and trust, yet most of it still runs on paper and memory. Ainangon is a chamber management system built for exactly that reality.',
          'It is legal tech built with care, passion and professionalism: every workflow is shaped around how advocates actually work, not how software wishes they did.',
        ],
      },
      {
        kind: 'image',
        image: '/images/project-ainangon.webp',
        variant: 'device',
        caption: 'Order inside the chambers, cases, dates and documents in one calm place.',
      },
      {
        kind: 'text',
        title: 'AI with professional judgement',
        body: [
          'Ainangon’s AI assists, drafting, organising, retrieving, while the advocate stays in charge of every decision. Legal work demands that division of roles, and the system respects it.',
          'The result is a chamber that spends less time on administration and more time on advocacy.',
        ],
        bg: '#E9EAEB',
      },
    ],
  },
  {
    slug: 'standby',
    title: 'Standby.im',
    field: 'SaaS Product',
    tagline: 'Your Telegram is your helpdesk',
    image: '/images/project-standby.webp',
    description:
      'A website chat widget whose inbox is Telegram — visitor messages land in the owner’s Telegram in under a second, live at standby.im.',
    live: 'https://standby.im',
    caseBlocks: [
      {
        kind: 'text',
        title: 'Your Telegram is your helpdesk',
        body: [
          'Standby is a website chat widget whose inbox is Telegram. A visitor opens the chat on any site, the message lands in the owner’s Telegram instantly, and a reply typed under that notification routes back to the exact visitor’s window in under a second. No second app to open, no separate inbox to babysit.',
          'It is live today at standby.im: registration, the Mini App dashboard, team answering and premium self-serve checkout, all running on a single Cloudflare Worker at a monthly cost of zero.',
        ],
      },
      {
        kind: 'image',
        image: '/images/project-standby-widget.webp',
        variant: 'device',
        caption: 'The live demo on standby.im — a real visitor message in flight, delivered with the double tick; the answer comes back from Telegram.',
      },
      {
        kind: 'text',
        title: 'Built so a customer message is never lost',
        body: [
          'Every message is durable in D1 before Telegram is ever called. If Telegram is down, a D1 outbox with exponential backoff keeps reconciling for 24 hours — a crash or an outage loses nothing.',
          'Routing is an invariant, not a guard: one visitor message equals one notification equals one stored telegram_message_id, and replies route only by the anchor they reply to. The broadcast-reply bug that haunts this category is structurally impossible here. Multi-tenancy was in the first schema — every row keys to a site, every query is owner-scoped.',
        ],
      },
      {
        kind: 'image',
        image: '/images/standby-flow.webp',
        caption: 'Anatomy of one message: the steps between a visitor’s keyboard and the owner’s Telegram, and back.',
      },
      {
        kind: 'image',
        image: '/images/standby-architecture.webp',
        caption: 'The whole system: one Worker, three stores with three contracts, Telegram as the only external dependency.',
      },
      {
        kind: 'text',
        title: 'Honest capacity, measured not modeled',
        body: [
          'The synthetic load test runs the real handlers against real D1 and audits the live schema: ten rows written per visitor message, twenty-one per full round-trip. That math means the free-tier cap of 100k rows written per day buys roughly 4,700 round-trips a day, about ten thousand visitor messages.',
          'The plan split keeps the promise honest: Free covers 100 visitor messages a day with compressed photos; Premium unlocks fair-use unlimited messaging, full-quality media up to 8 MB, 365-day history, team answering and the monthly Telegram report with CSV and HTML exports.',
        ],
        bg: '#E9EAEB',
      },
      {
        kind: 'logo',
        image: '/images/standby-lockup.webp',
        note: 'The Standby mark: the hexagon stands for stability, the diagonal band for the transition between the two planes, visitor and owner.',
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
