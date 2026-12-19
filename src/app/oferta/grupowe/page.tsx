import { SignupButton } from '@/components/forms/signup';
import {
  BenefitList,
  ItemCards,
  LocationsSection,
  TermsSection
} from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { groupLessons as page } from '@/content/lessons';
import { offerByKey } from '@/content/offers';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/grupowe',
  title:
    'Zajęcia grupowe z deskorolki dla dzieci Wrocław | Akademia Skateboardingu',
  description:
    'Grupowe zajęcia z deskorolki dla dzieci we Wrocławiu: grupy podstawowe, średnio zaawansowane i zaawansowane. 300 zł miesięcznie, sprzęt na zajęciach w cenie.',
  keywords:
    'zajęcia grupowe deskorolka, grupa deskorolkowa dla dzieci Wrocław, nauka jazdy na deskorolce w grupie'
});

const offer = offerByKey('group');

export default function GroupLessonsPage() {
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
            <SignupButton kind="group" size="lg" arrow>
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
      >
        Dzieci uczą się w grupach dopasowanych do umiejętności, więc każde
        zaczyna od swojego poziomu.
      </ItemCards>
      <BenefitList
        title="Co zyskuje"
        subtitle="Twoje dziecko"
        items={page.benefits}
      />
      <LocationsSection />
      <TermsSection
        title={page.termsTitle}
        text={page.terms}
        kind="group"
        signupLabel={page.signupLabel}
      />
    </>
  );
}
