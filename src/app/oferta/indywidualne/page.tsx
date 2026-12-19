import { SignupButton } from '@/components/forms/signup';
import {
  BenefitList,
  ItemCards,
  LocationsSection,
  TermsSection
} from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { individualLessons as page } from '@/content/lessons';
import { offerByKey } from '@/content/offers';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/indywidualne',
  title: 'Zajęcia indywidualne z deskorolki Wrocław | Akademia Skateboardingu',
  description:
    'Indywidualne lekcje jazdy na deskorolce we Wrocławiu dla dzieci i dorosłych. 120 zł za 60 minut, program dopasowany do umiejętności, elastyczne terminy.',
  keywords:
    'zajęcia indywidualne deskorolka, lekcje jazdy na deskorolce Wrocław, instruktor deskorolki'
});

const offer = offerByKey('individual');

export default function IndividualLessonsPage() {
  return (
    <>
      <OfferHero
        title={page.title}
        subtitle={page.subtitle}
        tone={offer.tone}
        lead={page.lead}
        price={offer.price}
        priceNote={offer.priceNote}
        image={{ src: offer.image, alt: offer.imageAlt }}
        actions={
          <>
            <SignupButton kind="individual" size="lg" arrow>
              {page.signupLabel}
            </SignupButton>
            <WhatsAppButton size="lg" />
          </>
        }
      />
      <ItemCards
        title={page.audienceTitle}
        subtitle={page.audienceSubtitle}
        tone={offer.tone}
        items={page.audience}
      />
      <BenefitList
        title="Co zyskuje"
        subtitle="Twoje dziecko"
        items={page.benefits}
      />
      <LocationsSection />
      <TermsSection
        title={page.termsTitle}
        text={page.terms}
        kind="individual"
        signupLabel={page.signupLabel}
      />
    </>
  );
}
