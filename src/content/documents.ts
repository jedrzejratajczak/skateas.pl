import type { Tone } from '../lib/tone';
import { site } from './site';

export type DocumentEntry = {
  title: string;
  tone: Tone;
  href: string;
  label: string;
};

export const documents: DocumentEntry[] = [
  {
    title: 'Regulamin',
    tone: 'lilac',
    href: site.documents.rules,
    label: 'Pobierz regulamin'
  },
  {
    title: 'Zgoda na udział w zajęciach',
    tone: 'blue',
    href: site.documents.participationConsent,
    label: 'Pobierz zgodę'
  },
  {
    title: 'Cennik',
    tone: 'yellow',
    href: '/oferta/cennik',
    label: 'Zobacz cennik'
  },
  {
    title: 'Zgoda na wycieczkę',
    tone: 'mint',
    href: site.documents.tripConsent,
    label: 'Pobierz zgodę'
  }
];
