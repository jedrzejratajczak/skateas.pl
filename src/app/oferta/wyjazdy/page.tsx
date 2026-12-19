import { JsonLd } from '@/components/layout/structured-data';
import { ContactSection } from '@/components/sections/contact-section';
import { ItemCards } from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { Button } from '@/components/ui/button';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { FacebookIcon, FileIcon, InstagramIcon } from '@/components/ui/icons';
import { trips as page } from '@/content/events';
import { offerByKey } from '@/content/offers';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/oferta/wyjazdy',
  title: 'Wyjazdy na skateparki dla dzieci z Wrocławia',
  description:
    'Jednodniowe wyjazdy na skateparki w Rawiczu, Lesznie, Opolu i innych miastach. Nowe przeszkody i dzień z deską w grupie. Zapytaj o najbliższy termin.',
  image: 'wyjazdy'
});

const offer = offerByKey('trips');

export default function TripsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/oferta/wyjazdy', 'Wyjazdy')} />
      <OfferHero
        title={page.title}
        subtitle={page.subtitle}
        tone={offer.tone}
        lead={page.lead}
        image={{ src: offer.image, alt: offer.imageAlt }}
        actions={
          <>
            <WhatsAppButton
              variant="primary"
              size="lg"
              label="Zapytaj na WhatsApp"
            />
            <Button href="#kontakt" variant="secondary" size="lg">
              Napisz wiadomość
            </Button>
          </>
        }
      />
      <ItemCards
        title="Jak to"
        subtitle="działa"
        tone={offer.tone}
        items={page.details}
        footer={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={site.socials.facebook}
              variant="secondary"
              icon={<FacebookIcon className="size-5" />}
            >
              Terminy na Facebooku
            </Button>
            <Button
              href={site.socials.instagram}
              variant="secondary"
              icon={<InstagramIcon className="size-5" />}
            >
              Terminy na Instagramie
            </Button>
            <Button
              href={site.documents.tripConsent}
              variant="secondary"
              icon={<FileIcon className="size-5" />}
            >
              Zgoda na wycieczkę (PDF)
            </Button>
          </div>
        }
      >
        {page.audience}
      </ItemCards>
      <ContactSection
        title="Zapytaj"
        subtitle="o wyjazd"
        tone="blue"
        placeholder="Który wyjazd Cię interesuje?"
      />
    </>
  );
}
