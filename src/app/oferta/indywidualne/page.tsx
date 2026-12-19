import { SignupButton } from '@/components/forms/signup';
import { JsonLd } from '@/components/layout/structured-data';
import {
  BenefitList,
  ItemCards,
  LocationsSection,
  TermsSection
} from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { ProgressionStepsDoodle } from '@/components/ui/icons';
import { individualLessons as page } from '@/content/lessons';
import { offerByKey } from '@/content/offers';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs, service } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/oferta/indywidualne',
  title: 'Lekcje indywidualne jazdy na deskorolce: Wrocław i Rawicz',
  description:
    'Lekcje jazdy na deskorolce jeden na jeden we Wrocławiu i w Rawiczu dla dzieci i dorosłych. 120 zł za 60 minut, w 2-3 osoby 100 zł od osoby. Elastyczne terminy.',
  image: 'indywidualne'
});

const offer = offerByKey('individual');

export default function IndividualLessonsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs('/oferta/indywidualne', 'Zajęcia indywidualne')}
      />
      <JsonLd
        data={service({
          name: 'Lekcje indywidualne jazdy na deskorolce',
          description:
            'Lekcje jeden na jeden albo w 2-3 osoby dla dzieci i dorosłych, z programem dopasowanym do umiejętności.',
          path: '/oferta/indywidualne',
          prices: [
            { price: '120', unitText: 'za lekcję 60 minut' },
            {
              price: '100',
              unitText: 'od osoby za lekcję 60 minut w 2-3 osoby'
            }
          ]
        })}
      />
      <OfferHero
        title={page.title}
        subtitle={page.subtitle}
        lead={page.lead}
        price={offer.price}
        priceNote={offer.priceNote}
        image={{
          src: offer.image,
          alt: offer.imageAlt,
          focus: offer.imageFocus
        }}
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
        gadget={
          <ProgressionStepsDoodle className="hidden w-24 shrink-0 text-fg/80 sm:block lg:w-28" />
        }
        title={page.audienceTitle}
        subtitle={page.audienceSubtitle}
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
        related={[
          { href: '/oferta/grupowe', label: 'Wolisz zajęcia w grupie?' },
          { href: '/oferta/cennik', label: 'Zobacz cennik' },
          { href: '/kontakt', label: 'Masz pytanie? Napisz' }
        ]}
      />
    </>
  );
}
