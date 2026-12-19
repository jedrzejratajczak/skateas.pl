'use client';

import { useEffect } from 'react';

import { useCurrentPath } from '@/components/layout/use-current-path';

const VISIBLE_SHARE = 0.88;

function Observer() {
  useEffect(() => {
    const pending = new Set(
      document.querySelectorAll<HTMLElement>('[data-reveal=""]')
    );
    if (
      pending.size === 0 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const reached = (element: HTMLElement) =>
      element.getBoundingClientRect().top < window.innerHeight * VISIBLE_SHARE;
    for (const element of pending) {
      if (reached(element)) {
        element.setAttribute('data-reveal', 'shown');
        pending.delete(element);
      } else {
        element.setAttribute('data-reveal', 'hidden');
      }
    }
    let frame = 0;
    const check = () => {
      frame = 0;
      for (const element of pending) {
        if (reached(element)) {
          element.setAttribute('data-reveal', 'shown');
          pending.delete(element);
        }
      }
      if (pending.size === 0) {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
      }
    };
    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(check);
      }
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return null;
}

export function RevealObserver() {
  return <Observer key={useCurrentPath()} />;
}
