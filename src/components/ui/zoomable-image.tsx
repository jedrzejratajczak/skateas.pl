'use client';

import Image from 'next/image';
import { useState } from 'react';

import type { Picture } from '@/content/images';
import { cn } from '@/lib/cn';

import { Dialog } from './dialog';

type ZoomableImageProps = {
  picture: Picture;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
};

export function ZoomableImage({
  picture,
  alt,
  sizes,
  className,
  preload = false
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`Powiększ: ${alt}`}
        onClick={() => setOpen(true)}
        className={cn('group relative cursor-zoom-in', className)}
      >
        <Image
          src={picture.src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="rounded-3xl object-contain shadow-2xl transition-transform group-hover:scale-[1.02]"
        />
        <span className="absolute inset-0 flex items-center justify-center rounded-3xl bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="rounded-full bg-black/60 px-4 py-2 text-sm text-white">
            Kliknij aby powiększyć
          </span>
        </span>
      </button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        label={alt}
        className="cursor-zoom-out bg-black/95 p-4 backdrop-blur-md open:flex open:items-center open:justify-center"
      >
        <div className="pointer-events-none relative h-full w-full max-w-6xl">
          {open && (
            <Image
              src={picture.src}
              alt={alt}
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-contain"
            />
          )}
          <button
            type="button"
            aria-label="Zamknij powiększenie"
            onClick={() => setOpen(false)}
            className="pointer-events-auto absolute top-4 right-4 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40"
          >
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="h-8 w-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </Dialog>
    </>
  );
}
