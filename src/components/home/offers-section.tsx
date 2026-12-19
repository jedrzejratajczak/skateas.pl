import Image from 'next/image';
import { ViewTransition } from 'react';

import { Button } from '@/components/ui/button';
import { ArrowIcon, SkateboardDoodle } from '@/components/ui/icons';
import { PreviewLink } from '@/components/ui/preview-link';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { cooperation, type Offer, offers } from '@/content/offers';
import { photoTransitionName } from '@/lib/view-transition';

function OfferCard({ offer }: { offer: Offer }) {
  return (
    <li className="odd:[--deal-delta:-3deg] even:[--deal-delta:3deg] sm:odd:[--deal-delta:-5deg] sm:even:[--deal-delta:5deg] sm:nth-[1]:[--rest:-1deg] sm:nth-[2]:[--rest:0.75deg] sm:nth-[3]:[--rest:-0.75deg] sm:nth-[4]:[--rest:1deg] xl:even:mt-4">
      <PreviewLink
        photo={offer.image}
        href={offer.href}
        className="group/card flex h-full [rotate:var(--rest,0deg)] overflow-hidden rounded-card border-2 border-line bg-surface-raised text-fg shadow-hard transition-[translate,rotate,box-shadow,border-color] duration-[260ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 motion-safe:active:shadow-hard-sm motion-reduce:transition-none sm:flex-col pointer-fine:hover:border-brand-yellow motion-safe:pointer-fine:hover:-translate-y-1.5 motion-safe:pointer-fine:hover:[rotate:0deg] motion-safe:pointer-fine:hover:shadow-[6px_8px_0_#000]"
      >
        <ViewTransition
          name={photoTransitionName(offer.image)}
          share="morph"
          default="none"
        >
          <div className="relative m-3 size-24 shrink-0 overflow-hidden rounded-panel border-2 border-line bg-surface transition-colors duration-[220ms] sm:mb-0 sm:aspect-[4/3] sm:h-auto sm:w-auto pointer-fine:group-hover/card:border-line-strong">
            <Image
              src={offer.image}
              alt=""
              fill
              sizes="(min-width: 1280px) 260px, (min-width: 640px) 50vw, 96px"
              className="object-cover"
              style={{ objectPosition: offer.imageFocus }}
            />
          </div>
        </ViewTransition>
        <div className="flex flex-1 flex-col gap-2 py-3 pe-4 sm:gap-3 sm:p-5 lg:p-6">
          <h3 className="font-display text-card lg:text-card-lg">
            {offer.title}
          </h3>
          <p className="self-start rounded-full border border-brand-yellow/60 px-3 py-0.5 text-small font-semibold text-brand-yellow tabular-nums">
            {offer.price}
          </p>
          <p className="text-body text-fg-muted">{offer.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-1 text-small font-semibold transition-colors duration-[120ms] group-hover/card:text-brand-yellow sm:pt-2 sm:text-body">
            Sprawdź szczegóły
            <ArrowIcon className="size-5 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/card:translate-x-[3px]" />
          </span>
        </div>
      </PreviewLink>
    </li>
  );
}

export function OffersSection() {
  return (
    <Section id={anchors.offers} className="flex flex-col gap-8 lg:gap-10">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="Nauka jazdy" subtitle="na deskorolce">
          Zajęcia prowadzimy we Wrocławiu na skateparkach Biskupin i Sołtysowice
          oraz w Rawiczu. Wybierz formę, która pasuje do Twojego dziecka.
        </SectionHeading>
        <SkateboardDoodle className="hidden w-32 shrink-0 -rotate-6 text-fg/85 sm:block lg:w-40" />
      </div>
      <ul
        data-fx="stack"
        className="grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4"
      >
        {offers.map(offer => (
          <OfferCard key={offer.key} offer={offer} />
        ))}
      </ul>
      <div className="flex flex-col gap-5 rounded-card border-2 border-dashed border-line-strong bg-surface-soft/80 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-card text-fg">
            {cooperation.title} dla organizacji
          </h3>
          <p className="max-w-prose text-body text-fg-muted">
            {cooperation.summary}
          </p>
        </div>
        <Button
          href={cooperation.href}
          variant="secondary"
          arrow
          className="shrink-0"
        >
          Dowiedz się więcej
        </Button>
      </div>
    </Section>
  );
}
