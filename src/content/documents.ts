import { site } from './site';
import type { Tone } from './tone';

export type DocumentEntry = {
  title: string;
  tone: Tone;
  href: string;
  label: string;
  internal?: boolean;
};

export const documents: DocumentEntry[] = [
  {
    title: 'Regulamin',
    tone: 'lilac',
    href: site.documents.rules,
    label: 'Pobierz regulamin >>'
  },
  {
    title: 'Zgoda na udział w zajęciach',
    tone: 'blue',
    href: site.documents.participationConsent,
    label: 'Pobierz zgodę >>'
  },
  {
    title: 'Cennik',
    tone: 'yellow',
    href: '/oferta/cennik',
    label: 'Zobacz cennik >>',
    internal: true
  },
  {
    title: 'Zgoda na wycieczkę',
    tone: 'mint',
    href: site.documents.tripConsent,
    label: 'Pobierz zgodę >>'
  }
];
