import Link from 'next/link';

import { JsonLd } from '@/components/layout/structured-data';
import { FileIcon, SkateToolDoodle } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { documents } from '@/content/documents';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/dokumenty',
  title: 'Dokumenty do pobrania: regulamin i zgody',
  description:
    'Regulamin, zgoda na udział w zajęciach, zgoda na wycieczkę, polityka prywatności i certyfikat instruktora Akademii Skateboardingu.',
  image: 'home'
});

export default function DocumentsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/dokumenty', 'Dokumenty')} />
      <Section className="flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-14">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            level="h1"
            size="hero"
            title="Dokumenty"
            subtitle="do pobrania"
          >
            Wszystkie dokumenty są w formacie PDF. Numer konta do przelewu
            znajdziesz w regulaminie.
          </SectionHeading>
          <div data-fx="idle-gadget" className="hidden shrink-0 sm:block">
            <div className="rotate-12 transition-[rotate] duration-[300ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] motion-reduce:transition-none motion-safe:pointer-fine:hover:rotate-0">
              <SkateToolDoodle className="w-16 text-fg/80 lg:w-20" />
            </div>
          </div>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {documents.map(document => (
            <li key={document.href}>
              <a
                href={document.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group/document flex h-full items-start gap-4 rounded-card border-2 border-line bg-surface-soft p-6 shadow-hard transition-colors duration-[120ms] hover:border-brand-yellow"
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
                  <span className="text-small text-fg-subtle">Podgląd PDF</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-body text-fg-muted">
          Zasady przetwarzania danych osobowych opisujemy w{' '}
          <Link
            href={site.privacyPolicy}
            className="font-medium text-fg underline underline-offset-4 hover:text-brand-yellow"
          >
            polityce prywatności
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
