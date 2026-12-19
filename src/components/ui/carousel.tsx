'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';

const AUTO_PLAY_MS = 10000;
const SLIDE_MS = 400;
const SWIPE_PX = 50;
const MAX_VISIBLE = 3;

type CarouselProps = {
  label: string;
  slideLabel: string;
  slides: { key: string; content: ReactNode }[];
};

export function Carousel({ label, slideLabel, slides }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const count = slides.length;
  const track = [...slides, ...slides.slice(0, MAX_VISIBLE)];
  const current = index % count;

  useEffect(() => {
    if (
      paused ||
      stopped ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setAnimate(true);
      setIndex(position => position + 1);
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [paused, stopped]);

  useEffect(() => {
    if (index < count) {
      return;
    }
    const timer = setTimeout(() => {
      setAnimate(false);
      setIndex(index - count);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, count]);

  const goTo = (next: number) => {
    setStopped(true);
    setAnimate(true);
    setIndex((next + count) % count);
  };

  const finishSwipe = (x: number) => {
    if (swipeStart.current === null) {
      return;
    }
    const distance = x - swipeStart.current;
    swipeStart.current = null;
    setStopped(true);
    if (Math.abs(distance) >= SWIPE_PX) {
      goTo(current + (distance < 0 ? 1 : -1));
    }
  };

  return (
    <section
      aria-roledescription="karuzela"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="relative container m-auto flex touch-pan-y items-center overflow-hidden select-none"
        onPointerDown={event => {
          swipeStart.current = event.clientX;
        }}
        onPointerUp={event => finishSwipe(event.clientX)}
        onPointerLeave={() => {
          swipeStart.current = null;
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <ul className="relative m-0 flex w-full list-none flex-row p-0 backface-hidden transform-3d">
          {track.map((slide, position) => (
            <li
              key={position < count ? slide.key : `${slide.key}-clone`}
              aria-hidden={position >= count}
              aria-roledescription="slajd"
              className={cn(
                'w-full shrink-0 grow-0 backface-hidden transform-3d min-[464px]:w-1/2 lg:w-1/3',
                animate &&
                  'transition-transform duration-400 ease-in-out motion-reduce:transition-none'
              )}
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {slide.content}
            </li>
          ))}
        </ul>
      </div>
      <ul className="absolute right-0 bottom-0 left-0 m-0 flex list-none justify-center p-0 text-center">
        {slides.map((slide, position) => (
          <li key={slide.key}>
            <button
              type="button"
              aria-label={`${slideLabel} ${position + 1}`}
              aria-current={current === position}
              onClick={() => goTo(position)}
              className={cn(
                'relative mr-1.5 inline-block size-3.5 cursor-pointer rounded-full border-2 border-white p-0 transition-[background] duration-500 after:absolute after:-inset-x-[3px] after:-inset-y-[7px] after:content-[""]',
                current === position && 'bg-white'
              )}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
