'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

import { ChevronDownIcon } from '@/components/ui/icons';
import {
  isGroup,
  type NavigationGroup,
  navigation
} from '@/content/navigation';
import { cn } from '@/lib/cn';

import { useCurrentPath } from './use-current-path';

const DESKTOP_QUERY = '(min-width: 64rem)';
const FINE_HOVER_QUERY = '(hover: hover) and (pointer: fine)';
const OPEN_DELAY_MS = 90;
const CLOSE_DELAY_MS = 240;
const CLICK_GUARD_MS = 400;

function MenuGroup({ group }: { group: NavigationGroup }) {
  const ref = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const listId = useId();
  const pathname = useCurrentPath();
  const [shownPath, setShownPath] = useState(pathname);
  const [instantClose, setInstantClose] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    if (open) {
      setOpen(false);
      setInstantClose(true);
    }
    setPendingHref(null);
  }
  const active = group.links.some(link => link.href === pathname);
  const timer = useRef(0);
  const openedByHoverAt = useRef(0);

  const clearTimer = () => {
    window.clearTimeout(timer.current);
    timer.current = 0;
  };

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const fineHover = window.matchMedia(FINE_HOVER_QUERY);
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !fineHover.matches) {
        return;
      }
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        openedByHoverAt.current = Date.now();
        setInstantClose(false);
        setOpen(true);
      }, OPEN_DELAY_MS);
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !fineHover.matches) {
        return;
      }
      window.clearTimeout(timer.current);
      if (element.querySelector('ul')?.contains(document.activeElement)) {
        return;
      }
      timer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
    };
    element.addEventListener('pointerenter', onEnter);
    element.addEventListener('pointerleave', onLeave);
    return () => {
      window.clearTimeout(timer.current);
      element.removeEventListener('pointerenter', onEnter);
      element.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = () => {
      window.clearTimeout(timer.current);
      timer.current = 0;
      setOpen(false);
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOffDesktop = () => {
      if (!desktop.matches) {
        close();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        close();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggle.current?.focus();
        close();
      }
    };
    desktop.addEventListener('change', closeOffDesktop);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      desktop.removeEventListener('change', closeOffDesktop);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      onBlur={event => {
        if (!ref.current?.contains(event.relatedTarget)) {
          clearTimer();
          setOpen(false);
        }
      }}
      className="relative"
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        className={cn(
          'relative inline-flex min-h-11 items-center gap-1.5 px-3.5 font-condensed text-[1.125rem] leading-none font-bold tracking-[0.05em] uppercase transition-colors duration-[120ms] after:absolute after:inset-x-3.5 after:bottom-2 after:h-[3px] after:origin-left after:scale-x-0 after:-rotate-1 after:bg-brand-yellow after:transition-transform after:duration-[220ms] after:ease-standard hover:text-brand-yellow hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none',
          active ? 'text-brand-yellow after:scale-x-100' : 'text-fg'
        )}
        onClick={() => {
          clearTimer();
          if (open && Date.now() - openedByHoverAt.current < CLICK_GUARD_MS) {
            openedByHoverAt.current = 0;
            return;
          }
          openedByHoverAt.current = 0;
          setInstantClose(false);
          setOpen(current => !current);
        }}
      >
        {group.name}
        <ChevronDownIcon
          className={cn(
            'size-4 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none',
            open && 'rotate-180'
          )}
        />
      </button>
      <ul
        id={listId}
        inert={!open}
        className={cn(
          'absolute top-full left-0 z-20 mt-2 flex w-64 flex-col rounded-panel border-2 border-t-4 border-line-strong border-t-brand-yellow bg-surface-soft p-2 shadow-hard-lg before:absolute before:inset-x-0 before:-top-3 before:h-3 motion-reduce:transition-none',
          instantClose
            ? 'transition-none'
            : 'transition-[opacity,translate] duration-[220ms] ease-standard',
          open ? 'opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
        )}
      >
        {group.links.map(({ href, name }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={cn(
                'flex min-h-11 items-center rounded-input px-3 text-body font-medium transition-colors duration-[120ms] hover:bg-fg/10 hover:text-brand-yellow',
                pendingHref === href && 'bg-brand-yellow/10',
                pathname === href || pendingHref === href
                  ? 'text-brand-yellow'
                  : 'text-fg'
              )}
              onClick={() => {
                clearTimer();
                if (href === pathname) {
                  setInstantClose(false);
                  setPendingHref(null);
                  setOpen(false);
                } else {
                  setPendingHref(href);
                }
              }}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function DesktopMenu() {
  const pathname = useCurrentPath();

  return (
    <ul className="hidden items-center gap-1.5 lg:flex">
      {navigation.map(item =>
        isGroup(item) ? (
          <MenuGroup key={item.name} group={item} />
        ) : (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={cn(
                'relative inline-flex min-h-11 items-center gap-1.5 px-3.5 font-condensed text-[1.125rem] leading-none font-bold tracking-[0.05em] uppercase transition-colors duration-[120ms] after:absolute after:inset-x-3.5 after:bottom-2 after:h-[3px] after:origin-left after:scale-x-0 after:-rotate-1 after:bg-brand-yellow after:transition-transform after:duration-[220ms] after:ease-standard hover:text-brand-yellow hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none',
                pathname === item.href ? 'text-brand-yellow' : 'text-fg'
              )}
            >
              {item.name}
            </Link>
          </li>
        )
      )}
    </ul>
  );
}
