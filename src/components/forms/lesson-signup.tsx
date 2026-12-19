'use client';

import { type ReactNode, useState } from 'react';

import { Button } from '@/components/ui/button';
import { CloseButton, Dialog } from '@/components/ui/dialog';
import { Title } from '@/components/ui/title';
import type { Tone } from '@/content/tone';
import { type LessonKind, lessonSkills } from '@/lib/forms/schemas';

import {
  ConsentField,
  FieldGroup,
  RadioGroupField,
  RequiredNote,
  TextAreaField,
  TextField
} from './fields';
import { HCaptcha } from './h-captcha';
import { StatusDialogs } from './status-dialogs';
import { useFormSubmission } from './use-form-submission';

type LessonSignupProps = {
  kind: LessonKind;
  group?: string;
  tone: Tone;
  className?: string;
  children: ReactNode;
};

export function LessonSignup({
  kind,
  group,
  tone,
  className,
  children
}: LessonSignupProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { errors, status, canSubmit, setToken, onSubmit, onChange, dismiss } =
    useFormSubmission('lesson', { onSent: close });

  return (
    <>
      <Dialog
        open={open}
        onClose={close}
        label="Zapisz się na zajęcia"
        className="bg-white/10 font-roboto"
      >
        <div className="absolute top-1/2 left-1/2 flex max-h-[calc(100vh-50px)] w-[calc(100%-20px)] max-w-[700px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-5 overflow-auto rounded-[25px] bg-black px-5 py-10">
          <div>
            <CloseButton onClick={close} className="right-4" />
            <Title
              title="Zapisz się"
              subtitle="na zajęcia!"
              titleClassName="text-brand-yellow -left-6"
              subtitleClassName="left-4"
            />
          </div>
          <form
            noValidate
            onSubmit={onSubmit}
            onChange={onChange}
            className="mx-auto flex w-full flex-col items-center justify-center gap-4"
          >
            <input type="hidden" name="kind" value={kind} />
            {group && <input type="hidden" name="group" value={group} />}
            <FieldGroup title="Dane rodzica/opiekuna">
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
            <FieldGroup title="Dane dziecka">
              <TextField
                name="childName"
                label="Imię i nazwisko"
                placeholder="Wpisz imię i nazwisko"
                autoComplete="off"
                required
                error={errors.childName}
              />
              <TextField
                name="age"
                label="Wiek dziecka"
                placeholder="Wpisz wiek dziecka"
                inputMode="numeric"
                required
                error={errors.age}
              />
              <RadioGroupField
                name="skills"
                label="Opis umiejętności dziecka"
                options={lessonSkills}
                required
                error={errors.skills}
              />
              <TextAreaField
                name="message"
                label="Wiadomość (opcjonalnie)"
                placeholder={
                  kind === 'individual'
                    ? 'Prosimy o podanie preferowanych dni zajęć oraz dodatkowe prośby i uwagi...'
                    : 'Napisz wiadomość...'
                }
                rows={5}
                error={errors.message}
              />
            </FieldGroup>
            <ConsentField error={errors.consent} />
            <RequiredNote />
            <HCaptcha onVerify={setToken} onExpire={() => setToken('')} />
            <Button tone="yellow" type="submit" disabled={!canSubmit}>
              Zapisz &gt;&gt;
            </Button>
          </form>
        </div>
      </Dialog>
      <StatusDialogs status={status} onClose={dismiss} />
      <Button tone={tone} className={className} onClick={() => setOpen(true)}>
        {children}
      </Button>
    </>
  );
}
