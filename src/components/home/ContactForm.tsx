'use client';

import { useState } from 'react';

import { Button } from './Button';
import Checkbox from './Checkbox';
import { HCaptcha } from './HCaptcha';
import Input from './Input';
import { ErrorModal, SignupConfirmationModal } from './Modal';
import { sendEmail } from './sendEmail';
import Textarea from './Textarea';
import { checked, email, required, useFormValidation } from './useFormValidation';

const rules = {
  name: [required('Imię i nazwisko jest wymagane')],
  email: [
    required('E-mail jest wymagany'),
    email('Podaj poprawny adres e-mail')
  ],
  message: [required('Wiadomość jest wymagana')],
  rules: [checked('Wymagana jest zgoda na przetwarzanie danych osobowych')]
};

export default function ContactForm() {
  const [open, setOpen] = useState(false);
  const [openError, setOpenError] = useState(false);
  const [token, setToken] = useState('');

  const { errors, onSubmit, onChange, reset } = useFormValidation(
    rules,
    async (values, form) => {
      try {
        await sendEmail({
          token,
          email: values.email,
          message: values.message,
          name: values.name,
          template: 'contact'
        });

        reset(form);

        setOpen(true);
      } catch (error) {
        console.error(error);
        setOpenError(true);
      }
    }
  );

  return (
    <form
      className="mx-auto flex w-full flex-col items-center justify-center gap-4 py-3 md:max-w-[75%] lg:max-w-[65%] xl:max-w-[55%] 2xl:max-w-[1000px]"
      onSubmit={onSubmit}
      onChange={onChange}
    >
      <SignupConfirmationModal open={open} setOpen={setOpen} />
      <ErrorModal open={openError} setOpen={setOpenError} />
      <Input
        name="name"
        label="Imię i nazwisko"
        placeholder="Wpisz imię i nazwisko"
        required
        errorMessage={errors.name}
      />
      <Input
        name="email"
        label="E-mail"
        placeholder="Wpisz adres e-mail"
        required
        errorMessage={errors.email}
      />
      <Textarea
        label="Wiadomość"
        name="message"
        placeholder="Napisz wiadomość..."
        required
        rows={8}
        errorMessage={errors.message}
      />
      <Checkbox
        name="rules"
        required
        errorMessage={errors.rules}
      >
        Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z{' '}
        <a
          href="/home/docs/polityka-prywatnosci.pdf"
          className="font-medium text-[#FFC600]"
          rel="noreferrer noopener"
          target="_blank"
        >
          polityką prywatności
        </a>{' '}
        w celu odpowiedzi na moje zapytanie
      </Checkbox>
      <p className="self-start font-roboto text-xs text-white lg:text-sm">
        * pola obowiązkowe
      </p>
      <HCaptcha
        onVerify={token => setToken(token)}
        onExpire={() => setToken('')}
      />
      <Button color="pink" disabled={!token}>
        Wyślij wiadomość &gt;&gt;
      </Button>
    </form>
  );
}
