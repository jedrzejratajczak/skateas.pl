'use client';

import { type FormEvent, useState } from 'react';

import { submitForm } from '@/lib/email/submit';
import { type FormErrors, type FormValues, validate } from '@/lib/forms/rules';
import { type FormName, forms } from '@/lib/forms/schemas';

export type SubmissionStatus = 'idle' | 'sending' | 'sent' | 'failed';

const readForm = (form: HTMLFormElement) => {
  const values: FormValues = {};
  for (const [key, value] of new FormData(form)) {
    if (typeof value === 'string') {
      values[key] = value;
    }
  }
  return values;
};

const focusFirstInvalid = (form: HTMLFormElement) =>
  requestAnimationFrame(() =>
    form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  );

export function useFormSubmission(
  name: FormName,
  { onSent }: { onSent?: () => void } = {}
) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [validated, setValidated] = useState(false);
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const schema = forms[name];

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readForm(form);
    const found = validate(schema, values);
    setErrors(found);
    setValidated(true);
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(form);
      return;
    }
    setStatus('sending');
    try {
      await submitForm(name, token, values);
      form.reset();
      setErrors({});
      setValidated(false);
      setStatus('sent');
      onSent?.();
    } catch {
      setStatus('failed');
    }
  };

  const onChange = (event: FormEvent<HTMLFormElement>) => {
    if (validated) {
      setErrors(validate(schema, readForm(event.currentTarget)));
    }
  };

  return {
    errors,
    status,
    canSubmit: token !== '' && status !== 'sending',
    setToken,
    onSubmit,
    onChange,
    dismiss: () => setStatus('idle')
  };
}
