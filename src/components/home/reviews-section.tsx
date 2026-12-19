'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ReviewBubbleDoodle, StarIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { type Review, reviewSources, reviews } from '@/content/reviews';
import { cn } from '@/lib/cn';

const PAPER = new Set([0, 6]);

function Stars({ onPaper }: { onPaper: boolean }) {
  return (
    <p
      className={cn(
        'flex gap-1 text-brand-yellow',
        onPaper && 'rounded-full bg-ink px-2.5 py-1'
      )}
    >
      <span className="sr-only">Ocena 5 na 5</span>
      {[1, 2, 3, 4, 5].map(star => (
        <StarIcon key={star} className="size-5" />
      ))}
    </p>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const paper = PAPER.has(index);
  return (
    <figure
      className={cn(
        'group/review flex h-full flex-col gap-4 rounded-card border-2 p-6 lg:p-7',
        paper
          ? 'relative border-ink bg-paper-card text-ink shadow-hard-lg transition-[rotate,translate] duration-[220ms] ease-standard before:absolute before:-top-3 before:left-1/2 before:h-5 before:w-20 before:-translate-x-1/2 before:-rotate-2 before:bg-fg/35 motion-reduce:transition-none pointer-fine:hover:-translate-y-1 pointer-fine:hover:rotate-0'
          : 'border-line bg-surface-soft shadow-hard transition-[translate,border-color,box-shadow] duration-[180ms] ease-standard motion-reduce:transition-none pointer-fine:hover:-translate-y-1 pointer-fine:hover:border-brand-yellow pointer-fine:hover:shadow-hard-lg',
        index === 0 && 'md:-rotate-[0.75deg]',
        index === 6 && 'md:rotate-[0.75deg]',
        index === 2 && 'border-t-4 border-t-brand-yellow'
      )}
    >
      <div className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className={cn(
            '-mt-5 font-display text-[4rem] leading-none transition-transform duration-[300ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/review:-rotate-12',
            paper ? 'text-brand-yellow-ink' : 'text-brand-yellow'
          )}
        >
          „
        </span>
        <Stars onPaper={paper} />
      </div>
      <blockquote
        className={cn(
          paper
            ? 'text-lead font-medium text-ink lg:text-lead-lg'
            : 'text-body text-fg-muted'
        )}
      >
        {review.quote}
      </blockquote>
      <figcaption className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span
          className={cn(
            paper ? 'font-marker text-lead text-ink' : 'font-medium text-fg'
          )}
        >
          {review.author}
        </span>
        <span
          className={cn(
            'text-small',
            paper ? 'text-ink-muted' : 'text-fg-subtle'
          )}
        >
          opinia z {reviewSources[review.source].name}
        </span>
      </figcaption>
    </figure>
  );
}

export function ReviewsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id={anchors.reviews} className="flex flex-col gap-8 lg:gap-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading title="Co mówią" subtitle="o zajęciach" />
        <div className="relative self-start sm:self-auto">
          <p className="flex rotate-2 items-center gap-3 rounded-panel border-2 border-brand-yellow/60 bg-surface-raised px-4 py-2 shadow-hard">
            <span className="font-display text-card text-brand-yellow tabular-nums">
              {reviews.length} opinii
            </span>
            <span className="text-small text-fg-muted">
              z Google i e-korepetycje.net
            </span>
          </p>

          <div
            data-fx="idle-marks"
            className="pointer-events-none absolute -top-6 -right-4 w-11 sm:-top-7 sm:-right-5 sm:w-12"
          >
            <ReviewBubbleDoodle className="w-full rotate-6 text-fg" />
          </div>
        </div>
      </div>
      <ul
        data-fx="settle"
        className="grid gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-12"
      >
        {reviews.map((review, index) => (
          <li
            key={review.author}
            className={cn(
              !(review.featured || expanded) && 'hidden md:block',
              (index === 0 || index === 6) && 'xl:col-span-7',
              (index === 1 || index === 5) && 'xl:col-span-5',
              index >= 2 && index <= 4 && 'xl:col-span-4',
              index >= 7 && 'xl:col-span-6'
            )}
          >
            {PAPER.has(index) ? (
              <div data-fx="paper-drift" className="h-full">
                <ReviewCard review={review} index={index} />
              </div>
            ) : (
              <ReviewCard review={review} index={index} />
            )}
          </li>
        ))}
      </ul>
      {!expanded && (
        <Button
          variant="secondary"
          onClick={() => setExpanded(true)}
          className="md:hidden"
        >
          Pokaż wszystkie opinie ({reviews.length})
        </Button>
      )}
      <p className="text-body text-fg-muted">
        Wszystkie opinie przeczytasz w{' '}
        <a
          href={reviewSources.google.href}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium whitespace-nowrap text-fg underline underline-offset-4 hover:text-brand-yellow"
        >
          {reviewSources.google.name}
        </a>{' '}
        i na{' '}
        <a
          href={reviewSources['e-korepetycje'].href}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium whitespace-nowrap text-fg underline underline-offset-4 hover:text-brand-yellow"
        >
          {reviewSources['e-korepetycje'].name}
        </a>
        .
      </p>
    </Section>
  );
}
