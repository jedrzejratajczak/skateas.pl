'use client';

import { type ReactNode, ViewTransition } from 'react';

import { useCurrentPath } from './use-current-path';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useCurrentPath();
  return (
    <ViewTransition
      key={pathname}
      enter="page-enter"
      exit="page-exit"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
