import Image from 'next/image';

import { SignupButton } from '@/components/forms/signup';
import { CircleSticker } from '@/components/ui/circle-sticker';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { CheckIcon, UnderlineScribble } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { heroLead, trustItems } from '@/content/home';
import { heroPhoto, heroSidePhoto } from '@/content/images';
import { site } from '@/content/site';

export function Hero() {
  return (
    <Section className="grid items-center gap-12 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-14">
      <div className="flex flex-col gap-6 lg:gap-8">
        <h1 className="font-display text-balance">
          <span
            data-fx="rise"
            className="block text-hero text-fg lg:text-hero-lg"
          >
            Zajęcia z deskorolki
          </span>
          <span
            data-fx="rise"
            className="block ps-6 text-hero text-brand-yellow [--rise-delay:80ms] lg:ps-12 lg:text-hero-lg"
          >
            dla{' '}
            <span className="relative inline-block">
              dzieci
              <UnderlineScribble className="absolute inset-x-0 -bottom-2 h-3 w-full text-fg/85 lg:-bottom-3 lg:h-4" />
            </span>
          </span>
        </h1>
        <p
          data-fx="rise-sm"
          className="max-w-prose text-lead text-fg-muted lg:text-lead-lg"
        >
          {heroLead}
        </p>
        <div
          data-sticky-anchor
          data-fx="rise-sm"
          className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <SignupButton size="lg" arrow className="sm:whitespace-nowrap">
            Zapisz dziecko na zajęcia
          </SignupButton>
          <WhatsAppButton size="lg" className="sm:whitespace-nowrap" />
        </div>
        <ul data-fx="rise-sm" className="flex flex-col gap-3">
          {trustItems.map(item => (
            <li key={item} className="flex items-start gap-3 text-body text-fg">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-yellow/15 text-brand-yellow">
                <CheckIcon className="size-4" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mx-auto w-full max-w-md pt-4 pb-8 sm:mb-12 sm:pb-10 lg:mb-0 lg:max-w-none">
        <div
          data-fx="hero-main"
          className="group/main relative z-10 sm:ms-8 pointer-fine:hover:z-20"
        >
          <div data-fx="idle-a">
            <figure
              data-fx="toss"
              className="relative -rotate-2 bg-paper-card p-2 pb-6 shadow-hard-lg transition-[translate,rotate,scale,box-shadow] duration-[300ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] before:absolute before:-top-3 before:left-1/2 before:z-10 before:h-5 before:w-20 before:-translate-x-1/2 before:-rotate-3 before:bg-fg/35 motion-reduce:transition-none motion-safe:pointer-fine:group-hover/main:-translate-y-2 motion-safe:pointer-fine:group-hover/main:scale-[1.015] motion-safe:pointer-fine:group-hover/main:rotate-0 motion-safe:pointer-fine:group-hover/main:shadow-[10px_12px_0_#000]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-raised lg:aspect-[5/4]">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, 100vw"
                  className="object-cover object-[25%_50%]"
                />
              </div>
            </figure>
          </div>
        </div>
        <div
          data-fx="hero-side"
          className="group/side absolute -bottom-8 -left-4 z-10 hidden w-36 sm:block lg:-left-10 lg:w-42 pointer-fine:hover:z-20"
        >
          <div data-fx="idle-b">
            <figure
              data-fx="toss-side"
              className="relative rotate-[4deg] bg-paper-card p-1.5 pb-5 shadow-hard transition-[translate,rotate,scale,box-shadow] duration-[300ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] before:absolute before:-top-2.5 before:left-1/2 before:z-10 before:h-4 before:w-14 before:-translate-x-1/2 before:rotate-2 before:bg-fg/35 motion-reduce:transition-none motion-safe:pointer-fine:group-hover/side:-translate-y-2 motion-safe:pointer-fine:group-hover/side:scale-[1.03] motion-safe:pointer-fine:group-hover/side:rotate-0 motion-safe:pointer-fine:group-hover/side:shadow-[8px_10px_0_#000]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-raised">
                <Image
                  src={heroSidePhoto.src}
                  alt={heroSidePhoto.alt}
                  fill
                  sizes="176px"
                  className="object-cover object-[50%_30%]"
                />
              </div>
            </figure>
          </div>
        </div>
        <div
          data-fx="hero-badge"
          className="absolute -top-6 right-0 z-30 lg:-right-4"
        >
          <CircleSticker
            ring="Akademia Skateboardingu • Wrocław • Rawicz • "
            href={site.documents.certificate}
            hint=": zobacz certyfikat instruktora (PDF)"
            className="rotate-6"
          >
            Certyfikat PSF
          </CircleSticker>
        </div>
      </div>
    </Section>
  );
}
