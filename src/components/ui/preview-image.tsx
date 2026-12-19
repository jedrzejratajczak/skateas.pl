'use client';

import Image from 'next/image';
import { useState } from 'react';

import { getPreview } from '@/lib/image-preview';

export function PreviewImage({
  src,
  alt,
  sizes,
  className,
  focus
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  focus?: string;
}) {
  const [preview] = useState(() => getPreview(src));
  return (
    <div
      className={className}
      style={{
        backgroundImage: preview ? `url("${preview}")` : undefined,
        backgroundPosition: focus
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload
        sizes={sizes}
        className="object-cover"
        style={focus ? { objectPosition: focus } : undefined}
      />
    </div>
  );
}
