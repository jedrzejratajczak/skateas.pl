import { site } from '@/content/site';

const organization = {
  '@context': 'https://schema.org',
  '@type': 'SportsActivityLocation',
  name: site.name,
  description: 'Profesjonalna szkoła deskorolki dla dzieci we Wrocławiu',
  url: site.url,
  logo: `${site.url}/home/logo.webp`,
  image: `${site.url}/home/skate.webp`,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Wrocław',
    addressRegion: 'dolnośląskie',
    addressCountry: 'PL'
  },
  areaServed: 'Wrocław',
  sameAs: [site.socials.facebook, site.socials.instagram]
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, '\\u003c')
      }}
    />
  );
}
