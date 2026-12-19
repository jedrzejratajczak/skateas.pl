import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
};

export function Section({ children, className, id, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'mx-auto w-full max-w-page scroll-mt-20 px-5 py-14 sm:px-8 lg:px-12 lg:py-22',
        className
      )}
    >
      {children}
    </section>
  );
}
