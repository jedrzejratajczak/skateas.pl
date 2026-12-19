import Image from 'next/image';

import { SignupButton } from '@/components/forms/signup';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { CheckIcon, UnderlineScribble } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { Tilt } from '@/components/ui/tilt';
import { heroLead, trustItems } from '@/content/home';
import { heroAction, heroPhoto } from '@/content/images';

export function Hero() {
  return (
    <Section className="grid items-center gap-12 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:pt-14">
      <div className="flex flex-col gap-6 lg:gap-8">
        <h1 className="font-display text-balance">
          <span className="block text-hero text-brand-yellow lg:text-hero-lg">
            Zajęcia z deskorolki
          </span>
          <span className="block ps-6 text-hero-sub text-fg lg:ps-12 lg:text-hero-sub-lg">
            dla{' '}
            <span className="relative inline-block">
              dzieci
              <UnderlineScribble className="absolute inset-x-0 -bottom-2 h-3 w-full text-brand-yellow lg:-bottom-3 lg:h-4" />
            </span>
          </span>
        </h1>
        <p className="max-w-prose text-lead text-fg-muted lg:text-lead-lg">
          {heroLead}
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
      <Tilt className="relative isolate mx-auto w-full max-w-md pb-8 sm:pb-10 lg:max-w-none">
        <div
          aria-hidden="true"
          className="absolute inset-6 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(251_210_77/0.14),transparent)]"
        />
        <figure
          data-fx="hero-main"
          className="-rotate-2 rounded-control bg-fg p-2 pb-5 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.75)] sm:ms-8"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[0.25rem] bg-surface-raised lg:aspect-[4/5]">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              preload
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </figure>
        <figure
          data-fx="hero-side"
          className="absolute -bottom-2 -left-2 hidden w-44 rotate-[4deg] rounded-control bg-fg p-1.5 pb-4 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.75)] sm:block lg:-left-6 lg:w-52"
        >
          <div className="relative aspect-[3/2] overflow-hidden rounded-[0.25rem] bg-surface-raised">
            <Image
              src={heroAction.src}
              alt={heroAction.alt}
              fill
              sizes="208px"
              className="object-cover"
            />
          </div>
        </figure>
        <p
          data-fx="hero-badge"
          className="absolute -top-5 right-0 grid size-24 rotate-6 place-items-center rounded-full border-2 border-dashed border-brand-yellow-ink/40 bg-brand-yellow p-2 text-center font-display text-body leading-tight text-ink shadow-lg lg:-right-3 lg:size-28 lg:text-body-lg"
        >
          Licencja PSF
        </p>
      </Tilt>
    </Section>
  );
}
