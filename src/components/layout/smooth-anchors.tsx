'use client';

import { useEffect } from 'react';

export function SmoothAnchors() {
  useEffect(() => {
    const root = document.documentElement;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !motion.matches ||
        !(event.target instanceof Element)
      ) {
        return;
      }
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.dataset.scroll === 'instant') {
        return;
      }
      cancelAnimationFrame(frame);
      root.style.scrollBehavior = 'smooth';
      frame = requestAnimationFrame(() => {
        root.style.scrollBehavior = '';
      });
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      cancelAnimationFrame(frame);
      root.style.scrollBehavior = '';
    };
  }, []);

  return null;
}
