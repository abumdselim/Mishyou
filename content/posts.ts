/** posts.ts — three writing pieces. Copy is an owner-review draft. */

export type Post = {
  slug: string;
  title: string;
  category: 'Case Study' | 'Blog' | 'Opinion';
  excerpt: string;
  image: string;
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: 'ongko-offline-first',
    title: 'Offline-first by default',
    category: 'Case Study',
    excerpt:
      'Why the first thing we decide in Ongko is what happens when the connection dies — and what that taught us about building for real shops.',
    image: '/images/post-research.webp',
    body: [
      {
        paragraphs: [
          'Most software assumes the network. It assumes a request will leave, a server will answer, and the shop will wait politely in between. Anyone who has stood at a retail counter in this country knows the assumption is fiction — the connection drops, the queue grows, and the sale does not care.',
          'When we started Ongko, we inverted the assumption. The system of record is the device in the shop. The network is an optimisation, not a requirement. Every sale, return and stock change is written locally first, and sync is something the system does quietly in the background when a connection shows up.',
        ],
      },
      {
        heading: 'What offline-first actually costs',
        paragraphs: [
          'Offline-first is not a feature you add at the end; it is a data model you choose at the beginning. Conflicts have to be designed, not discovered. Ids have to be generated without a central authority. The whole ledger has to be honest even when two devices saw different versions of the world for an hour.',
          'That discipline changes the product for the better even when the network is perfect: the interface answers instantly because the truth is local, and the shop assistant trusts the screen because it never spins.',
        ],
      },
      {
        heading: 'The lesson',
        paragraphs: [
          'Design for the worst day of the network, and the best day takes care of itself. The shops that run Ongko do not think about any of this — and that is the point. The engineering disappears into a counter that simply never stops.',
        ],
      },
    ],
  },
  {
    slug: 'legal-tech-deserves-care',
    title: 'Legal tech deserves more care',
    category: 'Opinion',
    excerpt:
      'The legal profession runs on precision and precedent — its software should be held to the same standard. Notes from designing Ainangon.',
    image: '/images/post-writing.webp',
    body: [
      {
        paragraphs: [
          'A chamber is one of the most information-dense rooms in any city: cases, dates, precedents, clients, deadlines — hundreds of small facts that must be exactly right, every time. And the software that serves this room is, mostly, an afterthought. Grey forms. Modal dialogs. Errors that blame the user.',
          'When we began shaping Ainangon, the brief was not a list of features. It was a standard: care, passion and professionalism — the same qualities the profession demands of itself.',
        ],
      },
      {
        heading: 'Care is a design decision',
        paragraphs: [
          'Care looks like small things. Language that a senior advocate reads without squinting. A case history that shows what changed, not just what exists. Destructive actions that ask once, clearly, and can be undone. A system that respects the gravity of a date — because in this profession a missed date is not a bug, it is a failure.',
          'Passion shows in the last five percent: the empty states, the keyboard paths, the way the calendar breathes. Professionalism is everything holding still under pressure — no spinning, no guessing, no losing a draft.',
        ],
      },
      {
        heading: 'AI in a profession of judgement',
        paragraphs: [
          'There is a version of “AI for lawyers” that drafts confidently and wrong. Ainangon takes the opposite position: the machine organises, retrieves and suggests; the advocate decides. Legal judgement is earned, not generated. Software built for this room should know the difference — and stay on the right side of it.',
        ],
      },
    ],
  },
  {
    slug: 'intactic-origin',
    title: 'From wandering to building',
    category: 'Blog',
    excerpt:
      'A decade of engineering for clients around the world, and the decision to fold all of it into one company — the story behind Intactic.',
    image: '/images/post-ai.webp',
    body: [
      {
        paragraphs: [
          'Before Intactic there was the long middle — years of engineering software independently for clients around the world. Product work, integrations, rescues. Good problems, shipped well, always somebody else’s name on the door.',
          'That period taught the craft. It also taught the cost of splitting design, engineering and strategy across three vendors who never sit in the same room. The brief says one thing, the brand says another, and the code says whatever was fastest that week.',
        ],
      },
      {
        heading: 'One roof, on purpose',
        paragraphs: [
          'Intactic started as a decision, not a project: strategy, design, engineering and AI under one roof, from the first sketch to the day it runs in production. Dhaka and Singapore. Small, senior, and stubborn about quality.',
          'The name is the method — intact. One team, one system of decisions, from positioning to deployment. The ventures we build ourselves — Ongko for shops, Ainangon for advocates — exist to prove the method before we ask a client to trust it.',
        ],
      },
      {
        heading: 'Still a wanderer',
        paragraphs: [
          'The independence did not end; it just got a name. The curiosity that carried a solo engineer across a hundred unfamiliar codebases is the same one that now walks into a chamber or a shop and asks: what does this room actually need?',
          'That is the whole story, really. Learn the room. Build for the room. Leave the room better than you found it.',
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
