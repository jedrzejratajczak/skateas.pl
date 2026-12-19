import Link from 'next/link';
import { type ReactNode, useId } from 'react';

import { site } from '@/content/site';
import { cn } from '@/lib/cn';

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  hint?: string;
};

function Label({
  htmlFor,
  label,
  required
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="text-small font-medium text-fg">
      {label}
      {required && (
        <span aria-hidden="true" className="text-brand-yellow">
          {' '}
          *
        </span>
      )}
    </label>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? (
    <span id={id} className="text-small text-danger">
      {error}
    </span>
  ) : null;
}

const describedBy = (id: string, error?: string, hint?: string) =>
  [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') ||
  undefined;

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
  hint,
  type = 'text',
  autoComplete,
  inputMode
}: TextFieldProps) {
  const id = useId();
  return (
    <div className="flex w-full flex-col gap-1.5">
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
        aria-describedby={describedBy(id, error, hint)}
        className={cn(
          'min-h-12 w-full rounded-input border bg-surface px-4 text-base text-fg transition-colors duration-[120ms] focus:border-brand-yellow',
          error ? 'border-danger' : 'border-line-strong hover:border-fg-subtle'
        )}
      />
      <FieldError id={`${id}-error`} error={error} />
      {hint && !error && (
        <span id={`${id}-hint`} className="text-small text-fg-subtle">
          {hint}
        </span>
      )}
    </div>
  );
}

export function TextAreaField({
  name,
  label,
  error,
  required = false,
  placeholder,
  hint,
  rows
}: FieldProps & { rows: number }) {
  const id = useId();
  return (
    <div className="flex w-full flex-col gap-1.5">
      <Label htmlFor={id} label={label} required={required} />
      <textarea
        id={id}
        name={name}
        rows={rows}
        placeholder={placeholder}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(
          'w-full resize-y rounded-input border bg-surface px-4 py-3 text-base text-fg transition-colors duration-[120ms] focus:border-brand-yellow',
          error ? 'border-danger' : 'border-line-strong hover:border-fg-subtle'
        )}
      />
      <FieldError id={`${id}-error`} error={error} />
      {hint && !error && (
        <span id={`${id}-hint`} className="text-small text-fg-subtle">
          {hint}
        </span>
      )}
    </div>
  );
}

type Option = { value: string; label: string };

export function RadioGroupField({
  name,
  label,
  error,
  required = false,
  options,
  value,
  onChange
}: Omit<FieldProps, 'placeholder' | 'hint'> & {
  options: readonly (string | Option)[];
  value?: string;
  onChange?: (value: string) => void;
}) {
  const id = useId();
  return (
    <fieldset
      aria-describedby={error ? `${id}-error` : undefined}
      className="flex w-full flex-col gap-1.5"
    >
      <legend className="mb-1.5 text-small font-medium text-fg">
        {label}
        {required && (
          <span aria-hidden="true" className="text-brand-yellow">
            {' '}
            *
          </span>
        )}
      </legend>
      {options.map((option, index) => {
        const { value: optionValue, label: optionLabel } =
          typeof option === 'string'
            ? { value: option, label: option }
            : option;
        return (
          <label
            key={optionValue}
            className="flex min-h-11 cursor-pointer items-center gap-3 text-body text-fg-muted"
          >
            <input
              type="radio"
              name={name}
              value={optionValue}
              checked={value === undefined ? undefined : value === optionValue}
              onChange={onChange && (() => onChange(optionValue))}
              required={required}
              aria-invalid={index === 0 && Boolean(error)}
              className="size-5 shrink-0 cursor-pointer accent-brand-yellow"
            />
            {optionLabel}
          </label>
        );
      })}
      <FieldError id={`${id}-error`} error={error} />
    </fieldset>
  );
}

export function PrivacyNotice({
  kind,
  openInNewTab = false
}: {
  kind: 'contact' | 'lesson';
  openInNewTab?: boolean;
}) {
  return (
    <p className="text-small text-fg-subtle">
      Administratorem{' '}
      {kind === 'lesson' ? 'danych osobowych' : 'Twoich danych osobowych'} jest
      Akademia Skateboardingu Adam Szulc.{' '}
      {kind === 'lesson'
        ? 'Dane Twoje i dziecka z formularza przetwarzamy po to, aby skontaktować się w sprawie zapisu i dopasować zajęcia.'
        : 'Dane z formularza przetwarzamy po to, aby odpowiedzieć na Twoją wiadomość lub przygotować ofertę.'}{' '}
      Szczegóły, w tym informacje o Twoich prawach, znajdziesz w{' '}
      {openInNewTab ? (
        <a
          href={site.privacyPolicy}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium text-brand-yellow underline underline-offset-4"
        >
          polityce prywatności
        </a>
      ) : (
        <Link
          href={site.privacyPolicy}
          className="font-medium text-brand-yellow underline underline-offset-4"
        >
          polityce prywatności
        </Link>
      )}
      .
    </p>
  );
}
export function FieldGroup({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="flex w-full flex-col gap-4">
      <legend className="mb-4 font-display text-card text-brand-yellow">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

export function RequiredNote() {
  return (
    <p className="text-small text-fg-subtle">
      <span className="text-brand-yellow">*</span> pole obowiązkowe
    </p>
  );
}
