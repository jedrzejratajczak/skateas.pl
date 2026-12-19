import { ContactSection } from '@/components/sections/contact-section';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { documents } from '@/content/documents';
import { cn } from '@/lib/cn';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/dokumenty',
  title: 'Dokumenty do pobrania | Akademia Skateboardingu',
  description:
    'Regulamin, zgoda na udział w zajęciach, zgoda na wycieczkę i cennik Akademii Skateboardingu we Wrocławiu.'
});

export default function DocumentsPage() {
  return (
    <>
      <h1 className="sr-only">Dokumenty</h1>
      <Section className="mb-20 grid grid-cols-1 gap-8 overflow-hidden md:grid-cols-2 md:gap-20">
        {documents.map(document => (
          <div
            key={document.title}
            className="flex flex-col items-center justify-center gap-4 md:gap-8"
          >
            <Title
              title={document.title}
              titleClassName={cn(
                document.tone === 'lilac' && 'text-brand-lilac',
                document.tone === 'blue' && 'text-brand-blue',
                document.tone === 'yellow' && 'text-brand-yellow',
                document.tone === 'mint' && 'text-brand-mint'
              )}
            />
            <Button tone={document.tone} href={document.href} arrow>
              {document.label}
              <span className="sr-only">: {document.title}</span>
            </Button>
          </div>
        ))}
      </Section>
      <ContactSection />
    </>
  );
}
