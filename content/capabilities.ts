/** capabilities.ts — what I do & what I offer to do.
 * One page per capability (owner request): the first five are the owner's
 * own list, the rest grow the studio's existing services (marquee) into
 * full pages. Design / Development / Product Strategy from the services
 * strip are absorbed by UI/UX, Full-Stack Builds and Product Planning.
 */

export type Capability = {
  slug: string;
  title: string;
  tagline: string; // row + page subtitle
  lead: string; // page opener
  body: string[]; // page paragraphs
  includes: string[]; // "what's included" list
  projectSlugs: string[]; // related work (content/projects.ts)
};

export const capabilities: Capability[] = [
  {
    slug: 'ui-ux-prototypes',
    title: 'UI/UX & Prototypes',
    tagline: 'Interfaces designed, argued and proven before a line of code.',
    lead: 'Every product I ship starts on paper, not in a code editor. Wireframes settle the flow, prototypes settle the argument, and only then does the interface get designed, pixel by pixel, on a real design system.',
    body: [
      'This is the Intactic way of building: brand, product and engineering shaped together from day one, so nothing is designed that cannot be built, and nothing is built that was never designed.',
      'Prototypes are clickable and honest, they use real content, real states and real edge cases, so the decisions made on them survive contact with production.',
    ],
    includes: [
      'Wireframes & user flows',
      'High-fidelity interface design',
      'Interactive prototypes',
      'Design systems & tokens',
      'Usability passes',
      'Handoff-ready specs',
    ],
    projectSlugs: ['intactic', 'ongko'],
  },
  {
    slug: 'full-stack-builds',
    title: 'Full-Stack Builds',
    tagline: 'One pair of hands from database to pixel.',
    lead: 'I design and engineer complete products end to end: front-end, API, data model, deployment. No handoffs to lose the plot in, no "that is the other team\'s job".',
    body: [
      'The stack I build on is deliberate and boring in the best way: React/Next.js front-ends, typed APIs, relational data underneath, static or edge delivery wherever the product allows it.',
      'The portfolio you are reading is one example, designed and built alone, down to the motion system. The flagship products on the work page are the same discipline at product scale.',
    ],
    includes: [
      'React / Next.js front-ends',
      'API design & integration',
      'Data modelling',
      'Auth, roles & permissions',
      'Static & edge deployment',
      'Testing & performance budgets',
    ],
    projectSlugs: ['intactic', 'ongko', 'ainangon'],
  },
  {
    slug: 'websites-web-apps',
    title: 'Websites / Web Apps',
    tagline: 'Fast, responsive sites that respect the brand.',
    lead: 'Marketing sites, studio sites, portals and tools. Built responsive in the true sense: every breakpoint recomposes the layout instead of just squeezing it.',
    body: [
      'A website is the company\'s first five seconds. I build them to say the right thing fast: strong typography, motion that carries the story, and performance budgets that keep the first paint quick on real-world networks.',
      'Web apps get the same care with more machinery behind it: state, offline tolerance, installability, and structures the team can extend without breaking the brand.',
    ],
    includes: [
      'Marketing & studio sites',
      'CMS-ready structures',
      'SEO & performance budgets',
      'Responsive by design',
      'Portals & dashboards',
      'Installable web apps',
    ],
    projectSlugs: ['intactic'],
  },
  {
    slug: 'product-planning',
    title: 'Product Planning',
    tagline: 'From a rough idea to a scoped, buildable plan.',
    lead: 'Good software starts before the first screen: what is the smallest version that proves the idea, and what does the road to the full product look like?',
    body: [
      'I plan products the way I had to plan my own: MVPs that can actually ship, milestones that respect reality, and feature lists that answer "why" before "when".',
      'Planning stays honest by sitting next to engineering, because a plan that ignores build cost is a wish, not a plan.',
    ],
    includes: [
      'MVP scoping',
      'Roadmaps & milestones',
      'Feature prioritisation',
      'Technical feasibility checks',
      'Pricing & packaging input',
      'Launch checklists',
    ],
    projectSlugs: ['ongko', 'ainangon'],
  },
  {
    slug: 'consultancy',
    title: 'Consultancy',
    tagline: 'A second brain for teams that ship.',
    lead: 'For teams that already build and want a sharper eye: technical advisory, architecture reviews, design-direction calls, and honest answers about where AI actually earns its place.',
    body: [
      'I work with shops, chambers and operations teams on their real workflows, which means advice that has to survive contact with low bandwidth, old hardware and long workdays.',
      'Sometimes the deliverable is a decision, sometimes a rescue plan, sometimes a pair of hands on the hardest module. It is always grounded in products I have shipped myself.',
    ],
    includes: [
      'Technical advisory',
      'Architecture reviews',
      'Team process & tooling',
      'AI adoption paths',
      'Design-direction reviews',
      'Audit & rescue missions',
    ],
    projectSlugs: ['intactic'],
  },
  {
    slug: 'ai-systems',
    title: 'AI Systems',
    tagline: 'Applied AI that earns its place in real workflows.',
    lead: 'AI in a product is not decoration. It should read the user\'s own history, surface what actually matters, and explain itself in plain language.',
    body: [
      'That is the standard Ongko set: intelligence on local data, answering real questions like what to restock, what is leaking margin, and what next week looks like.',
      'Ainangon holds the other half of the discipline: AI that drafts, organises and retrieves, while a professional stays in charge of every decision.',
    ],
    includes: [
      'Workflow automation',
      'Intelligence on local data',
      'Drafting & summarisation',
      'Search & retrieval',
      'Model & prompt selection',
      'Guardrails & evaluation',
    ],
    projectSlugs: ['ongko', 'ainangon'],
  },
  {
    slug: 'legal-tech',
    title: 'Legal Tech',
    tagline: 'Software for advocates, built with the care the profession deserves.',
    lead: 'An advocate\'s chamber runs on cases, dates, documents and trust. Legal tech for that reality has to be calm, precise and confidential by design.',
    body: [
      'Ainangon is a chamber management system shaped around how advocates actually work, not how software wishes they did: case flow, hearing calendars, drafting and retrieval in one place.',
      'This is the domain I keep returning to, because the profession deserves better software and access to justice depends on it.',
    ],
    includes: [
      'Case & date management',
      'Document drafting',
      'Chamber workflows',
      'Client & matter records',
      'Hearing calendars',
      'Confidentiality-first design',
    ],
    projectSlugs: ['ainangon'],
  },
  {
    slug: 'e-commerce',
    title: 'E-Commerce',
    tagline: 'Shops that sell, ledgers that reconcile.',
    lead: 'Retail runs on thin margins and real networks. I build selling flows that stay calm at the counter: catalogue, checkout, payments, inventory, all reconciling cleanly.',
    body: [
      'The shop does not stop when the internet does, so the commerce layer I design keeps working locally and settles up when a connection appears.',
      'Analytics are built in from day one, because a shop owner should see what is moving and what is leaking without becoming an accountant.',
    ],
    includes: [
      'Storefronts & catalogues',
      'Payments & invoicing',
      'Inventory sync',
      'Order & delivery flows',
      'Shop-floor analytics',
      'Offline-tolerant checkout',
    ],
    projectSlugs: ['ongko'],
  },
  {
    slug: 'offline-first-pwa',
    title: 'Offline-First & PWA',
    tagline: 'Software that works when the internet doesn\'t.',
    lead: 'Offline-first is an architecture, not a feature flag: local-first data, conflict-safe sync, and interfaces that treat an intermittent connection as normal life.',
    body: [
      'Ongko was designed this way from the first commit, the country\'s first offline-based, AI-driven shop management system, where every sale, ledger and inventory change happens locally and syncs when a connection appears.',
      'The same discipline ships as installable web apps: app-like presence without app-store gatekeepers, and data integrity checks that keep the books honest after bad connectivity days.',
    ],
    includes: [
      'Local-first data models',
      'Conflict-safe sync',
      'Installable web apps',
      'Low-end device budgets',
      'Intermittent-network UX',
      'Data integrity checks',
    ],
    projectSlugs: ['ongko'],
  },
  {
    slug: 'saas-products',
    title: 'SaaS Products',
    tagline: 'From a single-tenant idea to a durable product.',
    lead: 'SaaS is a marathon of small decisions: tenants, roles, billing, onboarding, analytics. I build them so the product outlives the launch.',
    body: [
      'The engineering is deliberately longevity-minded: strict design tokens, typed contracts, performance budgets, and a structure the team can extend without breaking the brand.',
      'Built to be kept is a real requirement in my work, from the first architecture sketch to the day the tenth customer needs a feature nobody planned for.',
    ],
    includes: [
      'Multi-tenant architecture',
      'Subscription & billing',
      'Roles & permissions',
      'Onboarding flows',
      'Usage analytics',
      'Longevity engineering',
    ],
    projectSlugs: ['ongko', 'ainangon'],
  },
];

export function getCapability(slug: string) {
  return capabilities.find((c) => c.slug === slug);
}

export function nextCapability(slug: string) {
  const i = capabilities.findIndex((c) => c.slug === slug);
  return capabilities[(i + 1) % capabilities.length];
}
