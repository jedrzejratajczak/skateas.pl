'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { Button } from './Button';
import Checkbox from './Checkbox';
import { HCaptcha } from './HCaptcha';
import Input from './Input';
import { ErrorModal, SignupConfirmationModal } from './Modal';
import RadioGroup from './Radio';
import { sendEmail } from './sendEmail';
import Textarea from './Textarea';
import { Title } from './Title';
import {
  checked,
  email,
  pattern,
  required,
  useFormValidation
} from './useFormValidation';

type ModalProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const rules = {
  name_stc: [required('Imię i nazwisko jest wymagane')],
  email_stc: [
    required('E-mail jest wymagany'),
    email('Podaj poprawny adres e-mail')
  ],
  phone_stc: [
    required('Numer telefonu jest wymagany'),
    pattern(/^[0-9]{9}$/, 'Numer telefonu musi składać się z 9 cyfr')
  ],
  childName_stc: [required('Imię i nazwisko dziecka jest wymagane')],
  age_stc: [required('Musisz podać wiek dziecka')],
  skills_stc: [required('Musisz wybrać opis umiejętności dziecka')],
  month_stc: [required('Musisz wybrać miesiąc')],
  week_stc: [required('Musisz podać wybrany tydzień')],
  rules_stc: [checked('Wymagana jest zgoda na przetwarzanie danych osobowych')]
};

function STCForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [openError, setOpenError] = useState(false);
  const [token, setToken] = useState('');

  const { errors, onSubmit, onChange, reset } = useFormValidation(
    rules,
    async (values, form) => {
      try {
        await sendEmail({
          token,
          name: values.name_stc,
          email: values.email_stc,
          phone: values.phone_stc,
          childName: values.childName_stc,
          age: values.age_stc,
          skills: values.skills_stc,
          lessons: `Skate Trip Camp 2026 (${values.month_stc} - ${values.week_stc})`,
          message: values.message_stc,
          template: 'group' // Reusing group template as it fits
        });

        reset(form);
        setOpen(false);
        setOpenConfirmation(true);
      } catch (error) {
        console.error(error);
        setOpenError(true);
      }
    }
  );

  return (
    <div className="flex w-full flex-col items-center">
      <SignupConfirmationModal
        open={openConfirmation}
        setOpen={setOpenConfirmation}
      />
      <ErrorModal open={openError} setOpen={setOpenError} />

      <form
        className="mx-auto flex w-full flex-col items-center justify-center gap-4"
        onSubmit={onSubmit}
        onChange={onChange}
      >
        <p className="relative left-5 top-4 self-start rounded-bl-[50px] rounded-tl-[50px] rounded-tr-[50px] bg-[#FBD24D] px-[17.5px] py-1 font-bold text-black">
          Dane rodzica/opiekuna
        </p>
        <div className="relative flex w-full flex-col gap-5 rounded-[15px] border-[2px] border-[#FBD24D] bg-black/40 p-5">
          <Input
            name="name_stc"
            label="Imię i nazwisko"
            placeholder="Wpisz imię i nazwisko"
            required
            errorMessage={errors.name_stc}
          />
          <Input
            name="email_stc"
            label="E-mail"
            placeholder="Wpisz adres e-mail"
            required
            errorMessage={errors.email_stc}
          />
          <Input
            name="phone_stc"
            label="Numer telefonu"
            placeholder="Wpisz numer telefonu"
            required
            errorMessage={errors.phone_stc}
          />
        </div>

        <p className="relative left-5 top-4 self-start rounded-bl-[50px] rounded-tl-[50px] rounded-tr-[50px] bg-[#FBD24D] px-[17.5px] py-1 font-bold text-black">
          Dane dziecka i termin
        </p>
        <div className="relative flex w-full flex-col gap-5 rounded-[15px] border-[2px] border-[#FBD24D] bg-black/40 p-5">
          <Input
            name="childName_stc"
            label="Imię i nazwisko dziecka"
            placeholder="Wpisz imię i nazwisko dziecka"
            required
            errorMessage={errors.childName_stc}
          />
          <Input
            name="age_stc"
            label="Wiek dziecka"
            required
            errorMessage={errors.age_stc}
            placeholder="Wpisz wiek dziecka (8-16 lat)"
          />

          <RadioGroup
            name="month_stc"
            label="Wybierz miesiąc"
            required
            errorMessage={errors.month_stc}
            options={[
              { value: 'Lipiec', label: 'Lipiec' },
              { value: 'Sierpień', label: 'Sierpień' }
            ]}
          />

          <Input
            name="week_stc"
            label="Który tydzień wybierasz?"
            placeholder="Np. pierwszy tydzień lipca (06-10.07)"
            required
            errorMessage={errors.week_stc}
          />

          <RadioGroup
            name="skills_stc"
            required
            errorMessage={errors.skills_stc}
            label="Opis umiejętności dziecka"
            options={[
              {
                value: 'Początkujący (nauka od podstaw)',
                label: 'Początkujący (nauka od podstaw)'
              },
              {
                value: 'Średniozaawansowany (podstawy opanowane)',
                label: 'Średniozaawansowany (podstawy opanowane)'
              },
              {
                value: 'Zaawansowany (triki i skatepark)',
                label: 'Zaawansowany (triki i skatepark)'
              }
            ]}
          />

          <Textarea
            name="message_stc"
            label="Wiadomość dodatkowa (opcjonalnie)"
            placeholder="Napisz wiadomość..."
            rows={4}
            errorMessage={errors.message_stc}
          />
        </div>

        <Checkbox
          name="rules_stc"
          required
          errorMessage={errors.rules_stc}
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

        <HCaptcha
          onVerify={token => setToken(token)}
          onExpire={() => setToken('')}
        />

        <Button color="orange" disabled={!token} type="submit" className="mt-4">
          Zapisz na Skate Trip Camp &gt;&gt;
        </Button>
      </form>
    </div>
  );
}

export function STCSignupModal({ open, setOpen }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node))
        setOpen(false);
    };

    if (open) {
      window.addEventListener('mousedown', onClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('mousedown', onClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [open, setOpen]);

  if (!mounted || !open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/10 p-2 font-roboto backdrop-blur-xs sm:p-4">
      <div
        ref={ref}
        className="relative flex max-h-[90vh] w-full max-w-[750px] flex-col items-center gap-6 overflow-y-auto rounded-[25px] bg-black p-6 shadow-2xl sm:p-10"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 h-8 w-8 rounded-full border-[2px] border-white transition-transform hover:scale-110"
        >
          <div className="absolute left-1/2 top-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-sm bg-white" />
          <div className="absolute left-1/2 top-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-sm bg-white" />
        </button>

        <Title
          title="Zapisy na"
          subtitle="Skate Trip Camp"
          titleClassName="text-[#FBD24D] -left-6"
          subtitleClassName="left-4"
        />

        <STCForm setOpen={setOpen} />
      </div>
    </div>,
    document.body
  );
}
