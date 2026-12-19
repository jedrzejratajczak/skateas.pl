'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { SignupButton } from '@/components/forms/signup';
import { CloseIcon, MenuIcon } from '@/components/ui/icons';

import { Brand } from './brand';
import { DesktopMenu } from './desktop-menu';
import { MobileMenu } from './mobile-menu';
import { useCurrentPath } from './use-current-path';

const DESKTOP_QUERY = '(min-width: 64rem)';

export function Navbar() {
  const pathname = useCurrentPath();
  const [open, setOpen] = useState(false);
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setOpen(false);
  }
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
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggle.current?.focus();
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
          <Brand />
          <DesktopMenu />
          <div className="hidden lg:block">
            <SignupButton size="sm">Zapisz dziecko</SignupButton>
          </div>
          <button
            ref={toggle}
            type="button"
            className="-me-2.5 grid size-11 place-items-center rounded-full text-fg transition-colors duration-[120ms] hover:bg-fg/10 lg:hidden"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(current => !current)}
          >
            <Icon className="size-7" />
          </button>
        </div>
        <div
          aria-hidden="true"
          data-fx="progress"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-yellow"
        />
        <MobileMenu id={menuId} open={open} close={() => setOpen(false)} />
      </nav>
      <div className="h-16" />
    </header>
  );
}
