import type { LessonKind } from '../lib/forms/schemas';
import type { Tone } from '../lib/tone';

export type PricePoint = { price: string; description: string };

type PricingAction =
  | { type: 'signup'; kind: LessonKind; label: string }
  | { type: 'link'; href: string; label: string };

export type PricingCard = {
  title: string;
  tone: Tone;
  pricePoints: PricePoint[];
  features: string[];
  action: PricingAction;
  detailsHref: string;
};

export const pricingCards: PricingCard[] = [
  {
    title: 'Zajęcia grupowe',
    tone: 'yellow',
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
    tone: 'mint',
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
    tone: 'lilac',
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
    text: 'Każde zajęcia obejmują wypożyczenie deskorolki, kasku i ochraniaczy. Własny sprzęt też można zabrać.'
  },
  {
    title: 'Płatność',
    text: 'Opłatę pobieramy przed rozpoczęciem zajęć, gotówką albo przelewem. Numer konta znajdziesz w regulaminie.'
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
