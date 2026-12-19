import { type ReactNode, ViewTransition } from 'react';
import { OllieSparksDoodle } from '@/components/ui/icons';
import { PreviewImage } from '@/components/ui/preview-image';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { OFFER_HERO_SIZES } from '@/lib/image-preview';
import { photoTransitionName } from '@/lib/view-transition';

type OfferHeroProps = {
  title: string;
  subtitle: string;
  lead: string;
  price?: string;
  priceNote?: string;
  image: { src: string; alt: string; focus?: string };
  actions: ReactNode;
};

export function OfferHero({
  title,
  subtitle,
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
        <div
          data-sticky-anchor
          className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          {actions}
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div
          data-fx="hero-badge"
          className="pointer-events-none absolute -top-8 -right-4 z-20 w-12 sm:-top-9 sm:-right-6 sm:w-14"
        >
          <div data-fx="idle-marks">
            <OllieSparksDoodle className="w-full text-fg/85" />
          </div>
        </div>
        <div data-fx="hero-main" className="group/main">
          <div data-fx="idle-a">
            <figure
              data-fx="toss"
              className="relative -rotate-2 bg-paper-card p-2 pb-6 shadow-hard-lg transition-[translate,rotate,scale,box-shadow] duration-[300ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] before:absolute before:-top-3 before:left-1/2 before:z-10 before:h-5 before:w-20 before:-translate-x-1/2 before:-rotate-3 before:bg-fg/35 motion-reduce:transition-none motion-safe:pointer-fine:group-hover/main:-translate-y-2 motion-safe:pointer-fine:group-hover/main:scale-[1.015] motion-safe:pointer-fine:group-hover/main:rotate-0 motion-safe:pointer-fine:group-hover/main:shadow-[10px_12px_0_#000]"
            >
              <ViewTransition
                name={photoTransitionName(image.src)}
                share="morph"
                default="none"
              >
                <PreviewImage
                  src={image.src}
                  alt={image.alt}
                  sizes={OFFER_HERO_SIZES}
                  focus={image.focus}
                  className="relative aspect-[4/3] overflow-hidden bg-surface-raised bg-cover bg-center bg-no-repeat lg:aspect-square"
                />
              </ViewTransition>
            </figure>
          </div>
        </div>
      </div>
    </Section>
  );
}
