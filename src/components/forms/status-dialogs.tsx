'use client';

import { MessageDialog } from '@/components/ui/dialog';

import type { SubmissionStatus } from './use-form-submission';

const SENT =
  "Dziękujemy za zapisanie się! Cieszymy się, że dołączasz do naszej skate'owej ekipy. Wkrótce skontaktujemy się z Tobą telefonicznie lub mailowo, aby przekazać więcej informacji i ustalić szczegóły. Do zobaczenia na zajęciach!";

const FAILED =
  'Coś poszło nie tak. Spróbuj ponownie lub skontaktuj się z nami mailowo lub telefonicznie.';

export function StatusDialogs({
  status,
  onClose
}: {
  status: SubmissionStatus;
  onClose: () => void;
}) {
  return (
    <>
      <MessageDialog
        open={status === 'sent'}
        onClose={onClose}
        message={SENT}
      />
      <MessageDialog
        open={status === 'failed'}
        onClose={onClose}
        message={FAILED}
      />
    </>
  );
}
