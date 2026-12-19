import { site } from './site';

export type DocumentEntry = {
  title: string;
  description: string;
  href: string;
};

export const documents: DocumentEntry[] = [
  {
    title: 'Regulamin',
    description: 'Zasady zajęć i numer konta do przelewu.',
    href: site.documents.rules
  },
  {
    title: 'Zgoda na udział w zajęciach',
    description: 'Zgoda rodzica na udział dziecka w zajęciach.',
    href: site.documents.participationConsent
  },
  {
    title: 'Zgoda na wycieczkę',
    description: 'Potrzebna przy wyjazdach na skateparki w innych miastach.',
    href: site.documents.tripConsent
  },
  {
    title: 'Polityka prywatności',
    description: 'Jak przetwarzamy dane z formularzy.',
    href: site.documents.privacyPolicy
  },
  {
    title: 'Certyfikat instruktora',
    description:
      'Certyfikat ukończenia kursu instruktora deskorolki Polish Skate Federation (2020).',
    href: site.documents.certificate
  }
];
