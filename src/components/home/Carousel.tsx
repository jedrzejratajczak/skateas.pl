'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

const AUTO_PLAY_MS = 10000;
const SLIDE_MS = 400;
const SWIPE_PX = 50;
const MAX_VISIBLE = 3;

type CarouselProps = {
  slides: { key: string; content: ReactNode }[];
};

export function Carousel({ slides }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const swipeStart = useRef<number | null>(null);
  const count = slides.length;
  const track = [...slides, ...slides.slice(0, MAX_VISIBLE)];

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimate(true);
      setIndex(current => current + 1);
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, []);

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
    setAnimate(true);
    setIndex((next + count) % count);
  };

  const onPointerUp = (x: number) => {
    if (swipeStart.current === null) {
      return;
    }
    const distance = x - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) >= SWIPE_PX) {
      goTo((index % count) + (distance < 0 ? 1 : -1));
    }
  };

  return (
    <>
      <div
        className="react-multi-carousel-list container m-auto touch-pan-y select-none"
        onPointerDown={event => {
          swipeStart.current = event.clientX;
        }}
        onPointerUp={event => onPointerUp(event.clientX)}
        onPointerLeave={() => {
          swipeStart.current = null;
        }}
      >
        <ul className="react-multi-carousel-track w-full">
          {track.map((slide, position) => (
            <li
              key={`${slide.key}-${position}`}
              aria-hidden={position >= count}
              className="react-multi-carousel-item w-full shrink-0 grow-0 min-[464px]:w-1/2 lg:w-1/3"
              style={{
                transform: `translateX(-${index * 100}%)`,
                transition: animate ? `transform ${SLIDE_MS}ms ease-in-out` : 'none'
              }}
            >
              {slide.content}
            </li>
          ))}
        </ul>
      </div>
      <ul className="react-multi-carousel-dot-list">
        {slides.map((slide, position) => (
          <li
            key={slide.key}
            className={`react-multi-carousel-dot ${index % count === position ? 'react-multi-carousel-dot--active' : ''}`}
          >
            <button
              type="button"
              aria-label={`Go to slide ${position + 1}`}
              onClick={() => goTo(position)}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
