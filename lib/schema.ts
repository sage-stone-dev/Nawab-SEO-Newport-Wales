import { SITE, SERVICES, AREAS, Faq } from './site';

export const abs = (path: string) => `${SITE.url}${path === '/' ? '' : path}`;

const NEWPORT = {
  '@type': 'City',
  name: 'Newport',
  sameAs: 'https://en.wikipedia.org/wiki/Newport,_Wales',
  containedInPlace: { '@type': 'Country', name: 'Wales', sameAs: 'https://en.wikipedia.org/wiki/Wales' },
};

export const personSchema = () => ({
  '@type': 'Person',
  '@id': `${SITE.url}/#person`,
  name: SITE.name,
  givenName: 'Nawab',
  familyName: 'Khan',
  jobTitle: SITE.jobTitle,
  description:
    'Local SEO, Google Business Profile, AEO and GEO specialist with three years of experience, helping businesses in Newport, Wales rank on Google Maps and in AI search.',
  url: abs('/about'),
  image: `${SITE.url}/nawab-khan.webp`,
  email: SITE.email,
  telephone: SITE.whatsappDisplay,
  worksFor: { '@id': `${SITE.url}/#business` },
  mainEntityOfPage: abs('/about'),
  knowsAbout: [
    'Local SEO',
    'Search engine optimization',
    'Google Business Profile',
    'Answer Engine Optimization',
    'Generative Engine Optimization',
    'Google Ads',
    'Keyword research',
    'Niche research',
    'Technical SEO',
    'On-page SEO',
    'Off-page SEO',
    'SEO content writing',
    'Ahrefs',
    'Semrush',
  ],
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
});

// No street address on purpose: this is a remote service business.
// Do not add a fake Newport address, it breaks Google guidelines.
export const businessSchema = () => ({
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#business`,
  name: SITE.brand,
  alternateName: ['Nawab Khan SEO', 'Nawab Khan Local SEO Newport'],
  url: SITE.url,
  image: `${SITE.url}/nawab-khan.webp`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.whatsappDisplay,
  founder: { '@id': `${SITE.url}/#person` },
  areaServed: [
    NEWPORT,
    ...AREAS.map((a) => ({
      '@type': 'Place',
      name: `${a.name}, Newport`,
      containedInPlace: { '@type': 'City', name: 'Newport' },
    })),
    { '@type': 'AdministrativeArea', name: 'South Wales' },
  ],
  serviceType: SERVICES.map((s) => s.title),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'SEO services for Newport businesses',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.h1, url: abs(`/services/${s.slug}`), areaServed: NEWPORT },
    })),
  },
  knowsLanguage: ['en'],
});

export const faqSchema = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const pageSchema = (
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'ProfilePage',
  path: string,
  name: string,
  description: string,
) => ({
  '@type': type,
  '@id': `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  inLanguage: 'en-GB',
  isPartOf: { '@id': `${SITE.url}/#website` },
  about: { '@id': `${SITE.url}/#business` },
  mentions: [
    NEWPORT,
    { '@type': 'Thing', name: 'Google Business Profile', sameAs: 'https://en.wikipedia.org/wiki/Google_Business_Profile' },
    { '@type': 'Thing', name: 'Local search engine optimisation', sameAs: 'https://en.wikipedia.org/wiki/Local_search_engine_optimization' },
    { '@type': 'Thing', name: 'Knowledge Graph', sameAs: 'https://en.wikipedia.org/wiki/Google_Knowledge_Graph' },
    { '@type': 'Thing', name: 'Google AI Overviews', sameAs: 'https://en.wikipedia.org/wiki/AI_Overviews' },
  ],
  author: { '@id': `${SITE.url}/#person` },
  dateModified: SITE.updated,
  primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE.url}/nawab-khan-work.webp` },
});

export const graph = (...nodes: object[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
});
