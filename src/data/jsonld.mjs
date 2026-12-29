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

export const breadcrumbJsonLd = (trail) => graph(breadcrumbs(trail));

export const softwarePageJsonLd = ({ title, description, path, trail }) =>
  graph(breadcrumbs(trail), {
    '@type': 'WebPage',
    url: abs(path),
    name: title,
    description,
    isPartOf: { '@id': websiteId },
    about: { '@id': softwareId },
  });

export const articleJsonLd = ({ title, description, path, trail, modified, image }) =>
  graph(organization, breadcrumbs(trail), {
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
  });
