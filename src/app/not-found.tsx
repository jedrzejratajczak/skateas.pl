import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';

export const metadata: Metadata = {
  title: { absolute: 'Nie znaleziono strony | Akademia Skateboardingu' },
  robots: { index: false },
  alternates: { canonical: null }
};

export default function NotFound() {
  return (
    <Section className="flex min-h-[60vh] flex-col items-center justify-center gap-8 text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
      <Title
        level="h1"
        title="Ups!"
        subtitle="Nie ma takiej strony"
        titleClassName="text-brand-yellow"
      />
      <p>Strona mogła zostać przeniesiona albo adres zawiera literówkę.</p>
      <Button href="/" tone="yellow" arrow>
        Wróć na stronę główną
      </Button>
    </Section>
  );
}
