'use client';

import { usePathname } from 'next/navigation';

export function useCurrentPath() {
  const pathname = usePathname() ?? '/';
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}
