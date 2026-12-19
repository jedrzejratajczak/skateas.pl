import Link from 'next/link';

import { SignupButton } from '@/components/forms/signup';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { ExclamationMarks } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import type { LessonKind } from '@/lib/forms/schemas';

export function FinalCta({ kind }: { kind?: LessonKind }) {
  return (
    <div
      data-surface="light"
      data-sticky-hide=""
      className="relative overflow-x-clip bg-brand-yellow text-ink"
    >
      <p
        aria-hidden="true"
        data-fx="marquee"
        className="pointer-events-none absolute -bottom-6 left-0 font-display text-[7rem] leading-none whitespace-nowrap text-transparent select-none [-webkit-text-stroke:2px_rgb(120_53_15/0.11)] lg:text-[10rem]"
      >
        JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI • JEŹDZIJ Z NAMI •
      </p>
      <Section className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-title lg:text-title-lg">
            <span className="text-brand-yellow-ink">Gotowi na</span>
            <span className="block ps-5 lg:ps-10">
              pierwsze{' '}
              <span className="whitespace-nowrap">
                zajęcia?
                <ExclamationMarks className="ms-2 inline-block w-10 -translate-y-3 text-brand-yellow-ink/50 lg:w-14" />
              </span>
            </span>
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
    </div>
  );
}
