import type { LessonKind } from '../lib/forms/schemas';

export type PricePoint = { price: string; description: string };

type PricingAction =
  | { type: 'signup'; kind: LessonKind; label: string }
  | { type: 'link'; href: string; label: string };

export type PricingCard = {
  title: string;
  featured?: boolean;
  pricePoints: PricePoint[];
  features: string[];
  action: PricingAction;
  detailsHref: string;
};

export const pricingCards: PricingCard[] = [
  {
    title: 'Zajęcia grupowe',
    featured: true,
    pricePoints: [
      { price: '300 zł', description: 'miesięcznie, grupa powyżej 3 osób' }
    ],
    features: [
      'Nauka w grupie rówieśników',
      'Regularne terminy',
      'Grupy dopasowane do poziomu',
      'Rozwój umiejętności społecznych'
    ],
    action: {
      type: 'signup',
      kind: 'group',
      label: 'Zapisz na zajęcia grupowe'
    },
    detailsHref: '/oferta/grupowe'
  },
  {
    title: 'Zajęcia indywidualne',
    pricePoints: [
      { price: '120 zł', description: 'jedna osoba, lekcja 60 min' },
      {
        price: '100 zł',
        description: 'od osoby przy 2-3 osobach, lekcja 60 min'
      }
    ],
    features: [
      'Pełna uwaga instruktora',
      'Program dopasowany do umiejętności',
      'Elastyczne terminy'
    ],
    action: {
      type: 'signup',
      kind: 'individual',
      label: 'Zapisz na zajęcia indywidualne'
    },
    detailsHref: '/oferta/indywidualne'
  },
  {
    title: 'Warsztaty',
    pricePoints: [
      { price: 'Wycena', description: 'indywidualna, dla grup 10-15 osób' }
    ],
    features: [
      'Kompletny sprzęt',
      'Opieka instruktorów',
      'Program dopasowany do grupy',
      'Przeszkody i rampy',
      'Pokazy'
    ],
    action: {
      type: 'link',
      href: '/oferta/warsztaty#kontakt',
      label: 'Zapytaj o warsztaty'
    },
    detailsHref: '/oferta/warsztaty'
  }
];

export type PricingNote = { title: string; text: string };

export const pricingNotes: PricingNote[] = [
  {
    title: 'Sprzęt',
    text: 'Brakującą deskorolkę, kask albo ochraniacze wypożyczysz u nas, jeśli dasz znać co najmniej dzień przed zajęciami. Własny sprzęt też można zabrać.'
  },
  {
    title: 'Płatność',
    text: 'Opłata do 10. dnia miesiąca z góry: gotówką na zajęciach, BLIK-iem albo przelewem. Numer konta i dane do BLIK-a znajdziesz w regulaminie.'
  },
  {
    title: 'Zła pogoda',
    text: 'Gdy odwołujemy zajęcia z powodu złej pogody, przekładamy je na inny termin bez dodatkowych kosztów.'
  },
  {
    title: 'Wyjazdy',
    text: 'Cena wyjazdu zależy od miejsca. Napisz, który wyjazd Cię interesuje, a podamy szczegóły.'
  }
];
