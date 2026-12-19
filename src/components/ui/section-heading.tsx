import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  level?: 'h1' | 'h2';
  size?: 'hero' | 'title';
  align?: 'start' | 'center';
  id?: string;
  onLight?: boolean;
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  title,
  subtitle,
  level: Heading = 'h2',
  size = 'title',
  align = 'start',
  id,
  onLight = false,
  className,
  children
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 lg:gap-5',
        align === 'center' && 'items-center text-center',
        className
      )}
    >
      <Heading id={id} className="font-display text-balance">
        <span
          data-fx="line-a"
          className={cn(
            'block',
            size === 'hero'
              ? 'text-hero lg:text-hero-lg'
              : 'text-title lg:text-title-lg',
            onLight ? 'text-ink' : 'text-brand-yellow'
          )}
        >
          {title}
        </span>
        {subtitle && (
          <span
            data-fx="line-b"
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
