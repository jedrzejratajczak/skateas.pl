import Link from 'next/link';
import type { ReactNode } from 'react';

import { SignupButton } from '@/components/forms/signup';
import { PhoneReveal, WhatsAppButton } from '@/components/ui/contact-actions';
import { ArrowIcon, CheckIcon, MapPinIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import type { Item } from '@/content/lessons';
import { locationsNote } from '@/content/lessons';
import { locations } from '@/content/locations';
import { cn } from '@/lib/cn';
import type { LessonKind } from '@/lib/forms/schemas';
import type { Tone } from '@/lib/tone';

export function ItemCards({
  title,
  subtitle,
  tone,
  items,
  children,
  footer
}: {
  title: string;
  subtitle?: string;
  tone: Tone;
  items: Item[];
  children?: string;
  footer?: ReactNode;
}) {
  return (
    <Section className="flex flex-col gap-8 lg:gap-10">
      <SectionHeading title={title} subtitle={subtitle} tone={tone}>
        {children}
      </SectionHeading>
      <ul
        data-reveal=""
        data-reveal-group=""
        className={cn(
          'grid gap-4 lg:gap-6',
          items.length === 3 && 'md:grid-cols-3',
          items.length !== 3 && 'sm:grid-cols-2 xl:grid-cols-4'
        )}
      >
        {items.map(item => (
          <li
            key={item.title}
            className={cn(
              'flex flex-col gap-2 rounded-card border border-t-4 border-line bg-surface-soft p-6',
              tone === 'yellow' && 'border-t-brand-yellow',
              tone === 'mint' && 'border-t-brand-mint',
              tone === 'blue' && 'border-t-brand-blue',
              tone === 'lilac' && 'border-t-brand-lilac'
            )}
          >
            <h3
              className={cn(
                'font-display text-card',
                tone === 'yellow' && 'text-brand-yellow',
                tone === 'mint' && 'text-brand-mint',
                tone === 'blue' && 'text-brand-blue',
                tone === 'lilac' && 'text-brand-lilac'
              )}
            >
              {item.title}
            </h3>
            <p className="text-body text-fg-muted">{item.text}</p>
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
      <SectionHeading title={title} subtitle={subtitle} tone="mint" />
      <ul
        data-reveal=""
        data-reveal-group=""
        className="grid gap-6 sm:grid-cols-2"
      >
        {items.map(item => (
          <li key={item.title} className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-mint/15 text-brand-mint">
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
      <SectionHeading title="Gdzie" subtitle="jeździmy" tone="blue">
        {locationsNote}
      </SectionHeading>
      <ul
        data-reveal=""
        data-reveal-group=""
        className="grid gap-4 md:grid-cols-3 lg:gap-6"
      >
        {locations.map(location => (
          <li key={location.name}>
            <a
              href={location.mapUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group/location flex min-h-20 items-center gap-4 rounded-card border border-line bg-surface-soft p-5 transition-colors duration-[120ms] hover:border-brand-blue"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-blue/15 text-brand-blue">
                <MapPinIcon className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="font-medium text-fg">{location.name}</span>
                <span className="text-small text-fg-subtle">
                  {location.area}
                </span>
                <span className="text-small text-brand-blue group-hover/location:underline">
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
  tone,
  signupLabel,
  related
}: {
  title: string;
  text: string;
  kind: LessonKind;
  tone: Tone;
  signupLabel: string;
  related: { href: string; label: string }[];
}) {
  return (
    <div
      data-surface="light"
      data-sticky-hide=""
      className={cn(
        'text-ink',
        tone === 'yellow' && 'bg-brand-yellow',
        tone === 'mint' && 'bg-brand-mint',
        tone === 'blue' && 'bg-brand-blue',
        tone === 'lilac' && 'bg-brand-lilac'
      )}
    >
      <Section id={anchors.terms} className="flex flex-col gap-6">
        <SectionHeading title={title} subtitle="i zapisy" tone={tone} onLight>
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
    </div>
  );
}
