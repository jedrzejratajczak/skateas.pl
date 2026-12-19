import { locations } from '../content/locations';
import { reviewSources } from '../content/reviews';
import { site } from '../content/site';

const ORGANIZATION_ID = `${site.url}/#organizacja`;
const WEBSITE_ID = `${site.url}/#strona`;

const absolute = (path: string) => new URL(path, site.url).href;

export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: site.name,
        url: site.url,
        inLanguage: 'pl-PL',
        publisher: { '@id': ORGANIZATION_ID }
      },
      {
        '@type': 'SportsActivityLocation',
        '@id': ORGANIZATION_ID,
        name: site.name,
        description:
          'Zajęcia z deskorolki dla dzieci we Wrocławiu z licencjonowanym instruktorem Polish Skate Federation.',
        url: site.url,
        logo: absolute('/home/logo.webp'),
        image: absolute('/og/home.jpg'),
        email: site.email,
        priceRange: '100-300 zł',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Wrocław',
          addressRegion: 'dolnośląskie',
          addressCountry: 'PL'
        },
        areaServed: [
          { '@type': 'City', name: 'Wrocław' },
          ...locations.map(location => ({
            '@type': 'Place',
            name: location.name,
            hasMap: location.mapUrl
          }))
        ],
        sameAs: [
          site.socials.facebook,
          site.socials.instagram,
          reviewSources.google.href
        ]
      }
    ]
  };
}

export function breadcrumbs(path: string, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Strona główna',
        item: site.url
      },
      { '@type': 'ListItem', position: 2, name, item: absolute(path) }
    ]
  };
}

export function faqPage(questions: { title: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(question => ({
      '@type': 'Question',
      name: question.title,
      acceptedAnswer: { '@type': 'Answer', text: question.answer }
    }))
  };
}

type ServicePrice = { price: string; unitText: string };

type ServiceInput = {
  name: string;
  description: string;
  path: string;
  prices?: ServicePrice[];
};

export function service({
  name,
  description,
  path,
  prices = []
}: ServiceInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: 'Nauka jazdy na deskorolce',
    url: absolute(path),
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [
      { '@type': 'City', name: 'Wrocław' },
      { '@type': 'City', name: 'Rawicz' }
    ],
    ...(prices.length > 0 && {
      offers: prices.map(({ price, unitText }) => ({
        '@type': 'Offer',
        price,
        priceCurrency: 'PLN',
        url: absolute(path),
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: 'PLN',
          unitText
        }
      }))
    })
  };
}
