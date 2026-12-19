import Image from 'next/image';
import Link from 'next/link';

import { ButtonLink } from '@/components/ui/button';
import { DoubleGreaterThanMark } from '@/components/ui/marks';
import { Section } from '@/components/ui/section';
import type { Tone } from '@/content/tone';
import { cn } from '@/lib/cn';

export const OFFERS_SECTION_ID = 'oferta';

type Offer = {
  title: string;
  text: string;
  href: string;
  image: string;
  tone: Tone;
  ink: string;
  lowered?: boolean;
};

const offers: Offer[] = [
  {
    title: 'Zajęcia indywidualne',
    text: 'Spersonalizowana nauka na lekcjach indywidualnych',
    href: '/oferta/indywidualne',
    image: '/home/offers/offer1.webp',
    tone: 'mint',
    ink: '#134E4A'
  },
  {
    title: 'Zajęcia grupowe',
    text: 'Wspólny rozwój i zabawa w grupie',
    href: '/oferta/grupowe',
    image: '/home/offers/offer2.webp',
    tone: 'yellow',
    ink: '#78350F',
    lowered: true
  },
  {
    title: 'Wyjazdy',
    text: 'Jednodniowe wypady pełne wrażeń i ekspresowej nauki',
    href: '/oferta/wyjazdy',
    image: '/home/offers/offer3.webp',
    tone: 'blue',
    ink: '#0C4A6E'
  },
  {
    title: 'Warsztaty',
    text: 'Przeprowadzenie warsztatów deskorolkowych dla grup',
    href: '/oferta/warsztaty',
    image: '/home/offers/offer4.webp',
    tone: 'lilac',
    ink: '#581C86',
    lowered: true
  }
];

function OfferCard({ offer }: { offer: Offer }) {
  return (
    <li>
      <Link
        href={offer.href}
        className={cn(
          'grid grid-cols-[min-content_1fr_min-content] items-center gap-3 rounded-full p-[5px] text-left md:grid-flow-col md:grid-cols-1 md:grid-rows-[min-content_min-content_min-content] md:content-between md:gap-6 md:px-4 md:py-6 md:text-center lg:max-w-[427px] xl:gap-10',
          offer.tone === 'mint' && 'bg-brand-mint',
          offer.tone === 'yellow' && 'bg-brand-yellow',
          offer.tone === 'blue' && 'bg-brand-blue',
          offer.tone === 'lilac' && 'bg-brand-lilac',
          offer.lowered && 'md:translate-y-32'
        )}
      >
        <div className="relative mx-auto h-[70px] w-[70px] overflow-hidden rounded-full md:h-[170px] md:w-[170px]">
          <Image
            src={offer.image}
            alt=""
            className="pointer-events-none rounded-full object-cover object-center"
            fill
            sizes="(min-width: 768px) 170px, 70px"
          />
        </div>
        <div className="gap-3 md:flex md:max-w-[200px] md:flex-col">
          <h2
            className="font-poetsen-one text-base md:text-xl lg:text-2xl xl:text-3xl"
            style={{ color: offer.ink }}
          >
            {offer.title}
          </h2>
          <p className="text-xs text-surface md:mx-auto md:max-w-[224px] md:text-sm lg:text-lg xl:text-xl">
            {offer.text}
          </p>
        </div>
        <DoubleGreaterThanMark
          color={offer.ink}
          className="mr-3 text-[32px] md:mr-0 md:h-10 md:-translate-y-5 md:justify-self-center md:text-[50px] md:font-semibold xl:h-16 xl:-translate-y-8 xl:text-[64px]"
        />
      </Link>
    </li>
  );
}

export function OffersSection() {
  return (
    <Section id={OFFERS_SECTION_ID} className="flex flex-col gap-6 md:gap-12">
      <ul className="grid gap-y-4 md:grid-cols-2 md:place-items-center md:gap-y-10 lg:grid-cols-4 lg:gap-x-4">
        {offers.map(offer => (
          <OfferCard key={offer.href} offer={offer} />
        ))}
      </ul>
      <p className="m-auto max-w-[800px] text-center font-roboto text-xs text-white sm:text-base md:mt-32 xl:text-xl">
        Spraw, aby Twoje wydarzenie było wyjątkowe! Zorganizuję zajęcia, pokazy
        lub warsztaty skateboardingu. Skontaktuj się ze mną i porozmawiajmy o
        współpracy B2B.
      </p>
      <ButtonLink href="/oferta/wspolpraca" tone="mint" className="m-auto">
        Dowiedz się więcej &gt;&gt;
      </ButtonLink>
    </Section>
  );
}
