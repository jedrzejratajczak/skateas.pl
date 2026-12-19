import Link from 'next/link';

import { SignupButton } from '@/components/forms/signup';
import { JsonLd } from '@/components/layout/structured-data';
import { FinalCta } from '@/components/sections/final-cta';
import { Button } from '@/components/ui/button';
import {
  ArrowIcon,
  CheckIcon,
  FileIcon,
  HelmetDoodle
} from '@/components/ui/icons';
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

function PriceCard({ card, index }: { card: PricingCard; index: number }) {
  const featured = card.featured === true;
  return (
    <li
      data-fx="price-card"
      className={cn(
        index === 0 &&
          '[--deal-delta:-3deg] [--rise-delay:0ms] lg:[--rest:-1deg]',
        index === 1 &&
          '[--deal-delta:3deg] [--rise-delay:80ms] lg:mt-4 lg:[--rest:0.75deg]',
        index === 2 &&
          '[--deal-delta:-2.5deg] [--rise-delay:160ms] lg:mt-2 lg:[--rest:-0.75deg]'
      )}
    >
      <div
        data-surface={featured ? 'light' : undefined}
        className={cn(
          'relative flex h-full flex-col gap-6 rounded-card border-2 p-6 motion-reduce:transition-none lg:[rotate:var(--rest,0deg)] lg:p-8 motion-safe:pointer-fine:hover:-translate-y-1.5 motion-safe:lg:pointer-fine:hover:[rotate:0deg]',
          featured
            ? 'border-ink bg-paper-card text-ink shadow-hard-lg transition-[translate,rotate,box-shadow] duration-[240ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] before:absolute before:-top-3 before:left-1/2 before:z-10 before:h-5 before:w-20 before:-translate-x-1/2 before:-rotate-2 before:bg-fg/35 motion-safe:pointer-fine:hover:shadow-[8px_10px_0_#000]'
            : 'border-line bg-surface-raised shadow-hard transition-[translate,rotate,box-shadow,border-color] duration-[240ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] pointer-fine:hover:border-brand-yellow motion-safe:pointer-fine:hover:shadow-[6px_8px_0_#000]'
        )}
      >
        <h2
          className={cn(
            'font-display text-card lg:text-card-lg',
            featured ? 'text-ink' : 'text-fg'
          )}
        >
          {card.title}
        </h2>
        <dl className="flex flex-col gap-4">
          {card.pricePoints.map((point, pointIndex) => (
            <div
              key={point.description}
              className={cn(
                'flex flex-col',
                pointIndex > 0 && 'border-t-2 border-dashed border-line pt-4'
              )}
            >
              <dt
                className={cn(
                  'font-display leading-[0.95] tabular-nums',
                  featured &&
                    'self-start border-b-4 border-brand-yellow pb-1 text-[3rem] text-ink lg:text-[3.75rem]',
                  !featured &&
                    /\d/.test(point.price) &&
                    'text-[2.75rem] text-brand-yellow lg:text-[3.25rem]',
                  !(featured || /\d/.test(point.price)) &&
                    'text-[2.5rem] text-fg lg:text-[3rem]'
                )}
              >
                {point.price}
              </dt>
              <dd
                className={cn(
                  'mt-1.5 text-small',
                  featured ? 'text-ink-muted' : 'text-fg-subtle'
                )}
              >
                {point.description}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="flex flex-col gap-3">
          {card.features.map(feature => (
            <li
              key={feature}
              className={cn(
                'flex items-start gap-3 text-body',
                featured ? 'text-ink-muted' : 'text-fg-muted'
              )}
            >
              <span
                className={cn(
                  'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full',
                  featured
                    ? 'bg-brand-yellow text-ink'
                    : 'bg-brand-yellow/15 text-brand-yellow'
                )}
              >
                <CheckIcon className="size-3.5" />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3 pt-2">
          {card.action.type === 'signup' ? (
            <SignupButton
              kind={card.action.kind}
              variant={featured ? 'primary' : 'secondary'}
            >
              {card.action.label}
            </SignupButton>
          ) : (
            <Button
              href={card.action.href}
              variant={featured ? 'primary' : 'secondary'}
            >
              {card.action.label}
            </Button>
          )}
          <Link
            href={card.detailsHref}
            className={cn(
              'group/details inline-flex min-h-11 items-center justify-center gap-2 font-medium transition-colors duration-[120ms]',
              featured
                ? 'text-ink hover:text-brand-yellow-ink'
                : 'text-fg hover:text-brand-yellow'
            )}
          >
            Szczegóły oferty
            <ArrowIcon className="size-5 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/details:translate-x-[3px]" />
          </Link>
        </div>
      </div>
    </li>
  );
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/oferta/cennik', 'Cennik')} />
      <Section className="flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-14">
        <div
          data-sticky-anchor
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeading
            level="h1"
            size="hero"
            title="Cennik"
            subtitle="zajęć"
          >
            Proste ceny bez ukrytych kosztów.
          </SectionHeading>
          <p className="self-start rounded-panel border-2 border-brand-yellow/60 bg-surface-raised px-4 py-2.5 shadow-hard sm:rotate-2 sm:self-end">
            <span className="block font-display text-card leading-none text-brand-yellow">
              Sprzęt w cenie
            </span>
            <span className="mt-1 block text-small text-fg-muted">
              do wypożyczenia na zajęcia
            </span>
          </p>
        </div>
        <ul className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {pricingCards.map((card, index) => (
            <PriceCard key={card.title} card={card} index={index} />
          ))}
        </ul>
      </Section>
      <Section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div data-fx="idle-marks" className="w-14 lg:w-18">
            <HelmetDoodle className="w-full text-fg" />
          </div>
          <SectionHeading title="Dobrze" subtitle="wiedzieć" />
          <Button
            href={site.documents.rules}
            variant="secondary"
            icon={<FileIcon className="size-5" />}
            className="self-start"
          >
            Regulamin (PDF)
          </Button>
        </div>
        <ol data-fx="settle" className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {pricingNotes.map((note, index) => (
            <li key={note.title}>
              <div className="flex h-full flex-col gap-2 rounded-card border-2 border-line bg-surface-soft p-6 shadow-hard transition-[translate,border-color,box-shadow] duration-[180ms] ease-standard motion-reduce:transition-none pointer-fine:hover:-translate-y-1 pointer-fine:hover:border-brand-yellow/70 pointer-fine:hover:shadow-hard-lg">
                <span
                  aria-hidden="true"
                  className="font-display text-label text-brand-yellow tabular-nums"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-card text-fg">{note.title}</h3>
                <p className="text-body text-fg-muted">{note.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <FinalCta />
    </>
  );
}
