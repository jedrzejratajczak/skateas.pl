import Link from 'next/link';
import { SignupButton } from '@/components/forms/signup';

import { WhatsAppButton } from '@/components/ui/contact-actions';
import { ExclamationMarks } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import type { LessonKind } from '@/lib/forms/schemas';

export function FinalCta({ kind }: { kind?: LessonKind }) {
  return (
    <Section>
      <div
        data-sticky-hide=""
        data-reveal=""
        className="relative flex flex-col gap-6 overflow-hidden rounded-card border border-line bg-surface-raised p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-14"
      >
        <ExclamationMarks className="absolute -top-2 right-6 w-14 text-brand-yellow/60 lg:right-10 lg:w-20" />
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-title text-fg lg:text-title-lg">
            Gotowi na
            <span className="block ps-5 text-brand-yellow lg:ps-10">
              pierwsze zajęcia?
            </span>
          </h2>
          <p className="max-w-prose text-body text-fg-muted lg:text-body-lg">
            Zapisz dziecko przez formularz albo napisz na WhatsApp. Odpowiemy na
            każde pytanie przed zapisem.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <SignupButton kind={kind} size="lg" arrow>
            Zapisz dziecko
          </SignupButton>
          <WhatsAppButton size="lg" />
          <Link
            href="/kontakt"
            className="inline-flex min-h-11 items-center justify-center font-medium text-fg underline underline-offset-4 hover:text-brand-yellow"
          >
            Masz pytanie? Napisz do nas
          </Link>
        </div>
      </div>
    </Section>
  );
}
