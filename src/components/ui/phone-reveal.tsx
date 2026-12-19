'use client';

import { useEffect, useRef, useState } from 'react';

import { site } from '@/content/site';

export function PhoneReveal() {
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
      className="m-auto font-bold text-brand-yellow hover:text-brand-yellow-strong"
    >
      {site.phone.label}
    </a>
  ) : (
    <button
      type="button"
      onClick={() => setVisible(true)}
      className="m-auto font-bold text-brand-yellow hover:text-brand-yellow-strong"
    >
      Kliknij, aby zobaczyć numer telefonu
    </button>
  );
}
