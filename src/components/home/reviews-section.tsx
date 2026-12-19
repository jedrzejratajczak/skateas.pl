'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { StarIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { reviews } from '@/content/reviews';
import { cn } from '@/lib/cn';

export function ReviewsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id={anchors.reviews} className="flex flex-col gap-8 lg:gap-10">
      <SectionHeading title="Co mówią" subtitle="o zajęciach" tone="blue" />
      <ul
        data-reveal=""
        className="columns-1 gap-4 md:columns-2 lg:gap-6 xl:columns-3"
      >
        {reviews.map(review => (
          <li
            key={review.author}
            className={cn(
              'mb-4 break-inside-avoid lg:mb-6',
              !(review.featured || expanded) && 'hidden md:block'
            )}
          >
            <figure className="flex flex-col gap-4 rounded-card border border-line bg-surface-soft p-6">
              <p className="flex gap-1 text-brand-yellow">
                <span className="sr-only">Ocena 5 na 5</span>
                {[1, 2, 3, 4, 5].map(star => (
                  <StarIcon key={star} className="size-5" />
                ))}
              </p>
              <blockquote className="text-body text-fg-muted">
                „{review.quote}”
              </blockquote>
              <figcaption className="font-medium text-fg">
                {review.author}
              </figcaption>
            </figure>
          </li>
        ))}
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
