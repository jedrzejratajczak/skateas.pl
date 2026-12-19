import Image from 'next/image';

import { ContactSection } from '@/components/sections/contact-section';
import { OfferHero } from '@/components/sections/offer-hero';
import { FacebookIcon, InstagramIcon } from '@/components/ui/icons';
import { PhoneReveal } from '@/components/ui/phone-reveal';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { socialLinks } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/wyjazdy',
  title:
    'Wyjazdy jednodniowe na skateparki | Zajęcia z deskorolki dla dzieci Wrocław',
  description:
    'Wyjazdy jednodniowe na skateparki w Polsce dla młodych skaterów. Zwiedzaj nowe miejsca i rozwijaj umiejętności na deskorolce. Aktywność na świeżym powietrzu.',
  keywords:
    'wyjazdy skateboard, skateparki Polska, zajęcia z deskorolki dla dzieci, aktywność na świeżym powietrzu, nauka jazdy na deskorolce'
});

export default function TripsPage() {
  return (
    <>
      <OfferHero
        title="Wyjazdy"
        subtitle="jednodniowe"
        titleClassName="text-brand-blue"
        image={{
          src: '/home/offers/offer3.webp',
          alt: 'Grupa dzieci z deskorolkami i instruktor na rampie skateparku'
        }}
      >
        Co jakiś czas organizujemy tripy – jednodniowe wyjazdy na skateparki w
        różnych miastach, takich jak Rawicz, Leszno, Opole i wiele innych. To
        doskonała okazja dla młodych skaterów, aby odkrywać nowe miejsca,
        doskonalić swoje umiejętności na różnych rampach i przeszkodach, oraz
        spędzać czas w gronie pasjonatów deskorolki. Dołącz do nas i przeżyj
        niezapomniane skateboardingowe przygody!
      </OfferHero>
      <Section className="relative flex flex-col gap-5 md:gap-8">
        <Title
          title="Dla kogo?"
          titleClassName="text-brand-mint"
          decoration="questions-left"
        />
        <p className="text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
          Nasze wyjazdy jednodniowe są{' '}
          <span className="font-bold">otwarte dla każdego</span>, kto chce
          aktywnie spędzić czas,{' '}
          <span className="font-bold">zwiedzić ciekawe miejsca w Polsce</span> i{' '}
          <span className="font-bold">
            rozwijać swoje umiejętności na różnych skateparkach
          </span>
          .
        </p>
        <div className="p-3 text-center font-poetsen-one text-xs sm:text-base xl:text-xl">
          <div className="m-auto max-w-36 text-brand-yellow">
            <div className="flex justify-center gap-2 sm:gap-4 lg:gap-8">
              <Image
                alt=""
                src="/home/icons/people-green.svg"
                width={20}
                height={16}
                unoptimized
                className="sm:mb-2 sm:scale-150 lg:mb-4 lg:scale-[2]"
              />
              <Image
                alt=""
                src="/home/icons/people-pink.svg"
                width={32}
                height={26}
                unoptimized
                className="sm:mb-2 sm:scale-150 lg:mb-4 lg:scale-[2]"
              />
            </div>
            Dla każdego!
          </div>
        </div>
      </Section>
      <Section className="relative flex flex-col gap-6 text-xs text-white sm:text-base md:gap-8 lg:gap-10 xl:text-xl">
        <Title
          title="Terminy"
          subtitle="wyjazdów"
          titleClassName="text-brand-yellow -left-10 md:-left-16"
          subtitleClassName="left-6"
        />
        <p className="text-center font-roboto">
          Terminy wyjazdów regularnie wrzucamy na stronę internetową i nasze
          social media, więc koniecznie nas obserwuj, żeby niczego nie
          przegapić!
        </p>
        <ul className="flex justify-center gap-4 sm:gap-10 lg:gap-20">
          {socialLinks.map(({ network, label, href }) => {
            const Icon = network === 'facebook' ? FacebookIcon : InstagramIcon;
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Icon
                    size={24}
                    className="transition-colors hover:text-brand-mint sm:scale-[1.5] lg:scale-[2]"
                  />
                </a>
              </li>
            );
          })}
        </ul>
        <p className="text-center font-roboto">
          Ceny wyjazdów zależą od docelowego miejsca, dlatego zachęcamy do
          kontaktu przez formularz lub WhatsApp, aby uzyskać szczegółowe
          informacje. Prosimy również o podanie, który wyjazd Państwa
          interesuje, abyśmy mogli odpowiedzieć jak najszybciej.
        </p>
        <p className="text-center font-roboto">
          Zapisy na wyjazdy można dokonać przez WhatsApp, co pozwala szybko i
          wygodnie zarezerwować miejsce:
        </p>
        <PhoneReveal />
      </Section>
      <ContactSection />
    </>
  );
}
