import { JsonLd } from '@/components/layout/structured-data';
import { ContactSection } from '@/components/sections/contact-section';
import { ItemCards } from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { Button } from '@/components/ui/button';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { TrafficConeDoodle } from '@/components/ui/icons';
import { cooperationPage as page } from '@/content/events';
import { cooperationPhoto } from '@/content/images';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/oferta/wspolpraca',
  title: 'Warsztaty i eventy skateboardowe dla organizacji',
  description:
    'Warsztaty, zajęcia i eventy skateboardowe dla miast, fundacji, stowarzyszeń i organizacji. Porozmawiajmy o współpracy przy aktywnościach dla dzieci i młodzieży.',
  image: 'wspolpraca'
});

export default function CooperationPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/oferta/wspolpraca', 'Współpraca')} />
      <OfferHero
        title={page.title}
        subtitle={page.subtitle}
        lead={page.lead}
        image={cooperationPhoto}
        actions={
          <>
            <Button href="#kontakt" size="lg" arrow>
              Porozmawiajmy
            </Button>
            <WhatsAppButton size="lg" />
          </>
        }
      />
      <ItemCards
        gadget={
          <TrafficConeDoodle className="hidden w-16 shrink-0 text-fg/80 sm:block lg:w-20" />
        }
        title="Co możemy"
        subtitle="zrobić razem"
        items={page.formats}
      />
      <ContactSection
        title="Porozmawiajmy"
        subtitle="o współpracy"
        placeholder="Organizacja, termin i rodzaj wydarzenia"
      />
    </>
  );
}
