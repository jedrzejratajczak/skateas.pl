'use client';

import { MessageDialog } from '@/components/ui/dialog';

import type { SubmissionStatus } from './use-form-submission';

export const SIGNUP_SENT =
  "Dziękujemy za zapisanie się! Cieszymy się, że dołączasz do naszej skate'owej ekipy. Wkrótce skontaktujemy się z Tobą telefonicznie lub mailowo, aby przekazać więcej informacji i ustalić szczegóły. Do zobaczenia na zajęciach!";

export const MESSAGE_SENT =
  'Dziękujemy za wiadomość! Odpowiemy mailowo najszybciej, jak to możliwe.';

const FAILED =
  'Coś poszło nie tak. Spróbuj ponownie lub skontaktuj się z nami mailowo lub telefonicznie.';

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
        message={sentMessage}
        tone="success"
      />
      <MessageDialog
        open={status === 'failed'}
        onClose={onClose}
        message={FAILED}
        tone="error"
      />
    </>
  );
}
