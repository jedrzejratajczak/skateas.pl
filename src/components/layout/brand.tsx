import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/content/site';

export function Brand() {
  return (
    <Link
      href="/"
      className="flex items-center text-white transition-colors hover:text-purple-400"
    >
      <Image
        src="/home/logo.webp"
        className="pointer-events-none"
        alt=""
        width={32}
        height={32}
        priority
      />
      <span className="p-2 font-poetsen-one text-base">{site.name}</span>
    </Link>
  );
}
