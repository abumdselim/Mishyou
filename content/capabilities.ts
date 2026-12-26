/** capabilities.ts — what I do & what I offer to do.
 * v2.7 (owner request): the section is restructured into three disciplines —
 * Design & Developments, Automation & AI, Consultancy — each with its own
 * page. The owner's own sub-items are the `services` list on each page;
 * `includes` stays as the supporting checklist. The ten v2.3 capability
 * pages fold into these three (public/_redirects keeps the old URLs alive).
 * v2.8: every service carries an icon key from the hand-drawn set
 * (components/icons.tsx) rendered in a hairline tile on its row.
 */

import type { IconName } from '@/components/icons';

export type CapabilityService = {
  title: string;
  text: string;
  icon: IconName;
};

export type Capability = {
  slug: string;
  icon: IconName;
  title: string;
  tagline: string; // row + page subtitle
  lead: string; // page opener
  body: string[]; // page paragraphs
  services: CapabilityService[]; // the owner's own sub-items, page section
  includes: string[]; // "what's included" checklist
  projectSlugs: string[]; // related work (content/projects.ts)
};

export const capabilities: Capability[] = [
  {
    slug: 'design-development',
    icon: 'web',
    title: 'Design & Developments',
    tagline: 'Implementation from your idea — plan, execute, care.',
    lead: 'One practice from the first sketch to the shipped product: the idea gets planned, the plan gets built, and the build gets cared for after launch.',
    body: [
      'This is the Intactic way of building: brand, product and engineering shaped together from day one, so nothing is designed that cannot be built, and nothing is built that was never designed.',
      'Beyond the list below: e-commerce, offline-first apps, SaaS products, legal tech — whatever ships from this studio carries the same design-led standard.',
    ],
    services: [
      {
        title: 'Product Planning & MVPs',
        icon: 'plan',
        text: 'The smallest version that proves the idea, scoped to actually ship. I plan and prototype the first real version, execute it end to end, and stay with it after launch — plan, execute, care.',
      },
      {
        title: 'Custom Web & App Development',
        icon: 'web',
        text: 'Websites, portals and web apps built front-end to deployment: responsive in the true sense, fast on real-world networks, and honest to the brand at every breakpoint.',
      },
      {
        title: 'Full Custom Systems & CMS',
        icon: 'systems',
        text: 'Chamber, shop and operations systems shaped around the workflow they serve, with content structures the team runs without a developer on call — the discipline behind Ainangon and Ongko.',
      },
    ],
    includes: [
      'Wireframes & prototypes',
      'Design systems & tokens',
      'React / Next.js builds',
      'API & data modelling',
      'Auth, roles & permissions',
      'Post-launch care',
    ],
    projectSlugs: ['intactic', 'ongko', 'ainangon'],
  },
  {
    slug: 'automation-ai',
    icon: 'chip',
    title: 'Automation & AI',
    tagline: 'AI that earns its place, automation that survives real workdays.',
    lead: "AI in a product is not decoration. It should read the user's own data, surface what actually matters, and explain itself in plain language — while a professional stays in charge of every decision.",
    body: [
      "That is the standard Ongko set: the country's first offline-based, AI-driven shop management system, where intelligence answers real questions like what to restock and what is leaking margin.",
      "Ainangon holds the other half of the discipline: agents that draft, organise and retrieve for an advocate's chamber, with confidentiality by design. The same standard ships for any business.",
    ],
    services: [
      {
        title: 'AI Integration',
        icon: 'chip',
        text: 'Intelligence inside the product your team already uses: on local data, answering real questions, with model and prompt selection, guardrails and evaluation built in.',
      },
      {
        title: 'Custom Agentic AI Development',
        icon: 'agents',
        text: 'Agents scoped to one workflow and proven before they scale — drafting, organising and retrieving while the professional keeps the final say on every output.',
      },
      {
        title: 'Business Automation',
        icon: 'flow',
        text: 'Setup and build of custom automation for shops, chambers and operations teams: the repetitive work moves to software, the judgement stays with people.',
      },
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
    slug: 'consultancy',
    icon: 'advisory',
    title: 'Consultancy',
    tagline: 'A second brain for teams that ship.',
    lead: 'For teams that already build and want a sharper eye: technical advisory, architecture reviews, design-direction calls, and honest answers about where AI actually earns its place.',
    body: [
      'I work with shops, chambers and operations teams on their real workflows, which means advice that has to survive contact with low bandwidth, old hardware and long workdays.',
      'Sometimes the deliverable is a decision, sometimes a rescue plan, sometimes a pair of hands on the hardest module. It is always grounded in products I have shipped myself.',
    ],
    services: [
      {
        title: 'Technical Advisory',
        icon: 'advisory',
        text: 'A senior second opinion on stack, architecture and build cost — the call made once, correctly, instead of three times under deadline pressure.',
      },
      {
        title: 'AI Adoption Paths',
        icon: 'path',
        text: 'Where AI genuinely pays for itself in your workflow, and where it is expensive theatre — an adoption plan grounded in shipped products, not demos.',
      },
      {
        title: 'Audit & Rescue Missions',
        icon: 'shield',
        text: 'A stalled build reviewed to root cause, with a plan to ship it: what to keep, what to cut, and in what order the team executes.',
      },
    ],
    includes: [
      'Architecture reviews',
      'Team process & tooling',
      'Design-direction reviews',
      'Feasibility checks',
      'Roadmaps & milestones',
      'Audit & rescue missions',
    ],
    projectSlugs: ['intactic'],
  },
];

export function getCapability(slug: string) {
  return capabilities.find((c) => c.slug === slug);
}

export function nextCapability(slug: string) {
  const i = capabilities.findIndex((c) => c.slug === slug);
  return capabilities[(i + 1) % capabilities.length];
}
