'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { CloseIcon, MenuIcon } from '@/components/ui/icons';

import { Brand } from './brand';
import { DesktopMenu } from './desktop-menu';
import { MobileMenu } from './mobile-menu';
import { useCurrentPath } from './use-current-path';

const DESKTOP_QUERY = '(min-width: 48rem)';

export function Navbar() {
  const pathname = useCurrentPath();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null);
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
        setOpenOn(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggle.current?.focus();
        setOpenOn(null);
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
        className="fixed z-40 flex w-full flex-col items-center justify-between border-b border-line bg-surface"
      >
        <div className="m-auto flex w-full max-w-[2000px] justify-between px-5 py-2">
          <Brand />
          <button
            ref={toggle}
            type="button"
            className="md:hidden"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(!open)}
          >
            <Icon
              size={32}
              className="text-white transition duration-1000 ease-in"
            />
          </button>
          <DesktopMenu />
        </div>
        <MobileMenu id={menuId} open={open} close={() => setOpen(false)} />
      </nav>
      <div className="h-[56px]" />
    </header>
  );
}
