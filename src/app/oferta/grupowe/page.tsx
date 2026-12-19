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
import { groupLessons as page } from '@/content/lessons';
import { offerByKey } from '@/content/offers';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs, service } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/oferta/grupowe',
  title: 'Zajęcia grupowe z deskorolki dla dzieci: Wrocław i Rawicz',
  description:
    'Grupowe zajęcia z deskorolki dla dzieci we Wrocławiu i w Rawiczu na trzech poziomach. 300 zł miesięcznie, deskorolka, kask i ochraniacze w cenie.',
  image: 'grupowe'
});

const offer = offerByKey('group');

export default function GroupLessonsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/oferta/grupowe', 'Zajęcia grupowe')} />
      <JsonLd
        data={service({
          name: 'Zajęcia grupowe z deskorolki dla dzieci',
          description:
            'Regularne zajęcia z jazdy na deskorolce w grupach dopasowanych do poziomu.',
          path: '/oferta/grupowe',
          prices: [{ price: '300', unitText: 'miesięcznie' }]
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
            <SignupButton kind="group" size="lg" arrow>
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
        related={[
          {
            href: '/oferta/indywidualne',
            label: 'Wolisz lekcje indywidualne?'
          },
          { href: '/oferta/cennik', label: 'Zobacz cennik' },
          { href: '/kontakt', label: 'Masz pytanie? Napisz' }
        ]}
      />
    </>
  );
}
