import { site, social } from './site.mjs';

const abs = (path) => new URL(path, site.url).href;
const organizationId = abs('/#organization');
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
      '@id': abs('/#website'),
      name: site.name,
      url: abs('/'),
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': abs('/#software'),
      name: site.name,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'macOS, Linux',
      url: abs('/'),
      description,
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

export const breadcrumbJsonLd = (trail) => graph(breadcrumbs(trail));

export const articleJsonLd = ({ title, description, path, trail, modified }) =>
  graph(organization, breadcrumbs(trail), {
    '@type': 'TechArticle',
    headline: title,
    description,
    url: abs(path),
    ...(modified && { dateModified: modified }),
    author: { '@id': organizationId },
    publisher: { '@id': organizationId },
  });
