'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  type LessonKind,
  lessonKinds,
  lessonSkillLevels
} from '@/lib/forms/schemas';

import {
  FieldGroup,
  PrivacyNotice,
  RadioGroupField,
  RequiredNote,
  TextAreaField,
  TextField
} from './fields';
import { HCaptcha } from './h-captcha';
import { kindFromQuery } from './signup-link';
import { SIGNUP_SENT, StatusDialogs } from './status-dialogs';
import { useFormSubmission } from './use-form-submission';

const kindLabels: Record<LessonKind, string> = {
  group: 'Zajęcia grupowe',
  individual: 'Zajęcia indywidualne'
};

function KindFromQuery({ onKind }: { onKind: (kind: LessonKind) => void }) {
  const kind = kindFromQuery(useSearchParams()?.get('rodzaj') ?? null);
  useEffect(() => {
    onKind(kind);
  }, [kind, onKind]);
  return null;
}

export function SignupForm() {
  const [queryKind, setQueryKind] = useState<LessonKind>('group');
  const [kind, setKind] = useState<LessonKind>('group');
  const applyQueryKind = useCallback((next: LessonKind) => {
    setQueryKind(next);
    setKind(next);
  }, []);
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
  } = useFormSubmission('lesson', {
    onSent: () => setKind(queryKind)
  });

  return (
    <form
      noValidate
      aria-label="Formularz zapisu na zajęcia"
      onSubmit={onSubmit}
      onChange={onChange}
      className="flex flex-col gap-8"
    >
      <StatusDialogs
        status={status}
        sentMessage={SIGNUP_SENT}
        onClose={dismiss}
      />
      <Suspense fallback={null}>
        <KindFromQuery onKind={applyQueryKind} />
      </Suspense>
      <RadioGroupField
        name="kind"
        label="Rodzaj zajęć"
        options={lessonKinds.map(option => ({
          value: option,
          label: kindLabels[option]
        }))}
        value={kind}
        onChange={next => setKind(next as LessonKind)}
        required
        error={errors.kind}
      />
      <FieldGroup title="Rodzic lub opiekun">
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
        <TextField
          name="phone"
          type="tel"
          label="Numer telefonu"
          autoComplete="tel-national"
          inputMode="tel"
          required
          error={errors.phone}
        />
      </FieldGroup>
      <FieldGroup title="Dziecko">
        <TextField
          name="childName"
          label="Imię i nazwisko dziecka"
          autoComplete="off"
          required
          error={errors.childName}
        />
        <TextField
          name="age"
          label="Wiek dziecka"
          placeholder="np. 9"
          inputMode="numeric"
          required
          error={errors.age}
        />
        <RadioGroupField
          name="skills"
          label="Co dziecko już potrafi?"
          options={lessonSkillLevels}
          required
          error={errors.skills}
        />
        <TextAreaField
          name="message"
          label="Wiadomość (opcjonalnie)"
          hint={
            kind === 'individual'
              ? 'Podaj dni, które Wam pasują'
              : 'Pytania, uwagi albo dni, które Wam pasują'
          }
          rows={4}
          error={errors.message}
        />
      </FieldGroup>
      <div className="flex flex-col gap-4">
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
          Wyślij zgłoszenie
        </Button>
        <PrivacyNotice kind="lesson" openInNewTab />
      </div>
    </form>
  );
}
