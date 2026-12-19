import { JsonLd } from '@/components/layout/structured-data';
import { FileIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { documents } from '@/content/documents';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/dokumenty',
  title: 'Dokumenty do pobrania: regulamin i zgody',
  description:
    'Regulamin, zgoda na udział w zajęciach, zgoda na wycieczkę, polityka prywatności i certyfikat instruktora Akademii Skateboardingu we Wrocławiu.',
  image: 'home'
});

export default function DocumentsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/dokumenty', 'Dokumenty')} />
      <Section className="flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-14">
        <SectionHeading
          level="h1"
          size="hero"
          title="Dokumenty"
          subtitle="do pobrania"
          reveal={false}
        >
          Wszystkie dokumenty są w formacie PDF. Numer konta do przelewu
          znajdziesz w regulaminie.
        </SectionHeading>
        <ul
          data-reveal=""
          data-reveal-group=""
          className="grid gap-4 md:grid-cols-2 lg:gap-6"
        >
          {documents.map(document => (
            <li key={document.href}>
              <a
                href={document.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group/document flex h-full items-start gap-4 rounded-card border border-line bg-surface-soft p-6 transition-colors duration-[120ms] hover:border-brand-yellow"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-yellow/15 text-brand-yellow">
                  <FileIcon className="size-5" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-body-lg font-medium text-fg group-hover/document:text-brand-yellow">
                    {document.title}
                  </span>
                  <span className="text-body text-fg-muted">
                    {document.description}
                  </span>
                  <span className="text-small text-fg-subtle">
                    PDF, otwiera się w nowej karcie
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
