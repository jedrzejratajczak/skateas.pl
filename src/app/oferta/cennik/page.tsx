import Link from 'next/link';

import { SignupButton } from '@/components/forms/signup';
import { JsonLd } from '@/components/layout/structured-data';
import { FinalCta } from '@/components/sections/final-cta';
import { Button } from '@/components/ui/button';
import { ArrowIcon, CheckIcon, FileIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import {
  type PricingCard,
  pricingCards,
  pricingNotes
} from '@/content/pricing';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/oferta/cennik',
  title: 'Cennik zajęć z deskorolki dla dzieci',
  description:
    'Cennik zajęć z deskorolki we Wrocławiu i w Rawiczu: grupowe 300 zł miesięcznie, indywidualne 120 zł za 60 minut, w 2-3 osoby 100 zł od osoby. Sprzęt w cenie.',
  image: 'home'
});

function PriceCard({ card }: { card: PricingCard }) {
  return (
    <li
      className={cn(
        'flex flex-col gap-6 rounded-card border border-t-4 border-line bg-surface-soft p-6 lg:p-8',
        card.tone === 'yellow' && 'border-t-brand-yellow',
        card.tone === 'mint' && 'border-t-brand-mint',
        card.tone === 'lilac' && 'border-t-brand-lilac',
        card.tone === 'blue' && 'border-t-brand-blue'
      )}
    >
      <h2
        className={cn(
          'font-display text-card lg:text-card-lg',
          card.tone === 'yellow' && 'text-brand-yellow',
          card.tone === 'mint' && 'text-brand-mint',
          card.tone === 'lilac' && 'text-brand-lilac',
          card.tone === 'blue' && 'text-brand-blue'
        )}
      >
        {card.title}
      </h2>
      <dl className="flex flex-col gap-4">
        {card.pricePoints.map(point => (
          <div key={point.description} className="flex flex-col">
            <dt className="text-price font-bold text-fg tabular-nums lg:text-price-lg">
              {point.price}
            </dt>
            <dd className="text-small text-fg-subtle">{point.description}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-col gap-3">
        {card.features.map(feature => (
          <li
            key={feature}
            className="flex items-start gap-3 text-body text-fg-muted"
          >
            <CheckIcon className="mt-1 size-4 shrink-0 text-brand-mint" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-3 pt-2">
        {card.action.type === 'signup' ? (
          <SignupButton kind={card.action.kind} variant="tone" tone={card.tone}>
            {card.action.label}
          </SignupButton>
        ) : (
          <Button href={card.action.href} variant="tone" tone={card.tone}>
            {card.action.label}
          </Button>
        )}
        <Link
          href={card.detailsHref}
          className="group/details inline-flex min-h-11 items-center justify-center gap-2 font-medium text-fg"
        >
          Szczegóły oferty
          <ArrowIcon className="size-5 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/details:translate-x-[3px]" />
        </Link>
      </div>
    </li>
  );
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/oferta/cennik', 'Cennik')} />
      <Section className="flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-14">
        <div data-sticky-anchor>
          <SectionHeading
            level="h1"
            size="hero"
            title="Cennik"
            subtitle="zajęć"
            reveal={false}
          >
            Proste ceny bez ukrytych kosztów. Deskorolkę, kask i ochraniacze
            dostaniesz na każdych zajęciach.
          </SectionHeading>
        </div>
        <ul
          data-reveal=""
          data-reveal-group=""
          className="grid gap-4 lg:grid-cols-3 lg:gap-6"
        >
          {pricingCards.map(card => (
            <PriceCard key={card.title} card={card} />
          ))}
        </ul>
      </Section>
      <Section className="flex flex-col gap-8 lg:gap-10">
        <SectionHeading title="Dobrze" subtitle="wiedzieć" tone="blue" />
        <dl
          data-reveal=""
          data-reveal-group=""
          className="grid gap-4 sm:grid-cols-2 lg:gap-6"
        >
          {pricingNotes.map(note => (
            <div
              key={note.title}
              className="flex flex-col gap-2 rounded-panel border border-line p-6"
            >
              <dt className="text-body-lg font-medium text-fg">{note.title}</dt>
              <dd className="text-body text-fg-muted">{note.text}</dd>
            </div>
          ))}
        </dl>
        <Button
          href={site.documents.rules}
          variant="secondary"
          icon={<FileIcon className="size-5" />}
          className="self-start"
        >
          Regulamin (PDF)
        </Button>
      </Section>
      <FinalCta />
    </>
  );
}
