import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import { KickflipBoardDoodle } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';

export const metadata: Metadata = {
  title: { absolute: 'Nie znaleziono strony | Akademia Skateboardingu' },
  robots: { index: false },
  alternates: { canonical: null }
};

export default function NotFound() {
  return (
    <Section className="flex min-h-[60vh] flex-col justify-center gap-8">
      <div data-fx="idle-gadget" className="w-28 lg:w-36">
        <div className="rotate-0 transition-[rotate] duration-[650ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] motion-reduce:transition-none motion-safe:pointer-fine:hover:rotate-[360deg]">
          <KickflipBoardDoodle className="w-full text-fg" />
        </div>
      </div>
      <SectionHeading
        level="h1"
        size="hero"
        title="Ups!"
        subtitle="nie ma takiej strony"
      >
        Strona mogła zostać przeniesiona albo adres zawiera literówkę.
      </SectionHeading>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/" arrow>
          Wróć na stronę główną
        </Button>
        <Button href="/oferta/cennik" variant="secondary">
          Zobacz cennik
        </Button>
      </div>
    </Section>
  );
}
