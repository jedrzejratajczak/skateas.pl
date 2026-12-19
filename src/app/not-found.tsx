import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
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
      <SectionHeading
        level="h1"
        size="hero"
        title="Ups!"
        subtitle="nie ma takiej strony"
        reveal={false}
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
