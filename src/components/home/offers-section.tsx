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
    <li>
      <Link
        href={offer.href}
        className={cn(
          'group/card flex h-full overflow-hidden rounded-card border border-line bg-surface-soft transition-[translate,border-color] duration-[220ms] ease-standard motion-reduce:transition-none sm:flex-col pointer-fine:hover:-translate-y-1',
          offer.tone === 'yellow' && 'hover:border-brand-yellow',
          offer.tone === 'mint' && 'hover:border-brand-mint',
          offer.tone === 'blue' && 'hover:border-brand-blue',
          offer.tone === 'lilac' && 'hover:border-brand-lilac'
        )}
      >
        <ViewTransition
          name={photoTransitionName(offer.image)}
          share="morph"
          default="none"
        >
          <div className="relative w-28 shrink-0 bg-surface-raised sm:aspect-[16/10] sm:w-auto">
            <Image
              src={offer.image}
              alt=""
              fill
              sizes="(min-width: 1280px) 280px, (min-width: 640px) 50vw, 112px"
              className="object-cover"
            />
          </div>
        </ViewTransition>
        <div className="flex flex-1 flex-col gap-2 p-4 sm:gap-3 sm:p-5 lg:p-6">
          <h3
            className={cn(
              'font-display text-card lg:text-card-lg',
              offer.tone === 'yellow' && 'text-brand-yellow',
              offer.tone === 'mint' && 'text-brand-mint',
              offer.tone === 'blue' && 'text-brand-blue',
              offer.tone === 'lilac' && 'text-brand-lilac'
            )}
          >
            {offer.title}
          </h3>
          <p className="self-start rounded-full bg-fg/8 px-3 py-1 text-small font-medium text-fg tabular-nums">
            {offer.price}
          </p>
          <p className="text-body text-fg-muted">{offer.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-1 text-small font-medium text-fg sm:pt-2 sm:text-body">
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
      <ul
        data-reveal=""
        data-reveal-group=""
        className="grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4"
      >
        {offers.map(offer => (
          <OfferCard key={offer.key} offer={offer} />
        ))}
      </ul>
      <div
        data-reveal=""
        className="flex flex-col gap-5 rounded-card border border-line p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8"
      >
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
