import { cn } from '@/lib/cn';

export function CircleSticker({
  ring,
  children,
  href,
  hint,
  className
}: {
  ring: string;
  children: string;
  href: string;
  hint: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      data-fx="pop"
      className={cn(
        'group/sticker relative grid size-28 place-items-center rounded-full border-[3px] border-fg bg-brand-yellow text-ink shadow-[3px_3px_0_var(--color-ink)] transition-[translate,box-shadow] duration-[180ms] ease-standard motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 motion-safe:active:shadow-[1px_1px_0_var(--color-ink)] lg:size-32 motion-safe:pointer-fine:hover:-translate-y-1 motion-safe:pointer-fine:hover:shadow-[5px_5px_0_var(--color-ink)]',
        className
      )}
    >
      <svg
        data-fx="spin"
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-1 size-[calc(100%-0.5rem)] pointer-fine:group-hover/sticker:[animation-play-state:paused]"
      >
        <defs>
          <path
            id="sticker-ring"
            d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"
          />
        </defs>
        <text className="fill-ink font-display text-[9px] tracking-[0.12em]">
          <textPath href="#sticker-ring">{ring}</textPath>
        </text>
      </svg>
      <span className="max-w-16 text-center font-display text-[0.875rem] leading-none lg:text-[1rem]">
        {children}
      </span>
      <span className="sr-only">{hint}</span>
    </a>
  );
}
