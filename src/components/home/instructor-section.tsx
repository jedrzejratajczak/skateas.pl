import Image from 'next/image';

import { ArchParallax } from '@/components/ui/arch-parallax';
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
      className="grid items-center gap-10 md:grid-cols-[0.82fr_1.18fr] lg:gap-16"
    >
      <div
        data-fx="arch"
        className="relative mx-auto w-full max-w-[17rem] sm:max-w-xs md:max-w-sm"
      >
        <ArchParallax className="relative">
          <div
            data-fx="idle-marks"
            className="absolute -top-6 -right-2 z-20 w-12 sm:-right-3 sm:w-16 lg:-top-8 lg:w-18"
          >
            <div data-arch-depth="marks">
              <ExclamationMarks className="w-full rotate-6 text-fg" />
            </div>
          </div>
          <div className="group/arch relative -rotate-1 transition-[rotate] duration-[300ms] ease-standard motion-reduce:transition-none md:-rotate-2 md:pointer-fine:hover:rotate-0">
            <div
              data-fx="idle-arch-back"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div data-arch-depth="back" className="size-full">
                <div className="size-full translate-x-2.5 translate-y-2 rotate-[3.5deg] rounded-t-full rounded-b-card border-2 border-ink bg-paper-card shadow-hard-lg transition-[rotate,translate] duration-[300ms] ease-standard motion-reduce:transition-none sm:translate-x-3 sm:translate-y-2.5 sm:rotate-[4deg] md:pointer-fine:group-hover/arch:translate-x-1.5 md:pointer-fine:group-hover/arch:translate-y-1.5 md:pointer-fine:group-hover/arch:rotate-[2deg]" />
              </div>
            </div>
            <div
              data-fx="idle-arch"
              className="relative z-10 before:absolute before:-top-3 before:left-1/3 before:z-20 before:h-5 before:w-18 before:-rotate-12 before:bg-fg/35"
            >
              <div className="relative aspect-[5/9] overflow-hidden rounded-t-full rounded-b-card border-2 border-ink bg-brand-yellow shadow-hard">
                <p
                  data-fx="portrait-name"
                  className="absolute inset-x-0 top-[8%] -rotate-3 text-center font-marker text-[2.75rem] leading-none text-ink lg:text-[3.25rem]"
                >
                  <span data-arch-depth="mid" className="inline-block">
                    <span data-fx="wipe" className="inline-block px-2">
                      {instructor.name}
                    </span>
                  </span>
                </p>
                <div
                  data-fx="portrait"
                  className="absolute inset-x-0 top-[20%] bottom-0"
                >
                  <div
                    data-arch-depth="front"
                    className="absolute inset-x-0 top-0 -bottom-2"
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
            </div>
          </div>
        </ArchParallax>
      </div>
      <div className="flex flex-col gap-6">
        <SectionHeading title="Kilka słów" subtitle="o mnie" />
        <dl data-fx="facts" className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {instructor.facts.map(fact => (
            <div
              key={fact.label}
              className="nth-[1]:[--deal-delta:-3deg] nth-[2]:[--deal-delta:3deg] nth-[3]:[--deal-delta:-2deg] sm:nth-[1]:[--rest:-1.25deg] sm:nth-[2]:[--rest:1deg] sm:nth-[3]:[--rest:-0.75deg]"
            >
              <div className="group/fact flex h-full flex-col-reverse justify-end gap-1 rounded-panel border-2 border-line bg-surface-soft px-3 py-3 shadow-hard transition-[rotate,translate,border-color,box-shadow] duration-[220ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] motion-reduce:transition-none sm:[rotate:var(--rest)] sm:px-4 sm:py-3.5 pointer-fine:hover:-translate-y-1.5 pointer-fine:hover:[rotate:0deg] pointer-fine:hover:border-brand-yellow pointer-fine:hover:shadow-[6px_8px_0_#000]">
                <dt className="text-small leading-tight text-fg-muted">
                  {fact.label}
                </dt>
                <dd className="origin-left font-display text-card text-brand-yellow tabular-nums transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1.28,0.36,1)] motion-reduce:transition-none sm:text-title lg:text-title-lg pointer-fine:group-hover/fact:scale-[1.06]">
                  {fact.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
        <p className="max-w-prose text-body text-fg-muted lg:text-body-lg">
          {instructor.bio}
        </p>
        <Button
          href={site.documents.certificate}
          variant="secondary"
          icon={<FileIcon className="size-5" />}
          className="self-start"
        >
          Zobacz certyfikat instruktora (PDF)
        </Button>
        <div data-fx="note" className="relative z-10 mt-2 md:-ms-2 lg:-ms-4">
          <figure className="relative max-w-prose rounded-panel border-2 border-ink bg-paper-card p-5 text-ink shadow-hard transition-[rotate,translate] duration-[220ms] ease-standard before:absolute before:-top-2.5 before:right-8 before:h-4 before:w-14 before:rotate-3 before:bg-fg/35 motion-reduce:transition-none sm:p-6 md:rotate-[1deg] pointer-fine:hover:-translate-y-0.5 pointer-fine:hover:rotate-0">
            <blockquote className="text-body-lg font-medium text-ink lg:text-lead-lg">
              <span
                aria-hidden="true"
                className="me-1 font-display text-title leading-none text-brand-yellow-ink"
              >
                „
              </span>
              {instructor.quote}”
            </blockquote>
            <figcaption className="mt-2 font-marker text-lead text-ink-muted">
              {instructor.quoteAuthor}
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
