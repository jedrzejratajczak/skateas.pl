'use client';

import { createContext, type ReactNode, useContext, useState } from 'react';

import { Button } from '@/components/ui/button';
import { CloseButton, Dialog } from '@/components/ui/dialog';
import { Title } from '@/components/ui/title';
import { campMonths } from '@/content/camp';
import { campSkillLevels } from '@/lib/forms/schemas';

import {
  ConsentField,
  FieldGroup,
  HoneypotField,
  RadioGroupField,
  RequiredNote,
  TextAreaField,
  TextField
} from './fields';
import { HCaptcha } from './h-captcha';
import { SIGNUP_SENT, StatusDialogs } from './status-dialogs';
import { useFormSubmission } from './use-form-submission';

const OpenCampSignup = createContext<() => void>(() => undefined);

export function CampSignupProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const {
    errors,
    status,
    hasToken,
    sending,
    captchaKey,
    onVerify,
    onExpire,
    onSubmit,
    onChange,
    dismiss
  } = useFormSubmission('camp', { onSent: close });

  return (
    <OpenCampSignup.Provider value={() => setOpen(true)}>
      {children}
      <Dialog
        open={open}
        onClose={close}
        label="Zapisy na Skate Trip Camp"
        className="bg-white/10 p-2 font-roboto backdrop-blur-xs open:flex open:items-center open:justify-center sm:p-4"
      >
        <div className="relative flex max-h-[90vh] w-full max-w-[750px] flex-col items-center gap-6 overflow-y-auto rounded-[25px] bg-black p-6 shadow-2xl sm:p-10">
          <CloseButton
            onClick={close}
            className="top-4 right-4 transition-transform hover:scale-110"
          />
          <Title
            title="Zapisy na"
            subtitle="Skate Trip Camp"
            titleClassName="text-brand-yellow -left-6"
            subtitleClassName="left-4"
          />
          <form
            noValidate
            onSubmit={onSubmit}
            onChange={onChange}
            className="mx-auto flex w-full flex-col items-center justify-center gap-4"
          >
            <FieldGroup
              title="Dane rodzica/opiekuna"
              titleClassName="font-bold text-black"
              className="bg-black/40"
            >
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
              <TextField
                name="phone"
                type="tel"
                label="Numer telefonu"
                placeholder="Wpisz numer telefonu"
                autoComplete="tel-national"
                inputMode="tel"
                required
                error={errors.phone}
              />
            </FieldGroup>
            <FieldGroup
              title="Dane dziecka i termin"
              titleClassName="font-bold text-black"
              className="bg-black/40"
            >
              <TextField
                name="childName"
                label="Imię i nazwisko dziecka"
                placeholder="Wpisz imię i nazwisko dziecka"
                autoComplete="off"
                required
                error={errors.childName}
              />
              <TextField
                name="age"
                label="Wiek dziecka"
                placeholder="Wpisz wiek dziecka (8-16 lat)"
                inputMode="numeric"
                required
                error={errors.age}
              />
              <RadioGroupField
                name="month"
                label="Wybierz miesiąc"
                options={campMonths}
                required
                error={errors.month}
              />
              <TextField
                name="week"
                label="Który tydzień wybierasz?"
                placeholder="Np. pierwszy tydzień lipca (06-10.07)"
                required
                error={errors.week}
              />
              <RadioGroupField
                name="skills"
                label="Opis umiejętności dziecka"
                options={campSkillLevels}
                required
                error={errors.skills}
              />
              <TextAreaField
                name="message"
                label="Wiadomość dodatkowa (opcjonalnie)"
                placeholder="Napisz wiadomość..."
                rows={4}
                error={errors.message}
              />
            </FieldGroup>
            <ConsentField error={errors.consent} />
            <HoneypotField />
            <RequiredNote />
            <HCaptcha
              key={captchaKey}
              onVerify={onVerify}
              onExpire={onExpire}
              error={errors.captcha}
            />
            <Button
              tone="yellow"
              type="submit"
              inactive={!hasToken}
              disabled={sending}
              className="mt-4"
            >
              Zapisz na Skate Trip Camp
            </Button>
          </form>
        </div>
      </Dialog>
      <StatusDialogs
        status={status}
        sentMessage={SIGNUP_SENT}
        onClose={dismiss}
      />
    </OpenCampSignup.Provider>
  );
}

export function CampSignupButton({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  const open = useContext(OpenCampSignup);
  return (
    <Button tone="yellow" onClick={open} className={className}>
      {children}
    </Button>
  );
}
