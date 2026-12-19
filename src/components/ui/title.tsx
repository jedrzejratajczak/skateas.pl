import { cn } from '@/lib/cn';

import { TripleExclamationMark, TripleQuestionMark } from './marks';

type TitleProps = {
  title: string;
  subtitle?: string;
  level?: 'h1' | 'h2';
  id?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  decorationClassName?: string;
  decoration?: 'exclamations' | 'questions' | 'questions-left';
};

export function Title({
  title,
  subtitle,
  level: Heading = 'h2',
  id,
  className,
  titleClassName,
  subtitleClassName,
  decorationClassName,
  decoration
}: TitleProps) {
  return (
    <div
      id={id}
      className={cn(
        'relative scroll-mt-[100px] text-center font-poetsen-one text-white',
        className
      )}
    >
      {decoration === 'questions' && <TripleQuestionMark side="left" />}
      <Heading>
        <span
          className={cn('relative block text-4xl md:text-5xl', titleClassName)}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className={cn(
              'relative block text-2xl md:text-4xl',
              subtitleClassName
            )}
          >
            {subtitle}
          </span>
        )}
      </Heading>
      {decoration === 'exclamations' && (
        <TripleExclamationMark className={decorationClassName} />
      )}
      {decoration === 'questions' && <TripleQuestionMark side="right" />}
      {decoration === 'questions-left' && <TripleQuestionMark side="center" />}
    </div>
  );
}
