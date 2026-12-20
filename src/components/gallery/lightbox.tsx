'use client';

import Image from 'next/image';
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  ViewTransition
} from 'react';

import { CloseButton, Dialog } from '@/components/ui/dialog';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons';
import type { Picture } from '@/content/images';
import { cn } from '@/lib/cn';
import { getPreview, LIGHTBOX_SIZES, warmImage } from '@/lib/image-preview';

const SWIPE_PX = 50;
const EXIT_FALLBACK_MS = 320;

type Direction = 'next' | 'prev';
type Step = { seq: number; dir: Direction };
type Exiting = {
  seq: number;
  photo: Picture;
  preview?: string;
  dir: Direction;
};
const TAP_SLOP_PX = 12;

export const MORPH_NAME = 'gallery-photo';

function StepButton({
  direction,
  onClick,
  className
}: {
  direction: 'prev' | 'next';
  onClick: () => void;
  className?: string;
}) {
  const Icon = direction === 'prev' ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      aria-label={
        direction === 'prev' ? 'Poprzednie zdjęcie' : 'Następne zdjęcie'
      }
      onClick={onClick}
      className={cn(
        'pointer-events-auto z-20 size-12 place-items-center rounded-full border-2 border-line-strong bg-surface-raised/90 text-fg shadow-hard-sm backdrop-blur-sm transition-[border-color,color,translate,box-shadow] duration-[180ms] ease-standard motion-safe:active:translate-y-0.5 motion-safe:active:shadow-none lg:size-14 pointer-fine:hover:-translate-y-0.5 pointer-fine:hover:border-brand-yellow pointer-fine:hover:text-brand-yellow',
        className
      )}
    >
      <Icon className="size-6" />
    </button>
  );
}

export function Lightbox({
  photos,
  index,
  onIndexChange,
  onClose
}: {
  photos: Picture[];
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const viewer = useRef<HTMLDivElement>(null);
  const backdropPress = useRef<{ x: number; y: number } | null>(null);
  const count = photos.length;
  const current = index === null ? null : photos[index];
  const isOpen = index !== null;
  const preview = current ? getPreview(current.src) : undefined;
  const [step, setStep] = useState<Step | null>(null);
  const [exiting, setExiting] = useState<Exiting | null>(null);

  if (index === null && (step !== null || exiting !== null)) {
    setStep(null);
    setExiting(null);
  }

  useEffect(() => {
    if (!exiting) {
      return;
    }
    const timer = window.setTimeout(() => setExiting(null), EXIT_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [exiting]);

  const go = (delta: number) => {
    if (index === null || !current) {
      return;
    }
    const nextIndex = (index + delta + count) % count;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduced) {
      setExiting(null);
      setStep(null);
    } else {
      const dir: Direction = delta > 0 ? 'next' : 'prev';
      const nextSeq = (step?.seq ?? 0) + 1;
      setExiting({ seq: nextSeq, photo: current, preview, dir });
      setStep({ seq: nextSeq, dir });
    }
    onIndexChange(nextIndex);
  };
  const onStep = useEffectEvent(go);

  useEffect(() => {
    if (!current || index === null) {
      return;
    }
    for (const neighbour of [index - 1, index + 1]) {
      const photo = photos[(neighbour + count) % count];
      if (photo) {
        warmImage(photo.src, LIGHTBOX_SIZES);
      }
    }
  }, [current, index, photos, count]);

  useEffect(() => {
    const element = viewer.current;
    if (!(isOpen && element)) {
      return;
    }
    let swipeStart: number | null = null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        onStep(-1);
      }
      if (event.key === 'ArrowRight') {
        onStep(1);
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
        onStep(distance < 0 ? 1 : -1);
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
  }, [isOpen]);

  return (
    <Dialog
      open={current !== null}
      onClose={onClose}
      label="Powiększone zdjęcie"
      variant="fullscreen"
      closeOnBackdrop={false}
    >
      {current && index !== null && (
        <div ref={viewer} className="relative flex size-full flex-col">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onPointerDown={event => {
              if (event.button !== 0) {
                return;
              }
              backdropPress.current = { x: event.clientX, y: event.clientY };
            }}
            onPointerCancel={() => {
              backdropPress.current = null;
            }}
            onPointerUp={event => {
              const press = backdropPress.current;
              backdropPress.current = null;
              if (
                press &&
                Math.hypot(event.clientX - press.x, event.clientY - press.y) <
                  TAP_SLOP_PX
              ) {
                if (event.pointerType === 'mouse') {
                  onClose();
                } else {
                  window.setTimeout(onClose, 0);
                }
              }
            }}
            className="absolute inset-0 cursor-zoom-out"
          />
          <div className="pointer-events-none relative z-20 flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] *:pointer-events-auto sm:px-6">
            <p
              aria-live="polite"
              className="rounded-full border-2 border-line bg-surface/90 px-3.5 py-1.5 font-display text-small tracking-[0.06em] text-fg tabular-nums shadow-hard-sm"
            >
              {index + 1} / {count}
            </p>
            <CloseButton onClick={onClose} label="Zamknij podgląd" autoFocus />
          </div>
          <div className="pointer-events-none relative z-10 flex flex-1 touch-pan-y items-center justify-center overflow-hidden px-4 py-4 sm:px-20 lg:px-24 lg:py-8">
            <StepButton
              direction="prev"
              onClick={() => go(-1)}
              className="absolute inset-y-0 left-4 my-auto hidden sm:grid lg:left-6"
            />
            {exiting && (
              <div
                key={exiting.seq}
                aria-hidden="true"
                data-lightbox-exit={exiting.dir}
                onAnimationEnd={() => setExiting(null)}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 py-4 sm:px-20 lg:px-24 lg:py-8"
              >
                <div
                  style={{
                    aspectRatio: `${exiting.photo.width} / ${exiting.photo.height}`,
                    backgroundImage: exiting.preview
                      ? `url("${exiting.preview}")`
                      : undefined
                  }}
                  className="relative max-h-[calc(100dvh-10rem)] max-w-full bg-contain bg-center bg-no-repeat sm:max-h-[calc(100dvh-7rem)]"
                >
                  <Image
                    src={exiting.photo.src}
                    alt=""
                    width={exiting.photo.width}
                    height={exiting.photo.height}
                    sizes={LIGHTBOX_SIZES}
                    loading="eager"
                    decoding="sync"
                    className="block max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-control object-contain sm:max-h-[calc(100dvh-7rem)]"
                  />
                </div>
              </div>
            )}
            <ViewTransition name={MORPH_NAME} share="morph" default="none">
              <div
                key={step?.seq ?? 'open'}
                data-lightbox-media=""
                data-lightbox-enter={step?.dir}
                style={{
                  aspectRatio: `${current.width} / ${current.height}`,
                  backgroundImage: preview ? `url("${preview}")` : undefined
                }}
                className="pointer-events-auto relative max-h-[calc(100dvh-10rem)] max-w-full bg-contain bg-center bg-no-repeat sm:max-h-[calc(100dvh-7rem)]"
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes={LIGHTBOX_SIZES}
                  loading="eager"
                  className="block max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-control object-contain sm:max-h-[calc(100dvh-7rem)]"
                />
              </div>
            </ViewTransition>
            <StepButton
              direction="next"
              onClick={() => go(1)}
              className="absolute inset-y-0 right-4 my-auto hidden sm:grid lg:right-6"
            />
          </div>
          <div className="pointer-events-none relative z-10 flex items-center justify-center gap-6 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] *:pointer-events-auto sm:hidden">
            <StepButton
              direction="prev"
              onClick={() => go(-1)}
              className="grid"
            />
            <StepButton
              direction="next"
              onClick={() => go(1)}
              className="grid"
            />
          </div>
        </div>
      )}
    </Dialog>
  );
}
