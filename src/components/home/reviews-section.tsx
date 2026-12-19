'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { StarIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { reviews } from '@/content/reviews';
import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

const TONES: Tone[] = ['yellow', 'mint', 'blue', 'lilac'];

export function ReviewsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id={anchors.reviews} className="flex flex-col gap-8 lg:gap-10">
      <SectionHeading title="Co mówią" subtitle="o zajęciach" tone="blue" />
      <ul
        data-reveal=""
        className="grid gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-3"
      >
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
                  'flex h-full flex-col gap-4 rounded-card border-t-2 bg-surface-soft p-6 lg:p-7',
                  lead && 'bg-surface-raised',
                  tone === 'yellow' && 'border-brand-yellow',
                  tone === 'mint' && 'border-brand-mint',
                  tone === 'blue' && 'border-brand-blue',
                  tone === 'lilac' && 'border-brand-lilac'
                )}
              >
                <div className="flex items-start justify-between">
                  <p className="flex gap-1 text-brand-yellow">
                    <span className="sr-only">Ocena 5 na 5</span>
                    {[1, 2, 3, 4, 5].map(star => (
                      <StarIcon key={star} className="size-5" />
                    ))}
                  </p>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'font-display text-[4rem] leading-[0.6]',
                      tone === 'yellow' && 'text-brand-yellow',
                      tone === 'mint' && 'text-brand-mint',
                      tone === 'blue' && 'text-brand-blue',
                      tone === 'lilac' && 'text-brand-lilac'
                    )}
                  >
                    „
                  </span>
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
                <figcaption className="mt-auto font-medium text-fg">
                  {review.author}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      {!expanded && (
        <Button
          variant="secondary"
          onClick={() => setExpanded(true)}
          className="self-start md:hidden"
        >
          Pokaż wszystkie opinie ({reviews.length})
        </Button>
      )}
    </Section>
  );
}
