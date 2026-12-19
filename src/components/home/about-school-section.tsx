import Image from 'next/image';

import { NextSectionButton } from '@/components/ui/scroll-button';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';

import { OFFERS_SECTION_ID } from './offers-section';

export function AboutSchoolSection() {
  return (
    <Section className="relative flex flex-col gap-2.5 md:gap-8">
      <Title
        id="akademia"
        title="Akademia"
        subtitle="Skateboardingu"
        titleClassName="text-brand-blue -left-3.5"
        subtitleClassName="-top-1 left-3.5 md:left-10"
        decoration="exclamations"
        decorationClassName="left-[calc(50%+88px)] top-0 md:-top-3 md:left-[calc(50%+130px)]"
      />
      <p className="relative text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
        Akademia skateboardingu jest idealnym miejscem zarówno dla tych, którzy
        chcą postawić pierwsze kroki na deskorolce, jak i&nbsp;dla tych, którzy
        pragną rozwijać swoje umiejętności pod okiem doświadczonych
        instruktorów. Podczas zajęć skupiamy się nie tylko na&nbsp;technikach
        jazdy, ale również na ważnych aspektach takich jak: uważność
        i&nbsp;bezpieczeństwo w otoczeniu, budowanie dobrych relacji
        z&nbsp;rówieśnikami, szacunek do innych, pokonywanie własnych barier
        oraz zwalczanie słabości. Dołącz do nas i&nbsp;odkryj radość
        z&nbsp;jazdy na&nbsp;deskorolce!
      </p>
      <ul className="grid grid-cols-3 place-items-center gap-2.5 p-3 text-center font-poetsen-one text-xs text-brand-yellow sm:text-base xl:text-xl">
        <li className="max-w-36">Różne grupy wiekowe</li>
        <li className="max-w-36">Zajęcia na każdym poziomie</li>
        <li className="max-w-36">Doświadczony instruktor</li>
      </ul>
      <NextSectionButton target={OFFERS_SECTION_ID} />
      <div className="absolute top-0 -left-[120px] h-[200px] w-[200px] scale-x-[-1] min-[375px]:-top-[30px] min-[375px]:-left-[70px] min-[2000px]:-top-[130px] min-[2000px]:left-0 min-[2000px]:rotate-12 sm:-top-[60px] sm:-left-[130px] sm:h-[300px] sm:w-[300px] lg:-top-[80px] lg:-left-[150px] lg:h-[400px] lg:w-[400px]">
        <Image
          src="/home/board1.webp"
          alt=""
          className="pointer-events-none object-cover"
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 300px, 200px"
        />
      </div>
      <div className="absolute -right-[80px] bottom-[60px] h-[130px] w-[130px] scale-x-[-1] -rotate-12 min-[375px]:bottom-[40px] min-[2000px]:right-0 sm:-right-[100px] sm:bottom-[20px] sm:h-[200px] sm:w-[200px] lg:-right-[130px] lg:-bottom-[30px] lg:h-[300px] lg:w-[300px]">
        <Image
          src="/home/board2.webp"
          alt=""
          className="pointer-events-none object-cover"
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 200px, 130px"
        />
      </div>
    </Section>
  );
}
