'use client';

import { usePathname } from 'next/navigation';

export const normalizePath = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

export function useCurrentPath() {
  return normalizePath(usePathname() ?? '/');
}
