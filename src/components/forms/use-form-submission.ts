'use client';

import { type FormEvent, useRef, useState } from 'react';

import { HONEYPOT_FIELD } from '@/lib/captcha';
import { submitForm } from '@/lib/email/submit';
import { type FormErrors, readValues, validate } from '@/lib/forms/rules';
import { type FormName, forms } from '@/lib/forms/schemas';

export type SubmissionStatus = 'idle' | 'sending' | 'sent' | 'failed';

export const CAPTCHA_ERROR = 'captcha';
const CAPTCHA_MESSAGE = 'Zaznacz pole „Jestem człowiekiem”';

const focusFirstInvalid = (form: HTMLFormElement) =>
  requestAnimationFrame(() =>
    form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  );

export function useFormSubmission(
  name: FormName,
  { onSent }: { onSent?: () => void } = {}
) {
  const schema = forms[name];
  const fields = Object.keys(schema);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validated, setValidated] = useState(false);
  const [token, setToken] = useState('');
  const [captchaKey, setCaptchaKey] = useState(0);
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const sending = useRef(false);

  const read = (form: HTMLFormElement) =>
    readValues(Object.fromEntries(new FormData(form)), fields);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) {
      return;
    }
    const form = event.currentTarget;
    const values = read(form);
    const found: FormErrors = {
      ...validate(schema, values),
      ...(token ? {} : { [CAPTCHA_ERROR]: CAPTCHA_MESSAGE })
    };
    setErrors(found);
    setValidated(true);
    if (Object.keys(found).length > 0) {
      focusFirstInvalid(form);
      return;
    }
    const honeypot = new FormData(form).get(HONEYPOT_FIELD);
    sending.current = true;
    setStatus('sending');
    try {
      await submitForm(name, token, {
        ...values,
        [HONEYPOT_FIELD]: typeof honeypot === 'string' ? honeypot : ''
      });
      form.reset();
      setErrors({});
      setValidated(false);
      setStatus('sent');
      onSent?.();
    } catch {
      setStatus('failed');
    } finally {
      sending.current = false;
      setToken('');
      setCaptchaKey(key => key + 1);
    }
  };

  const onChange = (event: FormEvent<HTMLFormElement>) => {
    if (validated) {
      setErrors(validate(schema, read(event.currentTarget)));
    }
  };

  const onVerify = (value: string) => {
    setToken(value);
    setErrors(({ [CAPTCHA_ERROR]: _, ...rest }) => rest);
  };

  return {
    errors,
    status,
    hasToken: token !== '',
    sending: status === 'sending',
    captchaKey,
    onVerify,
    onExpire: () => setToken(''),
    onSubmit,
    onChange,
    dismiss: () => setStatus('idle')
  };
}
