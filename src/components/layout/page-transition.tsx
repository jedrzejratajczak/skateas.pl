'use client';

import { type ReactNode, useLayoutEffect, useRef, ViewTransition } from 'react';

import { normalizePath, useCurrentPath } from './use-current-path';

const TRAVERSE_FALLBACK_MS = 300;

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useCurrentPath();
  const shownPath = useRef(pathname);
  const traverseTarget = useRef<string | null>(null);

  useLayoutEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const next = normalizePath(window.location.pathname);
      traverseTarget.current =
        event.hasUAVisualTransition || next === shownPath.current ? null : next;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useLayoutEffect(() => {
    shownPath.current = pathname;
    const animate = traverseTarget.current === pathname;
    traverseTarget.current = null;
    const main = document.getElementById('tresc');
    if (!(animate && main)) {
      return;
    }
    main.removeAttribute('data-traverse');
    main.getBoundingClientRect();
    main.setAttribute('data-traverse', '');
    const onEnd = (event: AnimationEvent) => {
      if (event.target === main) {
        finish();
      }
    };
    const timer = window.setTimeout(() => finish(), TRAVERSE_FALLBACK_MS);
    const finish = () => {
      window.clearTimeout(timer);
      main.removeEventListener('animationend', onEnd);
      main.removeAttribute('data-traverse');
    };
    main.addEventListener('animationend', onEnd);
    return finish;
  }, [pathname]);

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
