import { JsonLd } from '@/components/layout/structured-data';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import {
  type PrivacyBlock,
  privacyIntro,
  privacySections,
  privacyUpdated
} from '@/content/privacy';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/polityka-prywatnosci',
  title: 'Polityka prywatności Akademii Skateboardingu',
  description:
    'Jakie dane przetwarza Akademia Skateboardingu, w jakim celu i na jakiej podstawie, komu je przekazujemy i jakie masz prawa zgodnie z RODO.',
  image: 'home'
});

function Block({ block }: { block: PrivacyBlock }) {
  if (block.type === 'p') {
    return (
      <p className="text-body text-fg-muted lg:text-body-lg">{block.text}</p>
    );
  }
  if (block.type === 'list') {
    return (
      <ul className="flex list-disc flex-col gap-2 ps-5 text-body text-fg-muted marker:text-brand-yellow lg:text-body-lg">
        {block.items.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="flex flex-col gap-2 rounded-panel border-2 border-line bg-surface-soft p-5">
      <h3 className="text-body-lg font-medium text-fg">{block.title}</h3>
      <p className="text-body text-fg-muted">
        <span className="font-medium text-fg">Podstawa prawna: </span>
        {block.basis}
      </p>
      <p className="text-body text-fg-muted">
        <span className="font-medium text-fg">Jak długo: </span>
        {block.retention}
      </p>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs('/polityka-prywatnosci', 'Polityka prywatności')}
      />
      <Section className="flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-14">
        <SectionHeading
          level="h1"
          size="hero"
          title="Polityka"
          subtitle="prywatności"
        >
          {privacyIntro}
        </SectionHeading>
        <p className="text-small text-fg-subtle">
          Ostatnia aktualizacja: {privacyUpdated}
        </p>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <nav
            aria-label="Spis treści"
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <p className="mb-3 font-condensed text-label font-bold tracking-[0.08em] text-fg-subtle uppercase">
              Spis treści
            </p>
            <ol className="flex flex-col gap-1 border-l-2 border-line ps-4">
              {privacySections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex min-h-10 items-center gap-2 text-body text-fg-muted transition-colors duration-[120ms] hover:text-brand-yellow"
                  >
                    <span className="font-display text-label text-brand-yellow tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex max-w-prose flex-col gap-12">
            {privacySections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="flex scroll-mt-24 flex-col gap-4"
              >
                <h2
                  id={`${section.id}-title`}
                  className="font-display text-card text-fg lg:text-card-lg"
                >
                  <span className="me-2 text-brand-yellow tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.title}
                </h2>
                {section.blocks.map(block => (
                  <Block
                    key={
                      block.type === 'purpose'
                        ? block.title
                        : block.type === 'p'
                          ? block.text
                          : block.items.join('|')
                    }
                    block={block}
                  />
                ))}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
