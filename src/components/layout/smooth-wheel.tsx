'use client';

import { useEffect } from 'react';

import { useCurrentPath } from './use-current-path';

const DECAY = 12;
const TRACKPAD_WINDOW_MS = 400;
const RAPID_MS = 50;
const DISCRETE_MIN_PX = 48;
const LINE_PX = 32;
const SCROLL_KEYS = new Set([
  ' ',
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End'
]);

const canScrollInside = (target: EventTarget | null, deltaY: number) => {
  let element = target instanceof Element ? target : null;
  while (element && element !== document.body) {
    const { overflowY } = getComputedStyle(element);
    const scrollable =
      (overflowY === 'auto' || overflowY === 'scroll') &&
      element.scrollHeight > element.clientHeight;
    if (scrollable) {
      const atTop = element.scrollTop <= 0;
      const atBottom =
        element.scrollTop + element.clientHeight >= element.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
        return true;
      }
    }
    element = element.parentElement;
  }
  return false;
};

const toPixels = (event: WheelEvent) => {
  if (event.deltaMode === 1) {
    return event.deltaY * LINE_PX;
  }
  if (event.deltaMode === 2) {
    return event.deltaY * window.innerHeight * 0.85;
  }
  return event.deltaY;
};

function WheelEngine() {
  useEffect(() => {
    const query = window.matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    let frame = 0;
    let currentY = window.scrollY;
    let targetY = currentY;
    let lastSetY = currentY;
    let previousTime = 0;
    let lastWheelTime = 0;
    let trackpadUntil = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      currentY = window.scrollY;
      targetY = currentY;
      lastSetY = currentY;
    };

    const step = (now: number) => {
      const elapsed = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      currentY += (targetY - currentY) * (1 - Math.exp(-DECAY * elapsed));
      if (Math.abs(targetY - currentY) < 0.5) {
        currentY = targetY;
      }
      lastSetY = Math.round(currentY);
      window.scrollTo({ top: currentY, behavior: 'instant' });
      frame = currentY === targetY ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      const now = performance.now();
      const rapid = now - lastWheelTime < RAPID_MS;
      lastWheelTime = now;
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        document.querySelector('dialog[open], [data-menu-open]') ||
        event.target instanceof HTMLIFrameElement ||
        canScrollInside(event.target, event.deltaY)
      ) {
        stop();
        return;
      }
      const trackpad =
        event.deltaMode === 0 &&
        (event.deltaX !== 0 ||
          !Number.isInteger(event.deltaY) ||
          (Math.abs(event.deltaY) < DISCRETE_MIN_PX && rapid));
      if (trackpad || now < trackpadUntil) {
        if (trackpad || rapid) {
          trackpadUntil = now + TRACKPAD_WINDOW_MS;
        }
        if (frame) {
          stop();
        }
        return;
      }
      event.preventDefault();
      if (!frame) {
        currentY = window.scrollY;
        targetY = currentY;
        previousTime = now;
      }
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      targetY = Math.min(maxScroll, Math.max(0, targetY + toPixels(event)));
      if (!frame) {
        frame = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      if (frame && Math.abs(window.scrollY - lastSetY) > 2) {
        stop();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) {
        stop();
      }
    };

    const attach = () => {
      window.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('pointerdown', stop);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('hashchange', stop);
    };

    const detach = () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('hashchange', stop);
    };

    const sync = () => {
      detach();
      if (query.matches) {
        attach();
      }
    };

    sync();
    query.addEventListener('change', sync);
    return () => {
      query.removeEventListener('change', sync);
      detach();
    };
  }, []);

  return null;
}

export function SmoothWheel() {
  const pathname = useCurrentPath();
  return <WheelEngine key={pathname} />;
}
