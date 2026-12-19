import { useEffect, useRef } from 'react';

const BRAKE_MS = 260;
const RESUME_MS = 420;
const MAX_DT_MS = 50;

export type WallRow = { duration: number; phase: number; reverse: boolean };

export const rowTransform = (phase: number) =>
  `translate3d(${(-(16.666667 + phase * 33.333333)).toFixed(5)}%, 0, 0)`;

type Flags = { stopped: boolean; suspended: boolean; visible: boolean };

export function useWallMotion(rows: WallRow[], flags: Flags) {
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef(rows.map(row => ({ phase: row.phase, rate: 1 })));
  const hovered = useRef<number | null>(null);
  const focused = useRef<number | null>(null);
  const current = useRef(flags);
  const api = useRef({ wake: () => {}, freeze: () => {} });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    const blocked = () =>
      current.current.suspended ||
      !current.current.visible ||
      document.hidden ||
      reduced.matches;

    const tick = (now: number) => {
      frame = 0;
      if (blocked()) {
        last = 0;
        return;
      }
      const dt = last === 0 ? 0 : Math.min(now - last, MAX_DT_MS);
      last = now;
      let active = false;
      rows.forEach((row, index) => {
        const entry = state.current[index];
        if (!entry) {
          return;
        }
        const target =
          current.current.stopped ||
          hovered.current === index ||
          focused.current === index
            ? 0
            : 1;
        if (entry.rate > target) {
          entry.rate = Math.max(target, entry.rate - dt / BRAKE_MS);
        } else if (entry.rate < target) {
          entry.rate = Math.min(target, entry.rate + dt / RESUME_MS);
        }
        const direction = row.reverse ? -1 : 1;
        entry.phase =
          (((entry.phase +
            (direction * (dt / 1000) * entry.rate) / row.duration) %
            1) +
            1) %
          1;
        const node = nodes.current[index];
        if (node) {
          node.style.transform = rowTransform(entry.phase);
        }
        if (entry.rate > 0 || target > 0) {
          active = true;
        }
      });
      if (active) {
        frame = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (!frame && !blocked()) {
        frame = requestAnimationFrame(tick);
      }
    };

    const freeze = () => {
      for (const entry of state.current) {
        entry.rate = 0;
      }
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };

    const onVisibility = () => {
      last = 0;
      wake();
    };

    api.current = { wake, freeze };
    const cleanups = nodes.current.map((node, index) => {
      if (!node) {
        return () => {};
      }
      const onEnter = (event: PointerEvent) => {
        if (event.pointerType === 'mouse') {
          hovered.current = index;
          wake();
        }
      };
      const onLeave = (event: PointerEvent) => {
        if (event.pointerType === 'mouse' && hovered.current === index) {
          hovered.current = null;
          wake();
        }
      };
      const onFocusIn = () => {
        focused.current = index;
        wake();
      };
      const onFocusOut = (event: FocusEvent) => {
        if (
          !(
            event.relatedTarget instanceof Node &&
            node.contains(event.relatedTarget)
          ) &&
          focused.current === index
        ) {
          focused.current = null;
          wake();
        }
      };
      node.addEventListener('pointerenter', onEnter);
      node.addEventListener('pointerleave', onLeave);
      node.addEventListener('focusin', onFocusIn);
      node.addEventListener('focusout', onFocusOut);
      return () => {
        node.removeEventListener('pointerenter', onEnter);
        node.removeEventListener('pointerleave', onLeave);
        node.removeEventListener('focusin', onFocusIn);
        node.removeEventListener('focusout', onFocusOut);
      };
    });
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', wake);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      for (const cleanup of cleanups) {
        cleanup();
      }
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', wake);
    };
  }, [rows]);

  useEffect(() => {
    const wasSuspended = current.current.suspended;
    current.current = flags;
    if (flags.suspended && !wasSuspended) {
      api.current.freeze();
      return;
    }
    api.current.wake();
  }, [flags]);

  return { nodes, freeze: () => api.current.freeze() };
}
