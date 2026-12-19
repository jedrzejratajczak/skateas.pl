'use client';

import { useEffect, useState } from 'react';

import { useSignup } from '@/components/forms/signup';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/ui/icons';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import type { LessonKind } from '@/lib/forms/schemas';
import { whatsappUrl } from '@/lib/whatsapp';

import { useCurrentPath } from './use-current-path';

const PAGES: Record<string, LessonKind | undefined> = {
  '/': undefined,
  '/oferta/grupowe': 'group',
  '/oferta/indywidualne': 'individual',
  '/oferta/cennik': undefined
};

const HIDE_NEAR = '[data-sticky-hide], form, footer';

function StickyBar({ kind }: { kind?: LessonKind }) {
  const { open, openSignup } = useSignup();
  const [pastHero, setPastHero] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);

  useEffect(() => {
    const anchor = document.querySelector('[data-sticky-anchor]');
    const heroObserver = new IntersectionObserver(([entry]) => {
      if (entry) {
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      }
    });
    if (anchor) {
      heroObserver.observe(anchor);
    }
    const visible = new Set<Element>();
    const endObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visible.add(entry.target);
        } else {
          visible.delete(entry.target);
        }
      }
      setNearEnd(visible.size > 0);
    });
    for (const element of document.querySelectorAll(HIDE_NEAR)) {
      endObserver.observe(element);
    }
    return () => {
      heroObserver.disconnect();
      endObserver.disconnect();
    };
  }, []);

  const shown = pastHero && !nearEnd && !open;

  return (
    <div
      inert={!shown}
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-[translate,opacity] duration-[220ms] ease-standard motion-reduce:transition-none lg:hidden',
        shown ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      )}
    >
      <div className="mx-auto flex max-w-md gap-3">
        <Button className="flex-1" onClick={() => openSignup(kind)}>
          Zapisz dziecko
        </Button>
        <Button
          variant="secondary"
          icon={<WhatsAppIcon className="size-5 text-whatsapp" />}
          onClick={() =>
            window.open(whatsappUrl(site.phone.href), '_blank', 'noopener')
          }
        >
          WhatsApp
        </Button>
      </div>
    </div>
  );
}

export function StickyCta() {
  const pathname = useCurrentPath();
  return Object.hasOwn(PAGES, pathname) ? (
    <StickyBar key={pathname} kind={PAGES[pathname]} />
  ) : null;
}
