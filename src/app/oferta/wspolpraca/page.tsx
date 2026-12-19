import { ContactSection } from '@/components/sections/contact-section';
import { NextSectionLink } from '@/components/ui/next-section-link';
import { PhoneReveal } from '@/components/ui/phone-reveal';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { anchors } from '@/content/anchors';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/wspolpraca',
  title:
    'Współpraca - warsztaty i eventy skateboardowe | Akademia Skateboardingu',
  description:
    'Warsztaty, zajęcia i eventy skateboardowe dla miast, fundacji, stowarzyszeń i organizacji. Porozmawiajmy o współpracy przy aktywnościach dla dzieci i młodzieży.'
});

export default function CooperationPage() {
  return (
    <>
      <Section className="flex flex-col gap-10 text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
        <Title
          level="h1"
          title="Współpraca"
          titleClassName="text-brand-yellow"
        />
        <p>
          Jestem otwarty na stałą współpracę w okresie wakacyjnym z miastami,
          fundacjami, stowarzyszeniami i innymi organizacjami. Wspólnie możemy
          zorganizować warsztaty, zajęcia oraz eventy skateboardowe, które będą
          doskonałą okazją do promowania aktywności fizycznej i rozwijania pasji
          wśród dzieci i młodzieży. Jeśli szukasz partnera do realizacji
          kreatywnych projektów i inicjatyw sportowych, zapraszam do współpracy!
        </p>
        <p>Skontaktuj się ze mną przez WhatsApp:</p>
        <PhoneReveal />
        <p>lub przez formularz kontaktowy</p>
        <NextSectionLink target={anchors.contact} />
      </Section>
      <ContactSection />
    </>
  );
}
