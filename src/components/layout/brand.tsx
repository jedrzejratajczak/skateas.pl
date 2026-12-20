import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/content/site';

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group/brand flex min-h-11 items-center gap-2.5 text-fg transition-colors duration-[120ms] hover:text-brand-yellow"
    >
      <Image
        src="/favicon/android-chrome-192x192.png"
        className="pointer-events-none transition-transform duration-[300ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/brand:-rotate-12"
        alt=""
        width={32}
        height={32}
      />
      <span className="font-display text-[1.25rem] leading-none">
        {site.name}
      </span>
    </Link>
  );
}
