import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { ExclamationMarks, FileIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { instructor } from '@/content/home';
import { instructorPhoto } from '@/content/images';
import { site } from '@/content/site';

export function InstructorSection() {
  return (
    <Section
      id={anchors.instructor}
      className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] lg:gap-16"
    >
      <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
        <ExclamationMarks className="absolute -top-8 -right-2 z-10 w-16 text-fg lg:w-20" />
        <div className="relative aspect-[5/9] overflow-hidden rounded-t-full rounded-b-card bg-brand-yellow">
          <p
            data-fx="portrait-name"
            className="absolute inset-x-0 top-[9%] text-center font-display text-title text-brand-blue-ink"
          >
            {instructor.name}
          </p>
          <div
            data-fx="portrait"
            className="absolute inset-x-0 top-[20%] bottom-0"
          >
            <Image
              src={instructorPhoto.src}
              alt={instructorPhoto.alt}
              fill
              sizes="(min-width: 768px) 384px, 320px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <SectionHeading title="Kilka słów" subtitle="o mnie" />
        {instructor.paragraphs.map(paragraph => (
          <p
            key={paragraph}
            className="max-w-prose text-body text-fg-muted lg:text-body-lg"
          >
            {paragraph}
          </p>
        ))}
        <dl className="grid grid-cols-3 gap-4 border-y border-line py-5">
          {instructor.facts.map(fact => (
            <div
              key={fact.label}
              className="flex flex-col-reverse justify-end gap-1"
            >
              <dt className="text-small text-fg-muted">{fact.label}</dt>
              <dd className="font-display text-title text-brand-yellow tabular-nums lg:text-title-lg">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <Button
          href={site.documents.certificate}
          variant="secondary"
          icon={<FileIcon className="size-5" />}
          className="self-start"
        >
          Zobacz certyfikat instruktora (PDF)
        </Button>
        <figure className="mt-2 max-w-prose border-s-2 border-brand-yellow ps-5">
          <blockquote className="font-display text-body-lg text-fg lg:text-lead-lg">
            „{instructor.quote}”
          </blockquote>
          <figcaption className="mt-2 text-small text-fg-subtle">
            {instructor.quoteAuthor}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
