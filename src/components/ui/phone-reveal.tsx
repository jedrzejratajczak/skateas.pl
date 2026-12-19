'use client';

import { useState } from 'react';

import { site } from '@/content/site';

export function PhoneReveal() {
  const [visible, setVisible] = useState(false);

  return visible ? (
    <a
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
