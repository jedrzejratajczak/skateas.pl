import Link from 'next/link';

import { SignupButton } from '@/components/forms/signup';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { Section } from '@/components/ui/section';
import { TornEdge } from '@/components/ui/torn-edge';
import type { LessonKind } from '@/lib/forms/schemas';

export function FinalCta({ kind }: { kind?: LessonKind }) {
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
          className="pointer-events-none absolute -bottom-4 left-0 flex w-max font-display text-[clamp(5rem,13vw,10rem)] leading-none whitespace-nowrap text-transparent select-none [-webkit-text-stroke:2px_rgb(92_59_0/0.12)]"
        >
          <span className="pe-[0.3em]">
            JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI •
          </span>
          <span className="pe-[0.3em]">
            JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI •
          </span>
        </p>
      </div>
      <Section className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-title lg:text-title-lg">
            <span className="block">Gotowi na</span>
            <span className="block ps-5 lg:ps-10">pierwsze zajęcia?</span>
          </h2>
          <p className="max-w-prose text-body text-ink/80 lg:text-body-lg">
            Zapisz dziecko przez formularz albo napisz na WhatsApp. Odpowiemy na
            każde pytanie przed zapisem.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <SignupButton kind={kind} variant="ink" size="lg" arrow>
            Zapisz dziecko
          </SignupButton>
          <WhatsAppButton variant="ink-outline" size="lg" />
          <Link
            href="/kontakt"
            className="inline-flex min-h-11 items-center justify-center font-medium text-ink underline underline-offset-4 hover:text-brand-yellow-ink"
          >
            Masz pytanie? Napisz do nas
          </Link>
        </div>
      </Section>
      <div className="h-2 bg-[conic-gradient(var(--color-ink)_90deg,transparent_90deg_180deg,var(--color-ink)_180deg_270deg,transparent_270deg)] bg-size-[16px_16px] opacity-25" />
    </div>
  );
}
