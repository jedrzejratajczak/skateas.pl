import { ContactSection } from '@/components/sections/contact-section';
import {
  LessonLocations,
  LessonTerms,
  WhyLessons
} from '@/components/sections/lesson-sections';
import { OfferHero } from '@/components/sections/offer-hero';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/indywidualne',
  title: 'Zajęcia indywidualne z deskorolki Wrocław | Akademia Skateboardingu',
  description:
    'Indywidualne lekcje jazdy na deskorolce we Wrocławiu dla dzieci i dorosłych. Program dopasowany do umiejętności, pełna uwaga instruktora, elastyczne terminy.',
  keywords:
    'zajęcia indywidualne deskorolka, lekcje jazdy na deskorolce Wrocław, instruktor deskorolki'
});

export default function IndividualLessonsPage() {
  return (
    <>
      <OfferHero
        title="Zajęcia"
        subtitle="indywidualne"
        titleClassName="text-brand-mint"
        image={{
          src: '/home/offers/offer1.webp',
          alt: 'Indywidualna lekcja jazdy na deskorolce'
        }}
      >
        Zajęcia indywidualne w&nbsp;naszej Akademii skateboardingu
        to&nbsp;idealne rozwiązanie dla&nbsp;tych, którzy pragną szybkich
        postępów i&nbsp;pełnej uwagi instruktora. Podczas lekcji jeden
        na&nbsp;jeden, instruktor dostosowuje program do&nbsp;indywidualnych
        potrzeb i&nbsp;umiejętności uczestnika, zapewniając maksymalną
        efektywność nauki. To&nbsp;doskonała okazja, by&nbsp;skupić
        się&nbsp;na&nbsp;szczegółach, poprawić technikę i&nbsp;opanować wybrane
        triki w&nbsp;komfortowym tempie.
      </OfferHero>
      <WhyLessons
        titleClassName="text-brand-yellow"
        signupTone="yellow"
        pricingTone="mint"
      >
        <p>
          Nasze lekcje są&nbsp;idealne zarówno dla&nbsp;początkujących, którzy
          dopiero stawiają pierwsze kroki na&nbsp;deskorolce,
          jak&nbsp;i&nbsp;dla&nbsp;zaawansowanych skaterów, którzy chcą
          doskonalić swoje umiejętności i&nbsp;uczyć się&nbsp;nowych trików.
        </p>
        <p>
          Dzięki indywidualnemu podejściu instruktora, każdy uczestnik może
          liczyć na&nbsp;dostosowany do&nbsp;swoich potrzeb program nauki, który
          pomoże mu&nbsp;osiągnąć zamierzone cele.
        </p>
      </WhyLessons>
      <LessonLocations
        subtitle="zajęć indywidualnych"
        titleClassName="text-brand-lilac -left-4"
      />
      <LessonTerms
        kind="individual"
        subtitle="zajęć indywidualnych"
        titleClassName="text-brand-blue -left-10 md:-left-16"
        signupTone="blue"
        signupLabel="Zapisz na zajęcia >>"
        intro={
          <>
            Terminy zajęć indywidualnych są&nbsp;ustalane elastycznie,
            aby&nbsp;dopasować się&nbsp;do&nbsp;Twojego grafiku.
            Aby&nbsp;zapisać dziecko, skontaktuj się&nbsp;z&nbsp;nami przez
            WhatsApp:
          </>
        }
        outro={
          <>
            W wiadomości prosimy o&nbsp;podanie preferowanych dni, abyśmy mogli
            jak najlepiej dostosować termin zajęć do Waszych potrzeb.
          </>
        }
      />
      <ContactSection />
    </>
  );
}
