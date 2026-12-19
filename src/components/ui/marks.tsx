import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

type MarkProps = { className?: string; big?: boolean };

export function ExclamationMark({ className, big = false }: MarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'font-poetsen-one text-transparent',
        big
          ? '[-webkit-text-stroke:3px_white]'
          : '[-webkit-text-stroke:2px_white]',
        className
      )}
    >
      !
    </span>
  );
}

export function TripleExclamationMark({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('absolute md:scale-125 xl:scale-150', className)}
    >
      <ExclamationMark className="absolute -top-2 -left-3.5 rotate-3 text-2xl md:-left-[18px] md:text-4xl" />
      <ExclamationMark className="absolute -top-[15px] rotate-[17deg] text-4xl md:text-5xl" />
      <ExclamationMark className="absolute -top-0 left-[13px] rotate-[30deg] text-2xl md:left-[17px] md:text-4xl" />
    </div>
  );
}

export function QuestionMark({ className, big = false }: MarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute font-poetsen-one text-transparent md:scale-125 xl:scale-150',
        big
          ? '[-webkit-text-stroke:3px_white]'
          : '[-webkit-text-stroke:2px_white]',
        className
      )}
    >
      ?
    </span>
  );
}

export function TripleQuestionMark({
  side
}: {
  side: 'left' | 'right' | 'center';
}) {
  if (side === 'left') {
    return (
      <>
        <QuestionMark className="top-[0px] left-[calc(50%-155px)] rotate-[-20deg] text-3xl md:top-5 md:left-[calc(50%-305px)] md:text-4xl" />
        <QuestionMark className="left-[calc(50%-120px)] rotate-[20deg] text-4xl md:top-4 md:left-[calc(50%-225px)] md:text-5xl" />
        <QuestionMark className="top-[-1px] left-[calc(50%-75px)] rotate-[-20deg] text-5xl md:top-3 md:left-[calc(50%-145px)] md:text-6xl" />
      </>
    );
  }
  if (side === 'right') {
    return (
      <>
        <QuestionMark className="top-[-1px] left-[calc(50%+50px)] rotate-[20deg] text-5xl md:top-3 md:left-[calc(50%+120px)] md:text-6xl" />
        <QuestionMark className="top-[-0.5px] left-[calc(50%+95px)] rotate-[-20deg] text-4xl md:top-4 md:left-[calc(50%+200px)] md:text-5xl" />
        <QuestionMark className="top-[0px] left-[calc(50%+130px)] rotate-[20deg] text-3xl md:top-5 md:left-[calc(50%+280px)] md:text-4xl" />
      </>
    );
  }
  return (
    <>
      <QuestionMark className="-top-[30px] left-[calc(50%-160px)] hidden -rotate-[40deg] text-3xl sm:block md:-top-[36px] md:left-[calc(50%-195px)] md:text-4xl" />
      <QuestionMark className="-top-[26px] left-[calc(50%-185px)] hidden -rotate-[60deg] text-5xl sm:block md:-top-[30px] md:left-[calc(50%-230px)] md:text-6xl" />
      <QuestionMark className="top-[4px] left-[calc(50%-185px)] hidden -rotate-[80deg] text-3xl sm:block md:top-[16px] md:left-[calc(50%-230px)] md:text-4xl" />
    </>
  );
}

export function DoubleGreaterThanMark({
  className,
  tone
}: {
  className?: string;
  tone?: Tone;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'w-fit font-poetsen-one text-transparent',
        !tone && '[-webkit-text-stroke:2px_white]',
        tone === 'mint' &&
          '[-webkit-text-stroke:2px_var(--color-brand-mint-ink)]',
        tone === 'yellow' &&
          '[-webkit-text-stroke:2px_var(--color-brand-yellow-ink)]',
        tone === 'blue' &&
          '[-webkit-text-stroke:2px_var(--color-brand-blue-ink)]',
        tone === 'lilac' &&
          '[-webkit-text-stroke:2px_var(--color-brand-lilac-ink)]',
        className
      )}
    >
      &gt;&gt;
    </div>
  );
}
