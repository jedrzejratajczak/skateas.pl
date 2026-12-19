import { JsonLd } from '@/components/layout/structured-data';
import { ContactSection } from '@/components/sections/contact-section';
import { ItemCards } from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { Button } from '@/components/ui/button';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { TrafficConeDoodle } from '@/components/ui/icons';
import { workshops as page } from '@/content/events';
import { offerByKey } from '@/content/offers';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs, service } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/oferta/warsztaty',
  title: 'Warsztaty deskorolkowe dla szkół, kolonii i na urodziny',
  description:
    'Warsztaty deskorolkowe dla grup 10-15 osób: szkoły, kolonie, eventy i urodziny. Zapewniamy sprzęt, instruktorów i przeszkody. Zapytaj o wycenę.',
  image: 'warsztaty'
});

const offer = offerByKey('workshops');

export default function WorkshopsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/oferta/warsztaty', 'Warsztaty')} />
      <JsonLd
        data={service({
          name: 'Warsztaty deskorolkowe dla grup',
          description:
            'Warsztaty dla grup 10-15 osób ze sprzętem, instruktorami i przeszkodami.',
          path: '/oferta/warsztaty'
        })}
      />
      <OfferHero
        title={page.title}
        subtitle={page.subtitle}
        lead={page.lead}
        price={offer.price}
        image={{
          src: offer.image,
          alt: offer.imageAlt,
          focus: offer.imageFocus
        }}
        actions={
          <>
            <Button href="#kontakt" size="lg" arrow>
              Zapytaj o warsztaty
            </Button>
            <WhatsAppButton size="lg" />
          </>
        }
      />
      <ItemCards
        title="Zapewniamy"
        items={page.provisions}
        gadget={
          <TrafficConeDoodle className="hidden w-16 shrink-0 text-fg/80 sm:block lg:w-20" />
        }
      >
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
