'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { SIGNUP_PATH, SignupLink } from '@/components/forms/signup-link';
import { CloseIcon, HeaderBoard, MenuIcon } from '@/components/ui/icons';

import { Brand } from './brand';
import { DesktopMenu } from './desktop-menu';
import { MobileMenu } from './mobile-menu';
import { useCurrentPath } from './use-current-path';

const DESKTOP_QUERY = '(min-width: 64rem)';

export function Navbar() {
  const pathname = useCurrentPath();
  const [open, setOpen] = useState(false);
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
  const close = () => {
    setInstantClose(false);
    setPendingHref(null);
    setOpen(false);
  };
  const toggle = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const Icon = open ? CloseIcon : MenuIcon;

  useEffect(() => {
    if (!open) {
      return;
    }
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches) {
        setInstantClose(false);
        setPendingHref(null);
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggle.current?.focus();
        setInstantClose(false);
        setPendingHref(null);
        setOpen(false);
      }
    };
    desktop.addEventListener('change', closeOnDesktop);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header>
      <nav
        aria-label="Menu główne"
        data-menu-open={open || undefined}
        className="fixed inset-x-0 top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md [view-transition-name:site-header]"
      >
        <div className="mx-auto flex h-16 w-full max-w-page items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Brand onClick={open && pathname === '/' ? close : undefined} />
          <DesktopMenu />
          <div className="hidden lg:block">
            <SignupLink size="sm" current={pathname === SIGNUP_PATH}>
              Zapisz dziecko
            </SignupLink>
          </div>
          <button
            ref={toggle}
            type="button"
            className="-me-2.5 grid size-11 place-items-center rounded-full text-fg transition-colors duration-[120ms] hover:bg-fg/10 lg:hidden"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => {
              setInstantClose(false);
              setPendingHref(null);
              setOpen(current => !current);
            }}
          >
            <Icon className="size-7" />
          </button>
        </div>
        <div
          aria-hidden="true"
          data-fx="progress"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand-yellow"
        />
        {!open && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-[7px] overflow-x-clip pt-6 [--board-w:2.75rem] sm:[--board-w:3.5rem]"
          >
            <div data-fx="progress-board" className="w-full opacity-0">
              <span
                data-fx="progress-tricks"
                className="block w-[var(--board-w)] origin-center"
              >
                <HeaderBoard className="block w-full drop-shadow-[0_2px_2px_rgb(0_0_0/0.45)]" />
              </span>
            </div>
          </div>
        )}
      </nav>
      <MobileMenu
        id={menuId}
        open={open}
        instant={instantClose}
        pendingHref={pendingHref}
        onNavigate={setPendingHref}
        close={close}
      />
      <div className="h-16" />
    </header>
  );
}
