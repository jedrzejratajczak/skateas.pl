'use client';

import Image from 'next/image';
import {
  type CSSProperties,
  useEffect,
  useRef,
  useState,
  ViewTransition
} from 'react';

import type { Picture } from '@/content/images';
import {
  LIGHTBOX_SIZES,
  rememberPreview,
  warmImage
} from '@/lib/image-preview';

import { rowTransform, useWallMotion, type WallRow } from './use-wall-motion';

const ROWS: (WallRow & { indices: number[] })[] = [
  {
    indices: [0, 3, 6, 9, 12, 1, 4],
    duration: 64,
    phase: 8 / 64,
    reverse: false
  },
  {
    indices: [7, 10, 13, 2, 5, 8, 11],
    duration: 78,
    phase: 24 / 78,
    reverse: true
  },
  {
    indices: [2, 8, 13, 4, 10, 0, 6],
    duration: 56,
    phase: 41 / 56,
    reverse: false
  },
  {
    indices: [5, 11, 1, 7, 12, 3, 9],
    duration: 72,
    phase: 15 / 72,
    reverse: true
  },
  {
    indices: [8, 12, 2, 6, 10, 0, 13],
    duration: 60,
    phase: 33 / 60,
    reverse: false
  }
];

const COPIES = [0, 1, 2];

export function PhotoWall({
  photos,
  onOpen,
  suspended,
  morphId,
  morphName
}: {
  photos: Picture[];
  onOpen: (index: number, tileId?: string) => void;
  suspended: boolean;
  morphId: string | null;
  morphName: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [stopped, setStopped] = useState(false);
  const motion = useWallMotion(ROWS, { stopped, suspended, visible });
  const pendingWarm = useRef(0);

  const cancelWarm = () => {
    if (typeof window.cancelIdleCallback === 'function') {
      window.cancelIdleCallback(pendingWarm.current);
    } else {
      window.clearTimeout(pendingWarm.current);
    }
  };

  const scheduleWarm = (src: string) => {
    cancelWarm();
    const run = () => warmImage(src, LIGHTBOX_SIZES);
    pendingWarm.current =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(run, { timeout: 200 })
        : window.setTimeout(run, 80);
  };

  useEffect(
    () => () => {
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(pendingWarm.current);
      } else {
        window.clearTimeout(pendingWarm.current);
      }
    },
    []
  );

  useEffect(() => {
    const element = stage.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      entries => setVisible(entries.some(entry => entry.isIntersecting)),
      { rootMargin: '100px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={stage}
      data-photo-wall=""
      data-paused={stopped || suspended || !visible || undefined}
      className="relative h-[calc(100dvh-4rem)] max-h-[62rem] min-h-[30rem] w-full overflow-clip bg-surface motion-reduce:hidden sm:min-h-[38rem]"
    >
      <div data-wall-mask="" className="absolute inset-0">
        <div className="absolute inset-0 [perspective:750px] sm:[perspective:950px]">
          <div className="absolute top-1/2 left-1/2 flex w-full [transform:translate(-50%,-50%)_rotateX(24deg)_rotateZ(-11deg)_scale(1.22)] flex-col gap-3 sm:[transform:translate(-50%,-50%)_rotateX(28deg)_rotateZ(-13deg)_scale(1.24)] sm:gap-4">
            {ROWS.map((row, rowIndex) => (
              <div
                key={row.indices.join('-')}
                ref={node => {
                  motion.nodes.current[rowIndex] = node;
                }}
                data-wall-row=""
                style={
                  { '--wall-start': rowTransform(row.phase) } as CSSProperties
                }
                className="relative flex w-max focus-within:z-20 pointer-fine:hover:z-20"
              >
                {COPIES.map(copy => (
                  <div
                    key={copy}
                    className="flex shrink-0 gap-3 pe-3 sm:gap-4 sm:pe-4"
                  >
                    {row.indices.flatMap(photoIndex => {
                      const photo = photos[photoIndex];
                      if (!photo) {
                        return [];
                      }
                      const primary = copy === 0 && rowIndex < 2;
                      const tileId = `wall-${rowIndex}-${copy}-${photoIndex}`;
                      const morphing = morphId === tileId;
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          aria-label={
                            primary
                              ? `Powiększ zdjęcie: ${photo.alt}`
                              : undefined
                          }
                          aria-hidden={primary ? undefined : true}
                          tabIndex={primary ? undefined : -1}
                          onPointerEnter={() => scheduleWarm(photo.src)}
                          onPointerLeave={cancelWarm}
                          onFocus={() => scheduleWarm(photo.src)}
                          onTouchStart={() =>
                            warmImage(photo.src, LIGHTBOX_SIZES)
                          }
                          onClick={event => {
                            rememberPreview(
                              photo.src,
                              event.currentTarget.querySelector('img')
                            );
                            motion.freeze();
                            onOpen(photoIndex, tileId);
                          }}
                          className="relative w-[180px] shrink-0 cursor-zoom-in p-0 focus-visible:z-10 focus-visible:outline-none sm:w-[272px] pointer-fine:hover:z-10"
                        >
                          <span
                            data-wall-card=""
                            className="block bg-paper-card p-1.5 pb-4 shadow-hard"
                          >
                            <ViewTransition
                              key={morphing ? 'named' : 'plain'}
                              name={morphing ? morphName : undefined}
                              share="morph"
                              default="none"
                            >
                              <span className="relative block aspect-[4/3] overflow-hidden bg-surface-raised">
                                <Image
                                  src={photo.src}
                                  alt={primary ? photo.alt : ''}
                                  fill
                                  sizes="(min-width: 640px) 272px, 180px"
                                  loading={
                                    primary || morphing ? 'eager' : 'lazy'
                                  }
                                  decoding={morphing ? 'sync' : 'async'}
                                  onLoad={event =>
                                    rememberPreview(
                                      photo.src,
                                      event.currentTarget
                                    )
                                  }
                                  className="object-cover"
                                />
                              </span>
                            </ViewTransition>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute right-4 bottom-4 z-20 flex flex-wrap justify-end gap-2 sm:right-8 sm:bottom-6">
        <button
          type="button"
          onClick={() => onOpen(0)}
          className="min-h-11 rounded-panel border-2 border-ink bg-brand-yellow px-5 font-condensed text-[1rem] leading-tight font-bold tracking-[0.05em] text-ink uppercase shadow-hard-sm transition-colors duration-[120ms] hover:bg-brand-yellow-strong"
        >
          Przeglądaj wszystkie ({photos.length})
        </button>
        <button
          type="button"
          onClick={() => setStopped(current => !current)}
          className="min-h-11 rounded-panel border-2 border-line bg-surface/90 px-5 font-condensed text-[1rem] leading-tight font-bold tracking-[0.05em] text-fg uppercase backdrop-blur-sm transition-colors duration-[120ms] hover:border-fg/70"
        >
          {stopped ? 'Wznów ruch zdjęć' : 'Zatrzymaj ruch zdjęć'}
        </button>
      </div>
    </div>
  );
}
