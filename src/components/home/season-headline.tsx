'use client';

import { useEffect, useState } from 'react';

import { ExclamationMark } from '@/components/ui/marks';
import { cn } from '@/lib/cn';
import { seasonOf } from '@/lib/season';

type Season = ReturnType<typeof seasonOf>;

export function SeasonHeadline({ initial }: { initial: Season }) {
  const [season, setSeason] = useState(initial);

  useEffect(() => {
    setSeason(seasonOf(new Date()));
  }, []);

  return (
    <h1>
      <span className="block font-poetsen-one text-4xl text-nowrap text-brand-yellow sm:text-5xl xl:text-8xl">
        Sezon {season.year}
      </span>
      <span
        className={cn(
          'relative -top-6 block font-poetsen-one xl:-top-10',
          season.justStarted
            ? 'left-[70px] xl:left-[130px]'
            : 'left-[140px] sm:left-[180px] xl:left-[350px]'
        )}
      >
        <span className="text-2xl text-white sm:text-4xl xl:text-7xl">
          {season.justStarted ? 'rozpoczęty' : 'trwa'}
        </span>
        <ExclamationMark className="text-4xl sm:text-5xl xl:text-8xl" />
      </span>
    </h1>
  );
}
