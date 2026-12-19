import { ContactSection } from '@/components/sections/contact-section';
import {
  LessonLocations,
  LessonTerms,
  WhyLessons
} from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/grupowe',
  title:
    'Zajęcia grupowe z deskorolki dla dzieci Wrocław | Akademia Skateboardingu',
  description:
    'Grupowe zajęcia z deskorolki dla dzieci we Wrocławiu: grupy podstawowe, średnio zaawansowane i zaawansowane. Nauka w gronie rówieśników pod okiem instruktora.',
  keywords:
    'zajęcia grupowe deskorolka, grupa deskorolkowa dla dzieci Wrocław, nauka jazdy na deskorolce w grupie'
});

export default function GroupLessonsPage() {
  return (
    <>
      <OfferHero
        title="Zajęcia"
        subtitle="grupowe"
        titleClassName="text-brand-yellow"
        image={{
          src: '/home/offers/offer2.webp',
          alt: 'Dzieci podczas grupowych zajęć z deskorolki'
        }}
      >
        Zajęcia grupowe w&nbsp;naszej Akademii Skateboardingu to&nbsp;doskonała
        okazja, by&nbsp;uczyć się&nbsp;i&nbsp;rozwijać w&nbsp;gronie
        rówieśników. Pod&nbsp;okiem doświadczonego instruktora, uczniowie
        nie&nbsp;tylko doskonalą swoje umiejętności na&nbsp;deskorolce,
        ale&nbsp;także uczą się&nbsp;współpracy i&nbsp;nawiązują trwałe
        przyjaźnie. Nasze zajęcia są&nbsp;pełne energii i&nbsp;radości,
        co&nbsp;sprawia, że&nbsp;nauka staje się&nbsp;prawdziwą przyjemnością.
      </OfferHero>
      <WhyLessons
        titleClassName="text-brand-blue"
        signupTone="blue"
        pricingTone="yellow"
      >
        <p>
          Zajęcia grupowe w&nbsp;naszej Akademii skateboardingu
          są&nbsp;dostosowane do&nbsp;różnych poziomów zaawansowania,
          aby&nbsp;każdy uczestnik mógł czerpać maksymalne korzyści
          z&nbsp;nauki.
        </p>
        <p>
          <span className="block font-bold">Grupy podstawowe:</span>
          Dla tych, którzy dopiero zaczynają swoją przygodę z deskorolką, tu
          uczymy się jazdy od początku: od stania na desce po płynne
          przemieszczanie się do przodu.
        </p>
        <p>
          <span className="block font-bold">Grupy średnio zaawansowane:</span>
          Tych, którzy potrafią już&nbsp;stanąć na&nbsp;deskorolce, odpychać
          się, skręcać i&nbsp;czują się&nbsp;pewnie w&nbsp;jeździe, a&nbsp;może
          nawet znają kilka trików, zapraszamy do&nbsp;grupy średnio
          zaawansowanej.
        </p>
        <p>
          <span className="block font-bold">Grupy zaawansowane:</span>
          Jeśli masz już&nbsp;opanowane podstawy, pewnie poruszasz
          się&nbsp;na&nbsp;deskorolce i&nbsp;znasz kilka trików,
          to&nbsp;zapraszamy do&nbsp;grupy zaawansowanej. W&nbsp;tej&nbsp;grupie
          skupimy się&nbsp;na&nbsp;doskonaleniu techniki, nauce bardziej
          skomplikowanych trików oraz podnoszeniu umiejętności na wyższym
          poziomie. To&nbsp;idealna opcja dla&nbsp;tych, którzy chcą rozwijać
          swoją pasję i&nbsp;osiągać coraz lepsze wyniki na&nbsp;deskorolce.
        </p>
      </WhyLessons>
      <LessonLocations
        subtitle="zajęć grupowych"
        titleClassName="text-brand-mint -left-4"
      />
      <LessonTerms
        kind="group"
        subtitle="zajęć grupowych"
        titleClassName="text-brand-yellow -left-10 md:-left-16"
        signupTone="yellow"
        signupLabel="Zapisz na zajęcia grupowe >>"
        intro={
          <>
            Terminy zajęć grupowych są&nbsp;ustalane na&nbsp;bieżąco,
            aby&nbsp;dopasować się&nbsp;do&nbsp;potrzeb uczestników.
            Aby&nbsp;zapisać dziecko, skontaktuj się&nbsp;z&nbsp;nami przez
            WhatsApp:
          </>
        }
      />
      <ContactSection />
    </>
  );
}
