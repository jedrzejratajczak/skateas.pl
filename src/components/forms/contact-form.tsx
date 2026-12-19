'use client';

import { Button } from '@/components/ui/button';

import { ConsentField, RequiredNote, TextAreaField, TextField } from './fields';
import { HCaptcha } from './h-captcha';
import { StatusDialogs } from './status-dialogs';
import { useFormSubmission } from './use-form-submission';

export function ContactForm() {
  const { errors, status, canSubmit, setToken, onSubmit, onChange, dismiss } =
    useFormSubmission('contact');

  return (
    <form
      noValidate
      aria-label="Formularz kontaktowy"
      onSubmit={onSubmit}
      onChange={onChange}
      className="mx-auto flex w-full flex-col items-center justify-center gap-4 py-3 md:max-w-[75%] lg:max-w-[65%] xl:max-w-[55%] 2xl:max-w-[1000px]"
    >
      <StatusDialogs status={status} onClose={dismiss} />
      <TextField
        name="name"
        label="Imię i nazwisko"
        placeholder="Wpisz imię i nazwisko"
        autoComplete="name"
        required
        error={errors.name}
      />
      <TextField
        name="email"
        type="email"
        label="E-mail"
        placeholder="Wpisz adres e-mail"
        autoComplete="email"
        required
        error={errors.email}
      />
      <TextAreaField
        name="message"
        label="Wiadomość"
        placeholder="Napisz wiadomość..."
        rows={8}
        required
        error={errors.message}
      />
      <ConsentField error={errors.consent} />
      <RequiredNote />
      <HCaptcha onVerify={setToken} onExpire={() => setToken('')} />
      <Button tone="lilac" type="submit" disabled={!canSubmit}>
        Wyślij wiadomość &gt;&gt;
      </Button>
    </form>
  );
}
