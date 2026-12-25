/** icons.tsx — hand-drawn compact SVG icons (arrow + socials).
 *
 * v2.8 premium set: one drawing language for every icon on the site —
 * 24×24 grid, 1.5 stroke, round caps & joins, currentColor, fill="none".
 * Blue stays interaction-only (the tile picks it up on row hover), the
 * same rule the work-row arrows already speak. Each icon is drawn for
 * its word, not picked from a pack.
 */

export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 12h16" />
      <path d="M14 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v16" />
      <path d="M6 14l6 6 6-6" />
    </svg>
  );
}

const socialPaths: Record<string, React.ReactNode> = {
  github: (
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.9c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.05 10.05 0 0 0 22 12.25C22 6.58 17.52 2 12 2z"
      fill="currentColor"
      stroke="none"
    />
  ),
  linkedin: (
    <g fill="currentColor" stroke="none">
      <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98zM3 9h4v12H3zM9.5 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.39-2.04 2.81V21h-4z" />
    </g>
  ),
  facebook: (
    <path
      fill="currentColor"
      stroke="none"
      d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.25-1.5 1.55-1.5h1.35V5.1c-.65-.09-1.35-.13-2.05-.13-2.1 0-3.55 1.28-3.55 3.64V11H8.3v3h2.55v7z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.1" cy="6.9" r="0.6" fill="currentColor" stroke="none" />
    </g>
  ),
};

export function SocialIcon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {socialPaths[name]}
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   v2.8 premium set — shared wrapper + registry.
   Every icon: viewBox 24, stroke 1.5, round caps/joins, currentColor.
   --------------------------------------------------------------------------- */

type SetIconProps = { className?: string };

function SetIcon({ className = '', children }: SetIconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* Product Planning & MVPs — a drafting compass: the plan before the build. */
export function PlanIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <circle cx="12" cy="4.4" r="1.65" />
      <path d="M11.2 5.9 6.9 19.9" />
      <path d="M12.8 5.9 17.1 19.9" />
      <path d="M8.2 14.2c1.2-1.9 6.4-1.9 7.6 0" />
    </SetIcon>
  );
}

/* Custom Web & App Development — browser frame + code brackets. */
export function WebIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 9.25h18" />
      <circle cx="5.75" cy="6.9" r="0.75" fill="currentColor" stroke="none" />
      <path d="M9.75 13.25 7.75 15.25 9.75 17.25" />
      <path d="M14.25 13.25 16.25 15.25 14.25 17.25" />
    </SetIcon>
  );
}

/* Full Custom Systems & CMS — stacked layers, structure in three planes. */
export function SystemsIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <path d="M12 3.25 20 7.5 12 11.75 4 7.5Z" />
      <path d="M4 12.1 12 16.35 20 12.1" />
      <path d="M4 16.7 12 20.95 20 16.7" />
    </SetIcon>
  );
}

/* AI Integration — a chip with a spark on the die: intelligence inside. */
export function ChipIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <rect x="6.75" y="6.75" width="10.5" height="10.5" rx="2" />
      <path d="M9.75 6.75V4.5M14.25 6.75V4.5M9.75 19.5V17.25M14.25 19.5V17.25M6.75 9.75H4.5M6.75 14.25H4.5M19.5 9.75H17.25M19.5 14.25H17.25" />
      <path d="M12 9.4 12.95 11.05 14.6 12 12.95 12.95 12 14.6 11.05 12.95 9.4 12 11.05 11.05Z" />
    </SetIcon>
  );
}

/* Custom Agentic AI — three agents on a graph, a triangle of nodes. */
export function AgentsIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <circle cx="6.25" cy="6.75" r="2.05" />
      <circle cx="17.75" cy="6.75" r="2.05" />
      <circle cx="12" cy="18.25" r="2.05" />
      <path d="M7.3 8.55 10.9 16.4" />
      <path d="M16.7 8.55 13.1 16.4" />
      <path d="M8.3 6.75h5.4" />
    </SetIcon>
  );
}

/* Business Automation — a flow: step, decision, outcome. */
export function FlowIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <rect x="8.75" y="2.75" width="6.5" height="4.75" rx="1.25" />
      <path d="M12 7.5v2.25" />
      <path d="M12 9.75 15.25 13 12 16.25 8.75 13Z" />
      <path d="M12 16.25v1.75" />
      <circle cx="12" cy="20" r="1.75" />
    </SetIcon>
  );
}

/* Technical Advisory — the second opinion: a considered speech bubble. */
export function AdvisoryIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <path d="M6.5 4.75h11a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1-2.25 2.25h-6.75L6.75 18.75V15.25H6.5A2.25 2.25 0 0 1 4.25 13V7A2.25 2.25 0 0 1 6.5 4.75Z" />
      <path d="M8 8.5h8" />
      <path d="M8 11.5h4.5" />
    </SetIcon>
  );
}

/* AI Adoption Paths — the curve from scepticism to value, arrow up-right. */
export function PathIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <path d="M3.5 19.5c6.5 0 6.5-13 16.5-13" />
      <path d="M16.75 3.75 20 6.5l-3.25 2.75" />
    </SetIcon>
  );
}

/* Audit & Rescue Missions — a shield with the check that says "shipped". */
export function ShieldIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <path d="M12 3 18.75 5.75v5.5c0 4.25-2.75 7.15-6.75 9.25-4-2.1-6.75-5-6.75-9.25v-5.5Z" />
      <path d="M8.75 11.5 11 13.75 15.25 9.25" />
    </SetIcon>
  );
}

/* About / Design — a pen nib: brand drawn by hand. */
export function NibIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <path d="M12 20.5 5.4 13.9c-.6-4 2.3-7.9 6.6-10.15 4.3 2.25 7.2 6.15 6.6 10.15Z" />
      <path d="M12 20.5V9.35" />
      <circle cx="12" cy="8.3" r="1.05" />
    </SetIcon>
  );
}

/* Contact — email. */
export function MailIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <rect x="3.25" y="5.25" width="17.5" height="13.5" rx="2" />
      <path d="M4.5 7.5 12 13.25 19.5 7.5" />
    </SetIcon>
  );
}

/* Contact — studio location. */
export function PinIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <path d="M12 21.25C7.9 17.4 5.25 13.85 5.25 10.4a6.75 6.75 0 0 1 13.5 0c0 3.45-2.65 7-6.75 10.85Z" />
      <circle cx="12" cy="10.25" r="2.4" />
    </SetIcon>
  );
}

/* Contact — base / working worldwide. */
export function GlobeIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M3.75 12h16.5" />
      <path d="M12 3.75c2.9 2.9 2.9 13.6 0 16.5-2.9-2.9-2.9-13.6 0-16.5Z" />
    </SetIcon>
  );
}

/* 404 — a compass: the page wandered off north. */
export function CompassIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M15.5 8.5 13 13 8.5 15.5 11 11Z" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </SetIcon>
  );
}

/* External link arrow (↗) for outbound links. */
export function ArrowUpRightIcon({ className = '' }: SetIconProps) {
  return (
    <SetIcon className={className}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </SetIcon>
  );
}

/* Content-driven registry: capabilities.ts stores a name, views render it. */
export type IconName =
  | 'plan'
  | 'web'
  | 'systems'
  | 'chip'
  | 'agents'
  | 'flow'
  | 'advisory'
  | 'path'
  | 'shield'
  | 'nib'
  | 'mail'
  | 'pin'
  | 'globe'
  | 'compass';

const iconRegistry: Record<IconName, (p: SetIconProps) => React.JSX.Element> = {
  plan: PlanIcon,
  web: WebIcon,
  systems: SystemsIcon,
  chip: ChipIcon,
  agents: AgentsIcon,
  flow: FlowIcon,
  advisory: AdvisoryIcon,
  path: PathIcon,
  shield: ShieldIcon,
  nib: NibIcon,
  mail: MailIcon,
  pin: PinIcon,
  globe: GlobeIcon,
  compass: CompassIcon,
};

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const Cmp = iconRegistry[name];
  return <Cmp className={className} />;
}
