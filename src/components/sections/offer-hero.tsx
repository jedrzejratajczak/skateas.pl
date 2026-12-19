import Image from 'next/image';
import { type ReactNode, ViewTransition } from 'react';

import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import type { Tone } from '@/lib/tone';
import { photoTransitionName } from '@/lib/view-transition';

type OfferHeroProps = {
  title: string;
  subtitle: string;
  tone: Tone;
  lead: string;
  price?: string;
  priceNote?: string;
  image: { src: string; alt: string };
  actions: ReactNode;
};

export function OfferHero({
  title,
  subtitle,
  tone,
  lead,
  price,
  priceNote,
  image,
  actions
}: OfferHeroProps) {
  return (
    <Section className="grid items-center gap-10 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pt-14">
      <div className="flex flex-col gap-6 lg:gap-8">
        <SectionHeading
          level="h1"
          size="hero"
          title={title}
          subtitle={subtitle}
          tone={tone}
        />
        <p className="max-w-prose text-lead text-fg-muted lg:text-lead-lg">
          {lead}
        </p>
        {price && (
          <p className="flex flex-col gap-1">
            <span className="text-price font-bold text-fg tabular-nums lg:text-price-lg">
              {price}
            </span>
            {priceNote && (
              <span className="text-small text-fg-subtle">{priceNote}</span>
            )}
          </p>
        )}
        <div data-sticky-anchor className="flex flex-col gap-3 sm:flex-row">
          {actions}
        </div>
      </div>
      <figure
        data-fx="hero-main"
        className="mx-auto w-full max-w-md -rotate-2 rounded-control bg-fg p-2 pb-5 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.75)] lg:max-w-none"
      >
        <ViewTransition
          name={photoTransitionName(image.src)}
          share="morph"
          default="none"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[0.25rem] bg-surface-raised lg:aspect-square">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 440px, 100vw"
              className="object-cover"
            />
          </div>
        </ViewTransition>
      </figure>
    </Section>
  );
}
