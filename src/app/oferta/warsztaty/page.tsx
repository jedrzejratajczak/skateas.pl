import { ContactSection } from '@/components/sections/contact-section';
import { ItemCards } from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { Button } from '@/components/ui/button';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { workshops as page } from '@/content/events';
import { offerByKey } from '@/content/offers';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/warsztaty',
  title: 'Warsztaty deskorolkowe dla grup | Akademia Skateboardingu',
  description:
    'Warsztaty deskorolkowe dla grup 10-15 osób: szkoły, kolonie, eventy i urodziny. Zapewniamy sprzęt, instruktorów i przeszkody. Program dopasowany do uczestników.',
  keywords:
    'warsztaty deskorolkowe, warsztaty skateboardowe dla szkół, deskorolka na kolonie, urodziny na skateparku'
});

const offer = offerByKey('workshops');

export default function WorkshopsPage() {
  return (
    <>
      <OfferHero
        title={page.title}
        subtitle={page.subtitle}
        tone={offer.tone}
        lead={page.lead}
        price={offer.price}
        image={{ src: offer.image, alt: offer.imageAlt }}
        actions={
          <>
            <Button href="#kontakt" size="lg" arrow>
              Zapytaj o warsztaty
            </Button>
            <WhatsAppButton size="lg" />
          </>
        }
      />
      <ItemCards title="Zapewniamy" tone={offer.tone} items={page.provisions}>
        {page.birthday}
      </ItemCards>
      <ContactSection
        title="Zamów"
        subtitle="warsztaty"
        intro={page.inquiry}
        placeholder="Liczba osób, wiek, terminy, miejsce"
      />
    </>
  );
}
