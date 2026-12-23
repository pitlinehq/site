// Facts and links shared by every page, the structured data and the generated files.
export const site = {
  url: 'https://pitline.dev',
  name: 'Pitline',
  company: 'Pitline Inc.',
  companyKind: 'a Delaware C-corporation',
  address: '3015 Equestrian Drive, Boca Raton, FL 33434-3357',
  email: 'max@pitline.dev',
  releases: 'https://github.com/pitlinehq/releases/releases',
  themeColor: '#101315',
  image: { src: '/assets/pitline-og.png', width: 1200, height: 630, alt: 'Pitline logo' },
};

export const agents = [
  { label: 'Claude Code', href: '/agents/claude-code/' },
  { label: 'Codex', href: '/agents/codex/' },
  { label: 'Grok', href: '/agents/grok/' },
  { label: 'Antigravity', href: '/agents/antigravity/' },
];

export const headerLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'Agents', href: '/#agents' },
  { label: 'Guide', href: '/docs/' },
];

export const footerLinks = [
  { label: 'Install', href: '/install/' },
  { label: 'Guide', href: '/docs/' },
  { label: 'Releases', href: site.releases },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Changelog', href: '/changelog/' },
];

// Documentation sidebar. Each item is a file in src/content/docs/docs/.
export const docsGroups = [
  { label: 'Start', items: ['index', 'start', 'agents'] },
  { label: 'Everyday use', items: ['approvals', 'phone-access', 'terminals', 'artifacts', 'usage'] },
  { label: 'Agents and automation', items: ['teams', 'team-blueprints', 'jobs', 'schedules', 'agent-tools', 'secrets', 'agent-browsers', 'image-descriptions'] },
  { label: 'Reference', items: ['configuration', 'cli', 'troubleshooting', 'update-and-remove'] },
];
