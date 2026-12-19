import Image from 'next/image';
import { type ReactNode, ViewTransition } from 'react';

import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { cn } from '@/lib/cn';
import { photoTransitionName } from '@/lib/view-transition';

type OfferHeroProps = {
  title: string;
  subtitle: string;
  titleClassName: string;
  image: { src: string; alt: string };
  children: ReactNode;
};

export function OfferHero({
  title,
  subtitle,
  titleClassName,
  image,
  children
}: OfferHeroProps) {
  return (
    <Section className="grid grid-cols-[2fr_1fr] items-center xl:min-h-[600px] xl:gap-10">
      <div className="flex max-w-[180px] flex-col gap-6 py-3 pr-1 min-[375px]:max-w-none md:gap-12">
        <Title
          level="h1"
          title={title}
          subtitle={subtitle}
          titleClassName={cn(titleClassName, 'min-[425px]:-left-4 md:-left-10')}
          subtitleClassName="min-[425px]:left-6 md:left-10"
        />
        <p className="font-roboto text-xs text-white sm:text-base xl:text-xl">
          {children}
        </p>
      </div>
      <ViewTransition
        name={photoTransitionName(image.src)}
        share="morph"
        default="none"
      >
        <div className="relative -right-5 h-[300px] w-[150px] min-[425px]:w-[200px] sm:-right-10 sm:h-[400px] sm:w-[250px] md:-right-16 md:h-[400px] md:w-[300px] lg:h-[450px] lg:w-[400px] xl:absolute xl:right-0">
          <Image
            src={image.src}
            alt={image.alt}
            className="pointer-events-none rounded-s-full object-cover object-left"
            fill
            preload
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 300px, 250px"
          />
        </div>
      </ViewTransition>
    </Section>
  );
}
