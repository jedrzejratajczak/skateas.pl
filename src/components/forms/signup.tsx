'use client';

import {
  createContext,
  type ReactNode,
  use,
  useCallback,
  useMemo,
  useState
} from 'react';

import { Button } from '@/components/ui/button';
import { CloseButton, Dialog } from '@/components/ui/dialog';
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
import { SIGNUP_SENT, StatusDialogs } from './status-dialogs';
import { useFormSubmission } from './use-form-submission';

const kindLabels: Record<LessonKind, string> = {
  group: 'Zajęcia grupowe',
  individual: 'Zajęcia indywidualne'
};

type SignupContextValue = {
  open: boolean;
  openSignup: (kind?: LessonKind) => void;
};

const SignupContext = createContext<SignupContextValue | null>(null);

export function useSignup() {
  const context = use(SignupContext);
  if (!context) {
    throw new Error('useSignup must be used inside SignupProvider');
  }
  return context;
}

export function SignupProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<LessonKind>('group');
  const openSignup = useCallback((next?: LessonKind) => {
    if (next) {
      setKind(next);
    }
    setOpen(true);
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
    dismiss,
    reset
  } = useFormSubmission('lesson', {
    onSent: () => {
      setOpen(false);
      setKind('group');
    }
  });
  const close = () => {
    setOpen(false);
    reset();
    onExpire();
  };
  const value = useMemo(() => ({ open, openSignup }), [open, openSignup]);

  return (
    <SignupContext value={value}>
      {children}
      <Dialog open={open} onClose={close} label="Zapisz dziecko na zajęcia">
        <div className="mb-6 flex items-start justify-between gap-4">
          <p className="font-display text-title text-brand-yellow">
            Zapisz dziecko
            <span className="block ps-5 text-title-sub text-fg">
              na zajęcia
            </span>
          </p>
          <CloseButton onClick={close} autoFocus className="-me-2 -mt-2" />
        </div>
        <form
          noValidate
          onSubmit={onSubmit}
          onChange={onChange}
          className="flex flex-col gap-8"
        >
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
            {open && (
              <HCaptcha
                key={captchaKey}
                onVerify={onVerify}
                onExpire={onExpire}
                error={errors.captcha}
              />
            )}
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
      </Dialog>
      <StatusDialogs
        status={status}
        sentMessage={SIGNUP_SENT}
        onClose={dismiss}
      />
    </SignupContext>
  );
}

export function SignupButton({
  kind,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className
}: {
  kind?: LessonKind;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ink';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  className?: string;
}) {
  const { openSignup } = useSignup();
  return (
    <Button
      variant={variant}
      size={size}
      arrow={arrow}
      onClick={() => openSignup(kind)}
      className={className}
    >
      {children}
    </Button>
  );
}
