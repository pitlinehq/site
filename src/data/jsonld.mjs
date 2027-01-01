import { site, social } from './site.mjs';

const abs = (path) => new URL(path, site.url).href;
const organizationId = abs('/#organization');
const websiteId = abs('/#website');
const softwareId = abs('/#software');
const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: site.company,
  url: abs('/'),
  logo: abs('/assets/pitline-app-icon.png'),
  ...(social.length > 0 && { sameAs: social.map(({ href }) => href) }),
};

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const homeJsonLd = (description) =>
  graph(
    organization,
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: site.name,
      url: abs('/'),
      inLanguage: 'en',
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': softwareId,
      name: site.name,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'macOS, Linux',
      softwareVersion: site.version,
      url: abs('/'),
      installUrl: abs('/install/'),
      downloadUrl: site.releases,
      releaseNotes: abs('/changelog/'),
      sameAs: site.releases,
      screenshot: abs(site.image.src),
      featureList: [
        'Browser UI for Claude Code, Codex, Grok, Antigravity and OpenCode, plus Pi in a terminal',
        'Unified Inbox for tool approvals, questions and plan reviews across agents',
        'Switch between Chat and each agent’s own terminal on one session',
        'Cross-vendor agent orchestration where one agent can start, message and wait for helpers',
        'Built-in background jobs, schedules, reviewable artifacts and inbox secret forms',
        'Remote browser access over a private network with token login and multi-machine nodes',
        'Runs locally on macOS and Linux with no Pitline account and no telemetry',
      ],
      description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: { '@id': organizationId },
    },
  );

/** @param {{ name: string, path: string }[]} trail Pages from the homepage to this one. */
const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: abs(path),
  })),
});

/** @param {{ name: string, path: string }[]} items */
const itemList = (items) => ({
  '@type': 'ItemList',
  itemListElement: items.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    url: abs(path),
  })),
});

export const breadcrumbJsonLd = (trail) => graph(breadcrumbs(trail));

export const softwarePageJsonLd = ({ title, description, path, trail }) =>
  graph(breadcrumbs(trail), {
    '@type': 'WebPage',
    url: abs(path),
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    about: { '@id': softwareId },
  });

/** @param {string} path @param {{ question: string, answer: string }[]} items */
export const faqPageNode = (path, items) => ({
  '@type': 'FAQPage',
  '@id': abs(path) + '#faq',
  url: abs(path),
  inLanguage: 'en',
  isPartOf: { '@id': websiteId },
  about: { '@id': softwareId },
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
});

export const collectionPageJsonLd = ({ title, description, path, trail, items }) =>
  graph(breadcrumbs(trail), {
    '@type': 'CollectionPage',
    url: abs(path),
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    about: { '@id': softwareId },
    mainEntity: itemList(items),
  });

export const contactPageJsonLd = ({ title, description, path, trail }) =>
  graph(organization, breadcrumbs(trail), {
    '@type': 'ContactPage',
    url: abs(path),
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    mainEntity: { '@id': organizationId },
  });

export const articleJsonLd = ({ title, description, path, trail, modified, image, items }) =>
  graph(
    organization,
    breadcrumbs(trail),
    {
      '@type': 'TechArticle',
      headline: title,
      description,
      url: abs(path),
      mainEntityOfPage: { '@type': 'WebPage', '@id': abs(path) },
      image: abs(image?.src ?? site.image.src),
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      about: { '@id': softwareId },
      ...(modified && { dateModified: modified }),
      author: { '@id': organizationId },
      publisher: { '@id': organizationId },
    },
    ...(items?.length ? [itemList(items)] : []),
  );
