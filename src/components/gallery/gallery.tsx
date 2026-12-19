'use client';

import Image from 'next/image';
import { startTransition, useEffect, useState, ViewTransition } from 'react';
import { flushSync } from 'react-dom';

import { Section } from '@/components/ui/section';
import type { Picture } from '@/content/images';
import { rememberPreview } from '@/lib/image-preview';

import { Lightbox, MORPH_NAME } from './lightbox';
import { PhotoWall } from './photo-wall';

const MORPH_RETURN_MS = 420;

type Morph = { id: string; index: number };

export function Gallery({ photos }: { photos: Picture[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [morph, setMorph] = useState<Morph | null>(null);
  const morphId = openIndex === null ? (morph?.id ?? null) : null;

  useEffect(() => {
    if (openIndex !== null || morph === null) {
      return;
    }
    const timer = window.setTimeout(() => setMorph(null), MORPH_RETURN_MS);
    return () => window.clearTimeout(timer);
  }, [openIndex, morph]);

  const openWithMorph = (index: number, id: string) => {
    flushSync(() => setMorph({ id, index }));
    startTransition(() => setOpenIndex(index));
  };

  const openFromWall = (index: number, tileId?: string) => {
    if (tileId) {
      openWithMorph(index, tileId);
      return;
    }
    setMorph(null);
    setOpenIndex(index);
  };

  const close = () => {
    if (morph && openIndex === morph.index) {
      startTransition(() => setOpenIndex(null));
      return;
    }
    flushSync(() => setMorph(null));
    setOpenIndex(null);
  };

  return (
    <>
      <PhotoWall
        photos={photos}
        onOpen={openFromWall}
        suspended={openIndex !== null || morph !== null}
        morphId={morphId}
        morphName={MORPH_NAME}
      />
      <Section className="hidden flex-col gap-6 pt-0 motion-reduce:flex lg:gap-8">
        <ul className="columns-2 gap-3 lg:columns-3 lg:gap-4">
          {photos.map((photo, index) => {
            const id = `grid-${index}`;
            return (
              <li key={photo.src} className="mb-3 break-inside-avoid lg:mb-4">
                <button
                  type="button"
                  aria-label={`Powiększ zdjęcie: ${photo.alt}`}
                  onClick={event => {
                    rememberPreview(
                      photo.src,
                      event.currentTarget.querySelector('img')
                    );
                    openWithMorph(index, id);
                  }}
                  className="group/photo block w-full cursor-zoom-in overflow-hidden rounded-panel bg-surface-raised"
                >
                  <ViewTransition
                    key={morphId === id ? 'named' : 'plain'}
                    name={morphId === id ? MORPH_NAME : undefined}
                    share="morph"
                    default="none"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1024px) 380px, 50vw"
                      className="h-auto w-full"
                    />
                  </ViewTransition>
                </button>
              </li>
            );
          })}
        </ul>
      </Section>
      <Lightbox
        photos={photos}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={close}
      />
    </>
  );
}
