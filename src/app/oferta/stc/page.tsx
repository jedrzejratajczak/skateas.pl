import {
  CampSignupButton,
  CampSignupProvider
} from '@/components/forms/camp-signup';
import { ContactSection } from '@/components/sections/contact-section';
import { PhoneReveal } from '@/components/ui/phone-reveal';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { ZoomableImage } from '@/components/ui/zoomable-image';
import {
  campDay,
  campLearningOutcomes,
  campReasons,
  campSafety,
  campStops,
  campYear
} from '@/content/camp';
import { camp } from '@/content/images';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/stc',
  title: `Skate Trip Camp ${campYear} - półkolonie na deskorolce | Akademia Skateboardingu`,
  description: `Skate Trip Camp ${campYear}: aktywne półkolonie na deskorolce dla dzieci i młodzieży 8–16 lat. 5 dni, 5 skateparków, lipiec i sierpień ${campYear}. Zapisz dziecko!`,
  keywords:
    'półkolonie deskorolka, Skate Trip Camp, obóz skateboardowy dla dzieci, wakacje na deskorolce Wrocław'
});

export default function CampPage() {
  return (
    <CampSignupProvider>
      <Section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] xl:min-h-[600px]">
        <div className="flex flex-col gap-6">
          <Title
            level="h1"
            title="Skate Trip Camp"
            subtitle={String(campYear)}
            titleClassName="text-brand-yellow -left-4 md:-left-8"
            subtitleClassName="left-6 md:left-10"
          />
          <p className="font-poetsen-one text-xl text-white sm:text-2xl">
            Aktywne półkolonie na deskorolce 🚐🛹
          </p>
          <p className="font-roboto text-base font-bold text-brand-yellow xl:text-xl">
            Lipiec i sierpień {campYear} | dzieci i młodzież 8–16 lat
          </p>
          <div className="flex flex-col gap-4 font-roboto text-sm text-white sm:text-base xl:text-lg">
            <p>
              Skate Trip Camp to zajawkowe półkolonie dla dzieci i młodzieży,
              które łączą naukę jazdy na deskorolce, aktywne wakacje i
              niezapomnianą przygodę w gronie rówieśników.
            </p>
            <p>
              Przez 5 dni uczestnicy wspólnie podróżują na 5 różnych skateparków
              w różnych miastach, poznając nowe miejsca, ludzi i style jazdy –
              wszystko pod opieką doświadczonych instruktorów Akademii
              Skateboardingu.
            </p>
          </div>
          <CampSignupButton className="w-fit">
            ZAPISZ SIĘ TERAZ
          </CampSignupButton>
        </div>
        <div className="relative flex justify-center">
          <ZoomableImage
            picture={camp.poster}
            alt={`Skate Trip Camp ${campYear} Plakat`}
            preload
            sizes="(min-width: 1024px) 500px, 100vw"
            className="h-[300px] w-full max-w-[500px] sm:h-[400px] lg:h-[550px]"
          />
        </div>
      </Section>

      <Section className="flex flex-col gap-10 bg-neutral-900/50">
        <div className="flex flex-col gap-8">
          <Title
            title="Jak wygląda tydzień"
            subtitle="Skate Trip Camp?"
            titleClassName="text-brand-mint -left-4"
            subtitleClassName="left-6"
          />
          <p className="mx-auto max-w-3xl text-center font-roboto text-white">
            Każdy dzień to nowa destynacja i nowe wyzwania:
          </p>
          <ul className="grid grid-cols-1 gap-6 text-center md:grid-cols-2 lg:grid-cols-5">
            {campStops.map(stop => (
              <li
                key={stop.city}
                className="flex flex-col gap-2 rounded-xl border border-neutral-800 bg-black/40 p-4"
              >
                <span className="font-poetsen-one text-xl text-brand-mint">
                  {stop.city}
                </span>
                <span className="font-roboto text-sm text-neutral-300">
                  {stop.description}
                </span>
              </li>
            ))}
          </ul>
          <p className="mx-auto max-w-2xl text-center font-roboto text-sm text-white italic">
            Dzieci uczą się adaptować do różnych przeszkód i nawierzchni,
            rozwijają technikę, pewność siebie i kreatywność na desce.
          </p>
        </div>
      </Section>

      <Section className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_450px]">
        <div className="flex flex-col gap-8">
          <Title
            title="Dzień"
            subtitle="półkolonii"
            titleClassName="text-brand-lilac -left-4"
            subtitleClassName="left-6"
          />
          <ol className="flex flex-col gap-4 font-roboto text-white">
            {campDay.map(entry => (
              <li key={entry.time} className="flex items-center gap-4">
                <span className="min-w-[100px] font-bold text-brand-lilac">
                  {entry.time}
                </span>
                <span
                  aria-hidden="true"
                  className="h-[2px] flex-1 bg-neutral-800"
                />
                <span className="text-right">{entry.task}</span>
              </li>
            ))}
          </ol>
          <p className="font-roboto text-sm text-neutral-400">
            Program jest intensywny, ale dostosowany do wieku i możliwości
            uczestników.
          </p>
        </div>
        <ZoomableImage
          picture={camp.schedule}
          alt={`Skate Trip Camp ${campYear} Harmonogram`}
          sizes="(min-width: 1024px) 450px, 100vw"
          className="h-[400px] w-full"
        />
      </Section>

      <Section className="grid grid-cols-1 gap-12 bg-neutral-900/30 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <Title
            title="Czego nauczymy"
            subtitle="Twoje dziecko?"
            titleClassName="text-brand-yellow-strong -left-4"
            subtitleClassName="left-6"
          />
          <ul className="flex list-none flex-col gap-3 font-roboto text-white">
            {campLearningOutcomes.map(skill => (
              <li key={skill} className="flex items-start gap-3">
                <span aria-hidden="true" className="text-brand-yellow-strong">
                  ✔
                </span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-8">
          <Title
            title="Bezpieczeństwo"
            subtitle="i opieka"
            titleClassName="text-brand-mint -left-4"
            subtitleClassName="left-6"
          />
          <ul className="flex list-none flex-col gap-3 font-roboto text-white">
            {campSafety.map(item => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden="true" className="text-brand-mint">
                  🛡
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <Title
            title="Dlaczego warto wybrać"
            subtitle="Skate Trip Camp?"
            titleClassName="text-brand-yellow -left-8"
            subtitleClassName="left-10"
          />
          <ul className="grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {campReasons.map(reason => (
              <li
                key={reason}
                className="flex h-full min-h-[100px] items-center justify-center rounded-2xl border border-neutral-700 bg-gradient-to-br from-neutral-800 to-black p-6 font-roboto text-white"
              >
                <p>{reason}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="flex flex-col gap-12 rounded-t-[50px] border-y border-brand-yellow/30 bg-surface-soft text-white">
        <div className="grid grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:px-0">
          <div className="flex flex-col gap-6">
            <Title
              title="Informacje"
              subtitle="organizacyjne"
              titleClassName="text-brand-yellow -left-4"
              subtitleClassName="left-6"
            />
            <dl className="flex flex-col gap-3 font-roboto text-lg">
              <div>
                <dt className="inline font-bold">Wiek:</dt>{' '}
                <dd className="inline">8–16 lat</dd>
              </div>
              <div>
                <dt className="inline font-bold">Czas trwania:</dt>{' '}
                <dd className="inline">5 dni (pon.–pt.)</dd>
              </div>
              <div>
                <dt className="inline font-bold">Termin:</dt>{' '}
                <dd className="inline">lipiec & sierpień {campYear}</dd>
              </div>
              <div className="mt-4 font-poetsen-one text-2xl font-bold text-brand-yellow">
                <dt className="inline">Koszt:</dt>{' '}
                <dd className="inline">1290 zł / tydzień</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-4">
              <p className="font-roboto text-neutral-400 italic">
                Masz pytania? Zadzwoń lub napisz:
              </p>
              <PhoneReveal />
            </div>
          </div>
          <div className="flex flex-col gap-8 rounded-3xl border border-brand-yellow/20 bg-brand-yellow/5 p-8 backdrop-blur-xs">
            <p className="text-center font-poetsen-one text-xl tracking-wider text-brand-yellow uppercase">
              Zapisz swoje dziecko już dziś!
            </p>
            <CampSignupButton className="w-full py-4 text-center text-xl shadow-xl transition-transform hover:scale-[1.02]">
              OTWÓRZ FORMULARZ ZAPISÓW
            </CampSignupButton>
            <p className="text-center font-roboto text-sm text-neutral-400">
              Liczba miejsc jest ograniczona. Decyduje kolejność zgłoszeń.
            </p>
          </div>
        </div>
      </Section>
      <ContactSection />
    </CampSignupProvider>
  );
}
