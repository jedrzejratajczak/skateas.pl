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
  onLight?: boolean;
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
  onLight = false,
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
            !onLight && tone === 'yellow' && 'text-brand-yellow',
            !onLight && tone === 'mint' && 'text-brand-mint',
            !onLight && tone === 'blue' && 'text-brand-blue',
            !onLight && tone === 'lilac' && 'text-brand-lilac',
            onLight && tone === 'yellow' && 'text-brand-yellow-ink',
            onLight && tone === 'mint' && 'text-brand-mint-ink',
            onLight && tone === 'blue' && 'text-brand-blue-ink',
            onLight && tone === 'lilac' && 'text-brand-lilac-ink'
          )}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className={cn(
              'block',
              onLight ? 'text-ink' : 'text-fg',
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
        <p
          className={cn(
            'max-w-prose text-lead lg:text-lead-lg',
            onLight ? 'text-ink/80' : 'text-fg-muted'
          )}
        >
          {children}
        </p>
      )}
    </div>
  );
}
