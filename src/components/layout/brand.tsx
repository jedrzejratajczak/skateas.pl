import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/content/site';

export function Brand() {
  return (
    <Link
      href="/"
      className="flex min-h-11 items-center gap-2.5 text-fg transition-colors duration-[120ms] hover:text-brand-yellow"
    >
      <Image
        src="/home/logo.webp"
        className="pointer-events-none"
        alt=""
        width={32}
        height={32}
      />
      <span className="font-display text-body-lg">{site.name}</span>
    </Link>
  );
}
