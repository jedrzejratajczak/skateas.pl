'use client';

import { useEffect, useRef, useState } from 'react';

import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { whatsappUrl } from '@/lib/whatsapp';

import { Button } from './button';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './icons';

export function WhatsAppButton({
  label = 'Napisz na WhatsApp',
  variant = 'secondary',
  size = 'md',
  className
}: {
  label?: string;
  variant?: 'primary' | 'secondary' | 'ink' | 'ink-outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  return (
    <Button
      variant={variant}
      size={size}
      icon={
        <WhatsAppIcon
          className={cn(
            'size-5 shrink-0',
            variant === 'primary' || variant === 'ink-outline'
              ? 'text-ink'
              : 'text-whatsapp'
          )}
        />
      }
      onClick={() => {
        window.open(whatsappUrl(site.phone.href), '_blank', 'noopener');
      }}
      className={className}
    >
      {label}
    </Button>
  );
}

export function PhoneReveal({
  onLight = false,
  className
}: {
  onLight?: boolean;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (visible) {
      link.current?.focus();
    }
  }, [visible]);

  return visible ? (
    <a
      ref={link}
      href={site.phone.href}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline',
        onLight ? 'text-ink' : 'text-brand-yellow',
        className
      )}
    >
      <PhoneIcon className="size-5 shrink-0" />
      {site.phone.label}
    </a>
  ) : (
    <button
      type="button"
      onClick={() => setVisible(true)}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline',
        onLight ? 'text-ink' : 'text-brand-yellow',
        className
      )}
    >
      <PhoneIcon className="size-5 shrink-0" />
      Pokaż numer telefonu
    </button>
  );
}

export function MailLink({ className }: { className?: string }) {
  return (
    <a
      href={`mailto:${site.email}`}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 font-medium break-all text-brand-yellow underline-offset-4 hover:underline',
        className
      )}
    >
      <MailIcon className="size-5 shrink-0" />
      {site.email}
    </a>
  );
}
