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
  group?: string;
  type: string;
};

const rules = {
  name2: [required('Imię i nazwisko jest wymagane')],
  email2: [
    required('E-mail jest wymagany'),
    email('Podaj poprawny adres e-mail')
  ],
  phone2: [
    required('Numer telefonu jest wymagany'),
    pattern(/^[0-9]{9}$/, 'Numer telefonu musi składać się z 9 cyfr')
  ],
  childName2: [required('Imię i nazwisko dziecka jest wymagane')],
  age2: [required('Musisz podać wiek dziecka')],
  skills2: [required('Musisz wybrać opis umiejętności dziecka')],
  rules2: [checked('Wymagana jest zgoda na przetwarzanie danych osobowych')]
};

function Modal({ open, setOpen, group, type }: ModalProps) {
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
          name: values.name2,
          email: values.email2,
          phone: values.phone2,
          childName: values.childName2,
          age: values.age2,
          skills: values.skills2,
          lessons:
            type === 'individual'
              ? 'Zajęcia indywidualne'
              : group
                ? `Zajęcia grupowe ${group}`
                : 'Zajęcia grupowe',
          message: values.message2,
          template: type === 'individual' ? 'solo' : 'group'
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

  useEffect(() => {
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
  }, [setOpen, open]);

  return (
    <div
      className={`fixed inset-0 z-40 bg-white/10 font-roboto ${open ? 'block' : 'hidden'}`}
    >
      <div
        ref={ref}
        className="absolute left-1/2 top-1/2 flex max-h-[calc(100vh-50px)] w-[calc(100%-20px)] max-w-[700px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-5 overflow-auto rounded-[25px] bg-black px-5 py-10"
      >
        <div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 h-8 w-8 rounded-full border-[2px] border-white"
          >
            <div className="absolute left-1/2 top-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-sm bg-white" />
            <div className="absolute left-1/2 top-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-sm bg-white" />
          </button>
          <Title
            title="Zapisz się"
            subtitle="na zajęcia!"
            titleClassName="text-[#FBD24D] -left-6"
            subtitleClassName="left-4"
          />
        </div>
        <form
          className="mx-auto flex w-full flex-col items-center justify-center gap-4"
          onSubmit={onSubmit}
          onChange={onChange}
        >
          <SignupConfirmationModal
            open={openConfirmation}
            setOpen={setOpenConfirmation}
          />
          <ErrorModal open={openError} setOpen={setOpenError} />
          <p className="relative left-5 top-4 self-start rounded-bl-[50px] rounded-tl-[50px] rounded-tr-[50px] bg-[#FBD24D] px-[17.5px] py-1">
            Dane rodzica/opiekuna
          </p>
          <div className="relative flex w-full flex-col gap-5 rounded-[15px] border-[2px] border-[#FBD24D] p-5">
            <Input
              name="name2"
              label="Imię i nazwisko"
              placeholder="Wpisz imię i nazwisko"
              required
              errorMessage={errors.name2}
            />
            <Input
              name="email2"
              label="E-mail"
              placeholder="Wpisz adres e-mail"
              required
              errorMessage={errors.email2}
            />
            <Input
              name="phone2"
              label="Numer telefonu"
              placeholder="Wpisz numer telefonu"
              required
              errorMessage={errors.phone2}
            />
          </div>
          <p className="relative left-5 top-4 self-start rounded-bl-[50px] rounded-tl-[50px] rounded-tr-[50px] bg-[#FBD24D] px-[17.5px] py-1">
            Dane dziecka
          </p>
          <div className="relative flex w-full flex-col gap-5 rounded-[15px] border-[2px] border-[#FBD24D] p-5">
            <Input
              name="childName2"
              label="Imię i nazwisko"
              placeholder="Wpisz imię i nazwisko"
              required
              errorMessage={errors.childName2}
            />
            <Input
              name="age2"
              label="Wiek dziecka"
              required
              errorMessage={errors.age2}
              placeholder="Wpisz wiek dziecka"
            />
            <RadioGroup
              name="skills2"
              required
              errorMessage={errors.skills2}
              label="Opis umiejętności dziecka"
              options={[
                {
                  value:
                    'Nigdy nie jeździł/a na deskorolce. Chce nauczyć się jazdy od podstaw.',
                  label:
                    'Nigdy nie jeździł/a na deskorolce. Chce nauczyć się jazdy od podstaw.'
                },
                {
                  value: 'Potrafi stanąć na deskorolce, odpychać się, skręcać.',
                  label: 'Potrafi stanąć na deskorolce, odpychać się, skręcać.'
                },
                {
                  value: 'Czuje się pewnie w jeździe, potrafi jakiś trick.',
                  label: 'Czuje się pewnie w jeździe, potrafi jakiś trick.'
                }
              ]}
            />
            <Textarea
              name="message2"
              label="Wiadomość (opcjonalnie)"
              placeholder={
                type === 'individual'
                  ? 'Prosimy o podanie preferowanych dni zajęć oraz dodatkowe prośby i uwagi...'
                  : 'Napisz wiadomość...'
              }
              rows={5}
              errorMessage={errors.message2}
            />
          </div>
          <Checkbox
            name="rules2"
            required
            errorMessage={errors.rules2}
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
          <Button color="orange" disabled={!token}>
            Zapisz &gt;&gt;
          </Button>
        </form>
      </div>
    </div>
  );
}

export function SignupModal({
  open,
  setOpen,
  type,
  group
}: Omit<ModalProps, 'text'>) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  return mounted
    ? createPortal(
      <Modal open={open} setOpen={setOpen} group={group} type={type} />,
      document.body
    )
    : null;
}
