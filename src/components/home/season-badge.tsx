'use client';

import { useEffect, useState } from 'react';

import { seasonOf } from '@/lib/season';

type Season = ReturnType<typeof seasonOf>;

export function SeasonBadge({ initial }: { initial: Season }) {
  const [season, setSeason] = useState(initial);

  useEffect(() => {
    setSeason(seasonOf(new Date()));
  }, []);

  return (
    <p className="inline-flex items-center gap-2 self-start rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-1.5 text-small font-medium text-brand-yellow">
      <span
        aria-hidden="true"
        className="size-2 rounded-full bg-brand-yellow"
      />
      Sezon {season.year} {season.justStarted ? 'rozpoczęty' : 'trwa'}
    </p>
  );
}
