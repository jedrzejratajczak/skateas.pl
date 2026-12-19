'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';

import {
  OFFER_HERO_SIZES,
  rememberPreview,
  warmImage
} from '@/lib/image-preview';

export function PreviewLink({
  photo,
  ...props
}: ComponentProps<typeof Link> & { photo: string }) {
  const warm = () => warmImage(photo, OFFER_HERO_SIZES);
  return (
    <Link
      {...props}
      onPointerEnter={warm}
      onFocus={warm}
      onTouchStart={warm}
      onClick={event => {
        rememberPreview(photo, event.currentTarget.querySelector('img'));
      }}
    />
  );
}
