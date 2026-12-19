import Image from 'next/image';

import { ScrollButton } from '@/components/ui/scroll-button';
import { Section } from '@/components/ui/section';

import { OFFERS_SECTION_ID } from './offers-section';
import { SeasonHeadline } from './season-headline';

export function WelcomeSection() {
  return (
    <Section className="grid grid-cols-[2fr_1fr] items-center">
      <div className="flex max-w-[180px] flex-col gap-2.5 py-3 pr-1 min-[375px]:max-w-none md:gap-8">
        <SeasonHeadline builtAt={new Date().toISOString()} />
        <p className="font-roboto text-xs text-white sm:text-base xl:text-xl">
          Szukasz zajawki? Atrakcyjna aktywność na&nbsp;powietrzu? Nowa pasja?
          Jesteś w&nbsp;dobrym miejscu! Akademia Skateboardingu gwarantuje
          rozwój umiejętności, bezpieczną aktywność fizyczną, zdobywanie
          pewności siebie, przełamywanie barier i&nbsp;poznawanie nowych
          przyjaciół. Zapoznaj się z&nbsp;ofertą i&nbsp;postaw na&nbsp;nową,
          wspaniałą przygodę na&nbsp;deskorolce!
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <ScrollButton target={OFFERS_SECTION_ID} tone="yellow">
            Zapisy na zajęcia &gt;&gt;
          </ScrollButton>
        </div>
      </div>
      <div className="relative -right-5 h-[300px] w-[150px] min-[425px]:w-[200px] min-[2000px]:w-[700px] min-[2300px]:w-[800px] sm:-right-10 sm:h-[400px] sm:w-[250px] md:-right-16 md:h-[400px] md:w-[300px] lg:h-[450px] lg:w-[400px] xl:absolute xl:right-0 xl:h-[550px] xl:w-[450px] 2xl:w-[500px]">
        <Image
          src="/home/skate.webp"
          alt="Instruktor Adam skaczący na deskorolce"
          className="pointer-events-none rounded-s-full object-cover object-left"
          fill
          priority
          sizes="(min-width: 2300px) 800px, (min-width: 2000px) 700px, (min-width: 1536px) 500px, (min-width: 1280px) 450px, (min-width: 1024px) 400px, (min-width: 768px) 300px, 250px"
        />
      </div>
    </Section>
  );
}
