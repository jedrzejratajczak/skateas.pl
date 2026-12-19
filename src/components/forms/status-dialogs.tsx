'use client';

import {
  MailLink,
  PhoneReveal,
  WhatsAppButton
} from '@/components/ui/contact-actions';
import { MessageDialog } from '@/components/ui/dialog';

import type { SubmissionStatus } from './use-form-submission';

export const SIGNUP_SENT =
  'Zgłoszenie dotarło. Wkrótce skontaktujemy się z Tobą telefonicznie albo mailowo, żeby ustalić szczegóły. Do zobaczenia na zajęciach!';

export const MESSAGE_SENT =
  'Wiadomość dotarła. Odpowiemy mailowo najszybciej, jak to możliwe.';

const FAILED =
  'Coś poszło nie tak. Spróbuj ponownie za chwilę albo skontaktuj się z nami bezpośrednio:';

export function StatusDialogs({
  status,
  sentMessage,
  onClose
}: {
  status: SubmissionStatus;
  sentMessage: string;
  onClose: () => void;
}) {
  return (
    <>
      <MessageDialog
        open={status === 'sent'}
        onClose={onClose}
        title="Dziękujemy!"
        message={sentMessage}
        tone="success"
      />
      <MessageDialog
        open={status === 'failed'}
        onClose={onClose}
        title="Nie udało się wysłać"
        message={FAILED}
        tone="error"
      >
        <div className="flex flex-col items-start gap-1">
          <WhatsAppButton className="mb-2" />
          <PhoneReveal />
          <MailLink />
        </div>
      </MessageDialog>
    </>
  );
}
