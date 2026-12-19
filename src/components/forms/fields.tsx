import { type ReactNode, useId } from 'react';

import { site } from '@/content/site';
import { HONEYPOT_FIELD } from '@/lib/captcha';
import { cn } from '@/lib/cn';

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
};

function Label({
  htmlFor,
  id,
  label,
  required
}: {
  htmlFor?: string;
  id?: string;
  label: string;
  required?: boolean;
}) {
  const Tag = htmlFor ? 'label' : 'p';
  return (
    <Tag id={id} htmlFor={htmlFor} className="text-xs lg:text-sm">
      {label} {required && '*'}
    </Tag>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? (
    <span id={id} className="text-xs text-red-400 lg:text-sm">
      {error}
    </span>
  ) : null;
}

type TextFieldProps = FieldProps & {
  type?: 'text' | 'email' | 'tel';
  autoComplete?: string;
  inputMode?: 'text' | 'numeric' | 'email' | 'tel';
};

export function TextField({
  name,
  label,
  error,
  required = false,
  placeholder,
  type = 'text',
  autoComplete,
  inputMode
}: TextFieldProps) {
  const id = useId();
  return (
    <div className="flex w-full flex-col gap-2 font-roboto text-white">
      <Label htmlFor={id} label={label} required={required} />
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'rounded-full border border-white bg-transparent px-3 py-2.5 text-sm placeholder:text-neutral-400 focus:border-transparent focus:ring-2 focus:ring-amber-300 lg:text-base',
          error && 'border-0 ring-2 ring-red-500'
        )}
      />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

export function TextAreaField({
  name,
  label,
  error,
  required = false,
  placeholder,
  rows
}: FieldProps & { rows: number }) {
  const id = useId();
  return (
    <div className="flex w-full flex-col gap-2 font-roboto text-white">
      <Label htmlFor={id} label={label} required={required} />
      <textarea
        id={id}
        name={name}
        rows={rows}
        placeholder={placeholder}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'rounded-2xl border border-white bg-transparent px-3 py-2.5 text-sm placeholder:text-neutral-400 focus:border-transparent focus:ring-2 focus:ring-amber-300 lg:text-base',
          error && 'border-0 ring-2 ring-red-500'
        )}
      />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

export function RadioGroupField({
  name,
  label,
  error,
  required = false,
  options
}: Omit<FieldProps, 'placeholder'> & { options: readonly string[] }) {
  const id = useId();
  return (
    <div
      role="radiogroup"
      aria-labelledby={`${id}-label`}
      aria-required={required}
      aria-describedby={error ? `${id}-error` : undefined}
      className="flex w-full flex-col gap-2 font-roboto text-white"
    >
      <Label id={`${id}-label`} label={label} required={required} />
      <div className="flex flex-col gap-2">
        {options.map((option, index) => (
          <label key={option} className="flex items-center gap-2">
            <input
              type="radio"
              name={name}
              value={option}
              aria-invalid={index === 0 && Boolean(error)}
              className="text-amber-300 focus:ring-amber-300"
            />
            <span className="text-sm lg:text-base">{option}</span>
          </label>
        ))}
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

export function ConsentField({ error }: { error?: string }) {
  const id = useId();
  return (
    <div className="flex w-full flex-col flex-wrap gap-2 font-roboto text-xs text-white sm:text-sm">
      <div className="flex w-full items-center gap-2">
        <input
          id={id}
          name="consent"
          type="checkbox"
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            'rounded-[5px] border border-purple-400 bg-white text-purple-400 ring-offset-transparent! checked:bg-purple-400 checked:ring-0 hover:border-purple-500 hover:checked:bg-purple-500 focus:ring-1 focus:ring-amber-300',
            error && 'border-transparent ring-2 ring-red-400'
          )}
        />
        <label htmlFor={id}>
          Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z{' '}
          <a
            href={site.documents.privacyPolicy}
            className="font-medium text-brand-gold"
            rel="noreferrer noopener"
            target="_blank"
          >
            polityką prywatności
          </a>{' '}
          w celu odpowiedzi na moje zapytanie *
        </label>
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

export function FieldGroup({
  title,
  children,
  className,
  titleClassName
}: {
  title: string;
  children: ReactNode;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <>
      <p
        className={cn(
          'relative top-4 left-5 self-start rounded-tl-[50px] rounded-tr-[50px] rounded-bl-[50px] bg-brand-yellow px-[17.5px] py-1',
          titleClassName
        )}
      >
        {title}
      </p>
      <div
        className={cn(
          'relative flex w-full flex-col gap-5 rounded-[15px] border-[2px] border-brand-yellow p-5',
          className
        )}
      >
        {children}
      </div>
    </>
  );
}

export function RequiredNote() {
  return (
    <p className="self-start font-roboto text-xs text-white lg:text-sm">
      * pola obowiązkowe
    </p>
  );
}

export function HoneypotField() {
  return (
    <div
      aria-hidden="true"
      className="absolute -left-[9999px] h-px w-px overflow-hidden"
    >
      <label>
        Strona internetowa
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
    </div>
  );
}
