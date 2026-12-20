import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import type { LessonKind } from '@/lib/forms/schemas';

export const SIGNUP_PATH = '/zapisy';
const INDIVIDUAL_QUERY = 'indywidualne';

export const signupHref = (kind?: LessonKind) =>
  kind === 'individual'
    ? `${SIGNUP_PATH}?rodzaj=${INDIVIDUAL_QUERY}`
    : SIGNUP_PATH;

export const kindFromQuery = (value: string | null): LessonKind =>
  value === INDIVIDUAL_QUERY ? 'individual' : 'group';

export function SignupLink({
  kind,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  current = false,
  className
}: {
  kind?: LessonKind;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ink';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  current?: boolean;
  className?: string;
}) {
  return (
    <Button
      href={signupHref(kind)}
      variant={variant}
      size={size}
      arrow={arrow}
      current={current}
      className={className}
    >
      {children}
    </Button>
  );
}
