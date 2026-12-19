import Link from 'next/link';
import type { ReactNode } from 'react';

import { SignupButton } from '@/components/forms/signup';
import { PhoneReveal, WhatsAppButton } from '@/components/ui/contact-actions';
import {
  ArrowIcon,
  CheckIcon,
  MapPinIcon,
  QuarterPipeDoodle,
  SkateWheelDoodle
} from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { TornEdge } from '@/components/ui/torn-edge';
import { anchors } from '@/content/anchors';
import type { Item } from '@/content/lessons';
import { locationsNote } from '@/content/lessons';
import { locations } from '@/content/locations';
import { cn } from '@/lib/cn';
import type { LessonKind } from '@/lib/forms/schemas';

export function ItemCards({
  title,
  subtitle,
  items,
  children,
  footer,
  gadget
}: {
  title: string;
  subtitle?: string;
  items: Item[];
  children?: string;
  footer?: ReactNode;
  gadget?: ReactNode;
}) {
  const heading = (
    <SectionHeading title={title} subtitle={subtitle}>
      {children}
    </SectionHeading>
  );
  return (
    <Section className="flex flex-col gap-8 lg:gap-10">
      {gadget ? (
        <div className="flex items-end justify-between gap-6">
          {heading}
          {gadget}
        </div>
      ) : (
        heading
      )}
      <ul
        data-fx="settle"
        className={cn(
          'grid gap-4 lg:gap-6',
          items.length === 3 && 'md:grid-cols-3',
          items.length !== 3 && 'sm:grid-cols-2 xl:grid-cols-4'
        )}
      >
        {items.map((item, index) => (
          <li key={item.title}>
            <div className="flex h-full flex-col gap-2 rounded-card border-2 border-line bg-surface-soft p-6 shadow-hard transition-[border-color,translate] duration-[180ms] ease-standard pointer-fine:hover:-translate-y-0.5 pointer-fine:hover:border-brand-yellow/60">
              <span
                aria-hidden="true"
                className="font-display text-label text-brand-yellow tabular-nums"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-card text-fg">{item.title}</h3>
              <p className="text-body text-fg-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
      {footer}
    </Section>
  );
}

export function BenefitList({
  title,
  subtitle,
  items
}: {
  title: string;
  subtitle?: string;
  items: Item[];
}) {
  return (
    <Section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <SkateWheelDoodle className="w-14 text-fg/85 lg:w-16" />
        <SectionHeading title={title} subtitle={subtitle} />
      </div>
      <ul className="grid gap-6 sm:grid-cols-2">
        {items.map(item => (
          <li key={item.title} className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-yellow/15 text-brand-yellow">
              <CheckIcon className="size-5" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-body-lg font-medium text-fg">{item.title}</h3>
              <p className="text-body text-fg-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function LocationsSection() {
  return (
    <Section className="flex flex-col gap-8 lg:gap-10">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="Gdzie" subtitle="jeździmy">
          {locationsNote}
        </SectionHeading>
        <QuarterPipeDoodle className="hidden w-28 shrink-0 text-fg/80 sm:block lg:w-36" />
      </div>
      <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {locations.map(location => (
          <li key={location.name}>
            <a
              href={location.mapUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group/location flex min-h-20 items-center gap-4 rounded-card border-2 border-line bg-surface-soft p-5 shadow-hard transition-[border-color,scale] duration-[120ms] hover:border-brand-yellow motion-safe:active:scale-[0.985]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-yellow/15 text-brand-yellow">
                <MapPinIcon className="size-5 motion-safe:pointer-fine:group-hover/location:animate-[fx-hop_500ms_ease-out]" />
              </span>
              <span className="flex flex-col">
                <span className="font-medium text-fg">{location.name}</span>
                <span className="text-small text-fg-subtle">
                  {location.area}
                </span>
                <span className="text-small text-brand-yellow group-hover/location:underline">
                  Otwórz w Mapach Google
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function TermsSection({
  title,
  text,
  kind,
  signupLabel,
  related
}: {
  title: string;
  text: string;
  kind: LessonKind;
  signupLabel: string;
  related: { href: string; label: string }[];
}) {
  return (
    <div
      data-surface="light"
      data-sticky-hide=""
      className="relative mt-6 bg-brand-yellow text-ink"
    >
      <TornEdge side="top" className="text-brand-yellow" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-2 overflow-clip"
      >
        <p
          data-fx="marquee"
          className="pointer-events-none absolute -bottom-4 left-0 flex w-max font-display text-[clamp(5rem,13vw,10rem)] leading-none whitespace-nowrap text-transparent select-none [-webkit-text-stroke:2px_rgb(92_59_0/0.1)]"
        >
          <span className="pe-[0.3em]">
            JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI •
          </span>
          <span className="pe-[0.3em]">
            JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI •
          </span>
        </p>
      </div>
      <Section id={anchors.terms} className="relative flex flex-col gap-6">
        <SectionHeading title={title} subtitle="i zapisy" onLight>
          {text}
        </SectionHeading>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <SignupButton kind={kind} variant="ink" size="lg" arrow>
            {signupLabel}
          </SignupButton>
          <WhatsAppButton variant="ink-outline" size="lg" />
        </div>
        <PhoneReveal onLight className="self-start" />
        <ul className="flex flex-col gap-1 border-t border-ink/20 pt-5 sm:flex-row sm:gap-6">
          {related.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group/related inline-flex min-h-11 items-center gap-2 font-medium text-ink underline-offset-4 hover:underline"
              >
                {link.label}
                <ArrowIcon className="size-5 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/related:translate-x-[3px]" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <div className="h-2 bg-[conic-gradient(var(--color-ink)_90deg,transparent_90deg_180deg,var(--color-ink)_180deg_270deg,transparent_270deg)] bg-size-[16px_16px] opacity-25" />
    </div>
  );
}
