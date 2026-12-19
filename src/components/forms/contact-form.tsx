'use client';

import { Button } from '@/components/ui/button';

import {
  PrivacyNotice,
  RequiredNote,
  TextAreaField,
  TextField
} from './fields';
import { HCaptcha } from './h-captcha';
import { MESSAGE_SENT, StatusDialogs } from './status-dialogs';
import { useFormSubmission } from './use-form-submission';

export function ContactForm({ placeholder }: { placeholder?: string }) {
  const {
    errors,
    status,
    sending,
    captchaKey,
    onVerify,
    onExpire,
    onSubmit,
    onChange,
    dismiss
  } = useFormSubmission('contact');

  return (
    <form
      noValidate
      aria-label="Formularz kontaktowy"
      onSubmit={onSubmit}
      onChange={onChange}
      className="flex w-full flex-col gap-5"
    >
      <StatusDialogs
        status={status}
        sentMessage={MESSAGE_SENT}
        onClose={dismiss}
      />
      <TextField
        name="name"
        label="Imię i nazwisko"
        autoComplete="name"
        required
        error={errors.name}
      />
      <TextField
        name="email"
        type="email"
        label="E-mail"
        autoComplete="email"
        required
        error={errors.email}
      />
      <TextAreaField
        name="message"
        label="Wiadomość"
        placeholder={placeholder}
        rows={6}
        required
        error={errors.message}
      />
      <RequiredNote />
      <HCaptcha
        key={captchaKey}
        onVerify={onVerify}
        onExpire={onExpire}
        error={errors.captcha}
      />
      <Button
        type="submit"
        size="lg"
        busy={sending}
        className="w-full sm:w-auto sm:self-start"
      >
        Wyślij wiadomość
      </Button>
      <PrivacyNotice kind="contact" />
    </form>
  );
}
