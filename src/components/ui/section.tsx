import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Section({ children, className, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'mx-auto max-w-[2000px] scroll-mt-14 overflow-hidden px-5 py-5 sm:px-10 sm:py-10 lg:px-16 lg:py-16',
        className
      )}
    >
      {children}
    </section>
  );
}
