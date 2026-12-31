// Facts and links shared by every page, the structured data and the generated files.
export const site = {
  url: 'https://pitline.dev',
  name: 'Pitline',
  version: '0.1.1',
  company: 'Pitline Inc.',
  companyKind: 'a Delaware corporation',
  releases: 'https://github.com/pitlinehq/releases/releases',
  themeColor: '#101315',
  image: {
    src: '/assets/pitline-og.png',
    width: 1200,
    height: 630,
    alt: 'Pitline: all your coding agents in one place. A sample list of agents, two of them marked “needs you”.',
  },
};

/** The Google Analytics tag of pitline.dev. An empty string turns analytics off. Rules: src/scripts/analytics.js. */
export const analyticsId = 'G-7K1BB9DV9H';

/** The shell installer, shown on the homepage and /install/. */
export const installCommand =
  "curl --proto '=https' --tlsv1.2 -LsSf https://github.com/pitlinehq/releases/releases/latest/download/pitline-installer.sh | sh";

/** Old addresses that Pitline's program and its NOTICE file link to, and the page each one leads to. */
export const forwards = {
  '/guide.html': '/docs/',
  '/install.html': '/install/',
  '/privacy.html': '/privacy/',
  '/terms.html': '/terms/',
};

/** Our accounts elsewhere, for the footer, /contact/ and the Organization data. Only accounts that exist. */
export const social = [
  { label: 'X', href: 'https://x.com/pitlinehq' },
  { label: 'YouTube', href: 'https://www.youtube.com/@pitlinehq' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/pitlinehq.bsky.social' },
];

export const agents = [
  { label: 'Claude Code', href: '/agents/claude-code/' },
  { label: 'Codex', href: '/agents/codex/' },
  { label: 'Grok', href: '/agents/grok/' },
  { label: 'Antigravity', href: '/agents/antigravity/' },
  { label: 'OpenCode', href: '/agents/opencode/' },
];

/** Articles with a "checked" date, in src/pages/<path>/. The order is the order on the index page and in llms.txt. */
export const sections = [
  {
    label: 'Guides',
    path: '/guides/',
    items: [
      'run-several-coding-agents',
      'claude-code-and-codex-together',
      'agents-that-start-agents',
      'keep-agents-running',
      'approve-claude-code-from-your-phone',
      'agents-over-tailscale',
      'run-agents-on-a-vps',
    ],
  },
  { label: 'Compare', path: '/compare/', items: ['claude-code-remote-control', 'codex-in-the-chatgpt-app', 'agent-of-empires', 'orca'] },
];

export const headerLinks = [
  { label: 'Agents', href: '/#agents' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'Compare', href: '/compare/' },
  { label: 'Security', href: '/security/' },
];

export const footerLinks = [
  { label: 'Install', href: '/install/' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'Compare', href: '/compare/' },
  { label: 'Security', href: '/security/' },
  { label: 'Releases', href: site.releases },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Changelog', href: '/changelog/' },
];

// Documentation sidebar. Each item is a file in src/content/docs/docs/.
export const docsGroups = [
  { label: 'Start', items: ['index', 'start', 'agents'] },
  { label: 'Everyday use', items: ['approvals', 'phone-access', 'several-computers', 'terminals', 'artifacts', 'usage'] },
  { label: 'Agents and automation', items: ['teams', 'team-blueprints', 'jobs', 'schedules', 'agent-tools', 'secrets', 'agent-browsers', 'image-descriptions'] },
  { label: 'Reference', items: ['configuration', 'cli', 'troubleshooting', 'update-and-remove'] },
];
