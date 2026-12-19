'use client';

import Image from 'next/image';
import {
  startTransition,
  useEffect,
  useRef,
  useState,
  ViewTransition
} from 'react';
import { flushSync } from 'react-dom';

import { CloseButton, Dialog } from '@/components/ui/dialog';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons';
import type { Picture } from '@/content/images';

const SWIPE_PX = 50;
const MORPH_NAME = 'gallery-photo';

export function Gallery({ photos }: { photos: Picture[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [morphIndex, setMorphIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const count = photos.length;
  const current = openIndex === null ? null : photos[openIndex];

  const open = (index: number) => {
    flushSync(() => setMorphIndex(index));
    startTransition(() => setOpenIndex(index));
  };

  const close = () =>
    startTransition(() => {
      setMorphIndex(openIndex);
      setOpenIndex(null);
    });

  const show = (index: number) => setOpenIndex((index + count) % count);

  const isOpen = openIndex !== null;

  useEffect(() => {
    const element = viewer.current;
    if (!(isOpen && element)) {
      return;
    }
    const step = (delta: number) => {
      setOpenIndex(index => ((index ?? 0) + delta + count) % count);
    };
    let swipeStart: number | null = null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        step(-1);
      }
      if (event.key === 'ArrowRight') {
        step(1);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      swipeStart = event.clientX;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (swipeStart === null) {
        return;
      }
      const distance = event.clientX - swipeStart;
      swipeStart = null;
      if (Math.abs(distance) >= SWIPE_PX) {
        step(distance < 0 ? 1 : -1);
      }
    };
    const onPointerCancel = () => {
      swipeStart = null;
    };
    window.addEventListener('keydown', onKeyDown);
    element.addEventListener('pointerdown', onPointerDown);
    element.addEventListener('pointerup', onPointerUp);
    element.addEventListener('pointercancel', onPointerCancel);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      element.removeEventListener('pointerdown', onPointerDown);
      element.removeEventListener('pointerup', onPointerUp);
      element.removeEventListener('pointercancel', onPointerCancel);
    };
  }, [isOpen, count]);

  return (
    <>
      <ul data-reveal="" className="columns-2 gap-3 lg:columns-3 lg:gap-4">
        {photos.map((photo, index) => (
          <li key={photo.src} className="mb-3 break-inside-avoid lg:mb-4">
            <button
              type="button"
              aria-label={`Powiększ zdjęcie: ${photo.alt}`}
              onClick={() => open(index)}
              className="group/photo block w-full cursor-zoom-in overflow-hidden rounded-panel bg-surface-raised"
            >
              <ViewTransition
                key={
                  morphIndex === index && openIndex === null ? 'named' : 'plain'
                }
                name={
                  morphIndex === index && openIndex === null
                    ? MORPH_NAME
                    : undefined
                }
                share="morph"
                default="none"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 380px, 50vw"
                  preload={index < 2}
                  className="h-auto w-full transition-transform duration-[300ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/photo:scale-[1.03]"
                />
              </ViewTransition>
            </button>
          </li>
        ))}
      </ul>
      <Dialog
        open={current !== null}
        onClose={close}
        label="Powiększone zdjęcie"
        variant="fullscreen"
        closeOnBackdrop={false}
      >
        {current && openIndex !== null && (
          <div ref={viewer} className="flex size-full flex-col">
            <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
              <p
                aria-live="polite"
                className="text-small text-fg-muted tabular-nums"
              >
                {openIndex + 1} / {count}
              </p>
              <CloseButton onClick={close} label="Zamknij podgląd" />
            </div>
            <div className="relative flex-1 touch-pan-y">
              <ViewTransition name={MORPH_NAME} share="morph" default="none">
                <div className="absolute inset-4 lg:inset-10">
                  <Image
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
              </ViewTransition>
            </div>
            <div className="flex items-center justify-center gap-4 px-4 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                aria-label="Poprzednie zdjęcie"
                onClick={() => show(openIndex - 1)}
                className="grid size-12 place-items-center rounded-full bg-black/60 text-fg backdrop-blur-sm transition-colors duration-[120ms] hover:bg-black/80"
              >
                <ChevronLeftIcon className="size-6" />
              </button>
              <p className="max-w-md flex-1 text-center text-small text-fg-muted">
                {current.alt}
              </p>
              <button
                type="button"
                aria-label="Następne zdjęcie"
                onClick={() => show(openIndex + 1)}
                className="grid size-12 place-items-center rounded-full bg-black/60 text-fg backdrop-blur-sm transition-colors duration-[120ms] hover:bg-black/80"
              >
                <ChevronRightIcon className="size-6" />
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
