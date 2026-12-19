import type { Tone } from '../lib/tone';

export type PricePoint = { description?: string; price: string };

export type PricingCard = {
  title: string;
  tone: Tone;
  pricePoints: PricePoint[];
  features: string[];
  wide?: boolean;
};

export const pricingCards: PricingCard[] = [
  {
    title: 'Zajęcia indywidualne',
    tone: 'mint',
    pricePoints: [
      { description: 'Jedna osoba / lekcja (60 min)', price: '120 zł' },
      {
        description: 'Dwie lub trzy osoby / lekcja (60 min)',
        price: '100 zł / os'
      }
    ],
    features: [
      'Spersonalizowana nauka',
      'Pełna uwaga instruktora',
      'Elastyczne terminy',
      'Dostosowany program'
    ]
  },
  {
    title: 'Zajęcia grupowe',
    tone: 'yellow',
    pricePoints: [
      { description: 'Grupa powyżej 3 osób', price: '300 zł / msc' }
    ],
    features: [
      'Nauka w grupie rówieśników',
      'Rozwój umiejętności społecznych',
      'Regularne terminy',
      'Podział na grupy wiekowe'
    ]
  },
  {
    title: 'Warsztaty w Twoim mieście',
    tone: 'lilac',
    pricePoints: [{ price: 'Wycena indywidualna' }],
    features: [
      'Kompletny sprzęt',
      'Profesjonalna opieka',
      'Dostosowany program',
      'Przeszkody i rampy',
      'Pokazy'
    ],
    wide: true
  }
];

export type PricingNote = { title: string; tone: Tone; text: string };

export const pricingNotes: PricingNote[] = [
  {
    title: 'Wyjazdy',
    tone: 'yellow',
    text: 'Ceny wyjazdów zależą od docelowego miejsca. Skontaktuj się z nami, aby uzyskać szczegółowe informacje o konkretnym wyjeździe.'
  },
  {
    title: 'Sprzęt',
    tone: 'mint',
    text: 'Wszystkie zajęcia obejmują wypożyczenie deskorolki oraz sprzętu ochronnego (kask, ochraniacze). Jeśli posiadasz własny sprzęt, zachęcamy do jego używania.'
  },
  {
    title: 'Płatność',
    tone: 'lilac',
    text: 'Opłata za zajęcia pobierana jest przed rozpoczęciem lekcji. Przyjmujemy płatności gotówką lub przelewem. Numer konta znajdziesz w regulaminie.'
  },
  {
    title: 'Odwołania',
    tone: 'blue',
    text: 'W przypadku odwołania zajęć z powodu złych warunków pogodowych, zajęcia zostają przełożone na inny termin bez dodatkowych kosztów.'
  }
];
