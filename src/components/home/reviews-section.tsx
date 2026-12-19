'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { StarIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { reviewSources, reviews } from '@/content/reviews';
import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

const TONES: Tone[] = ['yellow', 'mint', 'blue', 'lilac'];

export function ReviewsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id={anchors.reviews} className="flex flex-col gap-8 lg:gap-10">
      <SectionHeading title="Co mówią" subtitle="o zajęciach" tone="blue" />
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
        {reviews.map((review, index) => {
          const tone = TONES[index % TONES.length];
          const lead = index === 0;
          return (
            <li
              key={review.author}
              className={cn(
                lead && 'md:col-span-2',
                !(review.featured || expanded) && 'hidden md:block'
              )}
            >
              <figure
                className={cn(
                  'group/review flex h-full flex-col gap-4 rounded-card border border-t-2 border-line bg-surface-soft p-6 lg:p-7',
                  lead && 'bg-surface-raised',
                  tone === 'yellow' && 'border-t-brand-yellow',
                  tone === 'mint' && 'border-t-brand-mint',
                  tone === 'blue' && 'border-t-brand-blue',
                  tone === 'lilac' && 'border-t-brand-lilac'
                )}
              >
                <div className="flex items-start justify-between">
                  <span
                    aria-hidden="true"
                    className={cn(
                      '-mt-5 font-display text-[4rem] leading-none transition-transform duration-[300ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/review:-rotate-12',
                      tone === 'yellow' && 'text-brand-yellow',
                      tone === 'mint' && 'text-brand-mint',
                      tone === 'blue' && 'text-brand-blue',
                      tone === 'lilac' && 'text-brand-lilac'
                    )}
                  >
                    „
                  </span>
                  <p className="flex gap-1 text-brand-yellow">
                    <span className="sr-only">Ocena 5 na 5</span>
                    {[1, 2, 3, 4, 5].map(star => (
                      <StarIcon key={star} className="size-5" />
                    ))}
                  </p>
                </div>
                <blockquote
                  className={cn(
                    lead
                      ? 'text-lead text-fg lg:text-lead-lg'
                      : 'text-body text-fg-muted'
                  )}
                >
                  {review.quote}
                </blockquote>
                <figcaption className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-medium text-fg">{review.author}</span>
                  <span className="text-small text-fg-subtle">
                    opinia z {reviewSources[review.source].name}
                  </span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {!expanded && (
          <Button
            variant="secondary"
            onClick={() => setExpanded(true)}
            className="md:hidden"
          >
            Pokaż wszystkie opinie ({reviews.length})
          </Button>
        )}
        {Object.values(reviewSources).map(source => (
          <Button
            key={source.href}
            href={source.href}
            variant="secondary"
            arrow
          >
            {source.linkLabel}
          </Button>
        ))}
      </div>
    </Section>
  );
}
