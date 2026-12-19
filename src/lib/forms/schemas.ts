import { campMonths } from '../../content/camp';

import { accepted, email, oneOf, phone, required, type Schema } from './rules';

const CONSENT = 'Wymagana jest zgoda na przetwarzanie danych osobowych';

export const lessonSkills = [
  'Nigdy nie jeździł/a na deskorolce. Chce nauczyć się jazdy od podstaw.',
  'Potrafi stanąć na deskorolce, odpychać się, skręcać.',
  'Czuje się pewnie w jeździe, potrafi jakiś trick.'
] as const;

export const campSkills = [
  'Początkujący (nauka od podstaw)',
  'Średniozaawansowany (podstawy opanowane)',
  'Zaawansowany (triki i skatepark)'
] as const;

export const lessonKinds = ['group', 'individual'] as const;
export type LessonKind = (typeof lessonKinds)[number];

const guardian: Schema = {
  name: [required('Imię i nazwisko jest wymagane')],
  email: [
    required('E-mail jest wymagany'),
    email('Podaj poprawny adres e-mail')
  ],
  phone: [
    required('Numer telefonu jest wymagany'),
    phone('Numer telefonu musi składać się z 9 cyfr')
  ],
  childName: [required('Imię i nazwisko dziecka jest wymagane')],
  age: [required('Musisz podać wiek dziecka')],
  message: [],
  consent: [accepted(CONSENT)]
};

export const forms = {
  contact: {
    name: [required('Imię i nazwisko jest wymagane')],
    email: [
      required('E-mail jest wymagany'),
      email('Podaj poprawny adres e-mail')
    ],
    message: [required('Wiadomość jest wymagana')],
    consent: [accepted(CONSENT)]
  },
  lesson: {
    ...guardian,
    skills: [
      required('Musisz wybrać opis umiejętności dziecka'),
      oneOf(lessonSkills, 'Wybierz jedną z podanych odpowiedzi')
    ],
    kind: [
      required('Nieznany rodzaj zajęć'),
      oneOf(lessonKinds, 'Nieznany rodzaj zajęć')
    ],
    group: []
  },
  camp: {
    ...guardian,
    skills: [
      required('Musisz wybrać opis umiejętności dziecka'),
      oneOf(campSkills, 'Wybierz jedną z podanych odpowiedzi')
    ],
    month: [
      required('Musisz wybrać miesiąc'),
      oneOf(campMonths, 'Wybierz jeden z podanych miesięcy')
    ],
    week: [required('Musisz podać wybrany tydzień')]
  }
} satisfies Record<string, Schema>;

export type FormName = keyof typeof forms;

export const isFormName = (value: unknown): value is FormName =>
  typeof value === 'string' && Object.hasOwn(forms, value);
