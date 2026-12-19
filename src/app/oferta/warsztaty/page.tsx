import Image from 'next/image';

import {
  CONTACT_SECTION_ID,
  ContactSection
} from '@/components/sections/contact-section';
import { OfferHero } from '@/components/sections/offer-hero';
import { PhoneReveal } from '@/components/ui/phone-reveal';
import { NextSectionButton } from '@/components/ui/scroll-button';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/warsztaty',
  title: 'Warsztaty deskorolkowe dla grup | Akademia Skateboardingu',
  description:
    'Warsztaty deskorolkowe dla grup 10-15 osób: szkoły, kolonie, eventy i urodziny. Zapewniamy sprzęt, instruktorów i przeszkody. Program dopasowany do uczestników.',
  keywords:
    'warsztaty deskorolkowe, warsztaty skateboardowe dla szkół, deskorolka na kolonie, urodziny na skateparku'
});

const provisions = [
  {
    icon: '/home/icons/skateboard.svg',
    label: 'kompletny sprzęt, w tym deskorolki, kaski, ochraniacze'
  },
  {
    icon: '/home/icons/check.svg',
    label: 'profesjonalną opiekę wykwalifikowanych instruktorów'
  },
  {
    icon: '/home/icons/skateboarder.svg',
    label: 'dostosowany trening deskorolkowy'
  },
  {
    icon: '/home/icons/ramp.svg',
    label: 'przeszkody, w celu urozmaicenia nauki i zabawy'
  }
];

export default function WorkshopsPage() {
  return (
    <>
      <OfferHero
        title="Warsztaty"
        subtitle="deskorolkowe"
        titleClassName="text-brand-lilac"
        image={{
          src: '/home/offers/offer4.webp',
          alt: 'Warsztaty deskorolkowe dla grupy dzieci'
        }}
      >
        Oferujemy przeprowadzanie warsztatów deskorolkowych dla&nbsp;grup 10-15
        osobowych. Jeśli szukasz ciekawej aktywności dla&nbsp;dzieci
        i&nbsp;młodzieży, zgłoś się&nbsp;do&nbsp;nas! Warsztaty
        są&nbsp;dostosowane zarówno do&nbsp;początkujących, jak i&nbsp;bardziej
        zaawansowanych uczestników. Dodatkowo, zapewniamy możliwość wypożyczenia
        deskorolek oraz sprzętu ochronnego, co&nbsp;umożliwia każdemu pełne
        zaangażowanie w&nbsp;naukę i&nbsp;zabawę. To&nbsp;doskonała okazja,
        aby&nbsp;rozwijać pasję, zdobywać nowe umiejętności i&nbsp;integrować
        się&nbsp;w&nbsp;gronie rówieśników.
      </OfferHero>
      <Section className="relative flex flex-col gap-5 text-xs text-white sm:text-base md:gap-8 xl:text-xl">
        <Title
          title="Dla kogo?"
          titleClassName="text-brand-yellow"
          decoration="questions-left"
        />
        <p className="text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
          Warsztaty deskorolkowe są&nbsp;przeznaczone dla&nbsp;osób, które chcą
          zorganizować wyjątkowe zajęcia, kolonie lub&nbsp;eventy dla&nbsp;grupy
          dzieci i&nbsp;młodzieży. Możemy zorganizować warsztaty zarówno
          jednorazowo, jak&nbsp;i&nbsp;w&nbsp;kilku terminach, dostosowując
          program do&nbsp;potrzeb uczestników.
        </p>
        <h2 className="text-center font-roboto text-base font-bold text-white sm:text-xl xl:text-2xl">
          Zapewniamy:
        </h2>
        <ul className="mb-4 grid grid-cols-2 items-center justify-center gap-4 p-3 text-center font-poetsen-one text-xs text-white sm:text-base lg:grid-cols-4 xl:text-xl">
          {provisions.map(provision => (
            <li
              key={provision.icon}
              className="m-auto flex max-w-[200px] flex-col items-center justify-center gap-2"
            >
              <Image
                src={provision.icon}
                alt=""
                width={36}
                height={36}
                unoptimized
                className="h-[36px] w-[36px]"
              />
              <span>{provision.label}</span>
            </li>
          ))}
        </ul>
        <p className="text-center font-roboto">
          Nasze warsztaty mogą być także świetnym pomysłem na organizację
          urodzin dla dzieci – w takim przypadku szczegóły dotyczące dodatkowych
          atrakcji ustalamy indywidualnie.
        </p>
        <p className="text-center font-roboto">
          Jeśli jesteś zainteresowany organizacją warsztatów, prosimy o kontakt
          przez formularz znajdujący się poniżej lub przez WhatsApp:
        </p>
        <PhoneReveal />
        <p className="text-center font-roboto font-bold">
          Prześlij nam informacje o liczbie uczestników, przedziale wiekowym,
          preferowanych terminach oraz ewentualnych potrzebach dotyczących
          przeszkód lub lokalizacji na skateparku. Chętnie dostosujemy ofertę do
          Twoich oczekiwań!
        </p>
        <NextSectionButton target={CONTACT_SECTION_ID} />
      </Section>
      <ContactSection />
    </>
  );
}
