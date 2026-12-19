import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  tone?: Tone;
  level?: 'h1' | 'h2';
  size?: 'hero' | 'title';
  align?: 'start' | 'center';
  id?: string;
  reveal?: boolean;
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  title,
  subtitle,
  tone = 'yellow',
  level: Heading = 'h2',
  size = 'title',
  align = 'start',
  id,
  reveal = true,
  className,
  children
}: SectionHeadingProps) {
  return (
    <div
      data-reveal={reveal ? '' : undefined}
      className={cn(
        'flex flex-col gap-4 lg:gap-5',
        align === 'center' && 'items-center text-center',
        className
      )}
    >
      <Heading id={id} className="font-display text-balance">
        <span
          className={cn(
            'block',
            size === 'hero'
              ? 'text-hero lg:text-hero-lg'
              : 'text-title lg:text-title-lg',
            tone === 'yellow' && 'text-brand-yellow',
            tone === 'mint' && 'text-brand-mint',
            tone === 'blue' && 'text-brand-blue',
            tone === 'lilac' && 'text-brand-lilac'
          )}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className={cn(
              'block text-fg',
              size === 'hero'
                ? 'ps-6 text-hero-sub lg:ps-12 lg:text-hero-sub-lg'
                : 'ps-5 text-title-sub lg:ps-10 lg:text-title-sub-lg'
            )}
          >
            {subtitle}
          </span>
        )}
      </Heading>
      {children && (
        <p className="max-w-prose text-lead text-fg-muted lg:text-lead-lg">
          {children}
        </p>
      )}
    </div>
  );
}
