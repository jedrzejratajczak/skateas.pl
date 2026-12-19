import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';

import { Button } from '@/components/ui/button';
import { ArrowIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { cooperation, type Offer, offers } from '@/content/offers';
import { cn } from '@/lib/cn';
import { photoTransitionName } from '@/lib/view-transition';

function OfferCard({ offer }: { offer: Offer }) {
  return (
    <li className="odd:[--tilt:-1deg] even:[--tilt:1deg]">
      <Link
        href={offer.href}
        data-surface="light"
        className={cn(
          'group/card flex h-full overflow-hidden rounded-card text-ink transition-[translate,rotate,box-shadow] duration-[220ms] ease-standard motion-safe:active:scale-[0.985] motion-reduce:transition-none sm:flex-col pointer-fine:hover:shadow-[0_20px_40px_-16px_rgb(0_0_0/0.8)] motion-safe:pointer-fine:hover:-translate-y-1.5 motion-safe:pointer-fine:hover:rotate-(--tilt)',
          offer.tone === 'yellow' && 'bg-brand-yellow',
          offer.tone === 'mint' && 'bg-brand-mint',
          offer.tone === 'blue' && 'bg-brand-blue',
          offer.tone === 'lilac' && 'bg-brand-lilac'
        )}
      >
        <ViewTransition
          name={photoTransitionName(offer.image)}
          share="morph"
          default="none"
        >
          <div className="relative m-3 size-24 shrink-0 overflow-hidden rounded-panel bg-ink/10 sm:mb-0 sm:aspect-[16/10] sm:h-auto sm:w-auto">
            <div className="absolute inset-0 transition-transform duration-[500ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/card:scale-[1.06]">
              <Image
                data-fx="inner-parallax"
                src={offer.image}
                alt=""
                fill
                sizes="(min-width: 1280px) 260px, (min-width: 640px) 50vw, 96px"
                className="object-cover"
              />
            </div>
          </div>
        </ViewTransition>
        <div className="flex flex-1 flex-col gap-2 py-3 pe-4 sm:gap-3 sm:p-5 lg:p-6">
          <h3 className="font-display text-card lg:text-card-lg">
            {offer.title}
          </h3>
          <p className="self-start rounded-full bg-ink px-3 py-1 text-small font-semibold text-fg tabular-nums">
            {offer.price}
          </p>
          <p className="text-body text-ink/80">{offer.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-1 text-small font-semibold sm:pt-2 sm:text-body">
            Sprawdź szczegóły
            <ArrowIcon className="size-5 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/card:translate-x-[3px]" />
          </span>
        </div>
      </Link>
    </li>
  );
}

export function OffersSection() {
  return (
    <Section id={anchors.offers} className="flex flex-col gap-8 lg:gap-10">
      <SectionHeading title="Nauka jazdy" subtitle="na deskorolce">
        Zajęcia prowadzimy we Wrocławiu na skateparkach Biskupin i Sołtysowice
        oraz w Rawiczu. Wybierz formę, która pasuje do Twojego dziecka.
      </SectionHeading>
      <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
        {offers.map(offer => (
          <OfferCard key={offer.key} offer={offer} />
        ))}
      </ul>
      <div className="flex flex-col gap-5 rounded-card border border-dashed border-line-strong bg-surface-soft/80 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
        <div className="flex flex-col gap-1">
          <p className="text-small font-medium text-brand-lilac">
            Dla szkół, fundacji i miast
          </p>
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
