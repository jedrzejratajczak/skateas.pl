import Image from 'next/image';

import { SignupButton } from '@/components/forms/signup';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { CheckIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { hero, trustItems } from '@/content/home';
import { heroPhoto } from '@/content/images';
import { seasonOf } from '@/lib/season';

import { SeasonBadge } from './season-badge';

export function Hero() {
  return (
    <Section className="grid items-center gap-10 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pt-14">
      <div className="flex flex-col gap-6 lg:gap-8">
        <SeasonBadge initial={seasonOf(new Date())} />
        <SectionHeading
          level="h1"
          size="hero"
          title={hero.title}
          subtitle={hero.subtitle}
          reveal={false}
        />
        <p className="max-w-prose text-lead text-fg-muted lg:text-lead-lg">
          {hero.lead}
        </p>
        <div data-sticky-anchor className="flex flex-col gap-3 sm:flex-row">
          <SignupButton size="lg" arrow>
            Zapisz dziecko na zajęcia
          </SignupButton>
          <WhatsAppButton size="lg" />
        </div>
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {trustItems.map(item => (
            <li key={item} className="flex items-start gap-3 text-body text-fg">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-mint/15 text-brand-mint">
                <CheckIcon className="size-4" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface-raised lg:aspect-[4/5]">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          preload
          sizes="(min-width: 1024px) 520px, 100vw"
          className="object-cover object-[50%_30%]"
        />
      </div>
    </Section>
  );
}
