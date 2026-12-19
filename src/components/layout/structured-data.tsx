import { locations } from '@/content/locations';
import { site } from '@/content/site';

const offer = (name: string, price: string, url: string) => ({
  '@type': 'Offer',
  price,
  priceCurrency: 'PLN',
  url: `${site.url}${url}`,
  itemOffered: { '@type': 'Service', name }
});

const organization = {
  '@context': 'https://schema.org',
  '@type': 'SportsActivityLocation',
  name: site.name,
  description: 'Zajęcia z deskorolki dla dzieci we Wrocławiu',
  url: site.url,
  logo: `${site.url}/home/logo.webp`,
  image: `${site.url}/home/gallery/gallery13.webp`,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Wrocław',
    addressRegion: 'dolnośląskie',
    addressCountry: 'PL'
  },
  areaServed: ['Wrocław', ...locations.map(location => location.name)],
  makesOffer: [
    offer(
      'Zajęcia grupowe z deskorolki, miesięcznie',
      '300',
      '/oferta/grupowe'
    ),
    offer(
      'Zajęcia indywidualne z deskorolki, 60 minut',
      '120',
      '/oferta/indywidualne'
    )
  ],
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
