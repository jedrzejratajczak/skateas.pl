import type { LessonKind } from '../lib/forms/schemas';

export type OfferKey = 'group' | 'individual' | 'trips' | 'workshops';

export type Offer = {
  key: OfferKey;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  imageFocus: string;
  price: string;
  priceNote?: string;
  summary: string;
  lessonKind?: LessonKind;
};

export const offers: Offer[] = [
  {
    key: 'group',
    title: 'Zajęcia grupowe',
    href: '/oferta/grupowe',
    image: '/home/offers/offer2.webp',
    imageAlt: 'Uczestnicy zajęć grupowych z deskorolkami',
    imageFocus: '50% 40%',
    price: '300 zł / miesiąc',
    summary:
      'Regularna nauka w grupie rówieśników, od pierwszych kroków na desce po triki.',
    lessonKind: 'group'
  },
  {
    key: 'individual',
    title: 'Zajęcia indywidualne',
    href: '/oferta/indywidualne',
    image: '/home/gallery/gallery10.webp',
    imageAlt: 'Młodzież z deskorolkami podczas warsztatów w plenerze',
    imageFocus: '75% 25%',
    price: '120 zł / 60 min',
    priceNote: '100 zł od osoby przy 2-3 osobach',
    summary:
      'Lekcje jeden na jeden albo w 2-3 osoby, dla dzieci i dorosłych, w terminie dopasowanym do Was.',
    lessonKind: 'individual'
  },
  {
    key: 'trips',
    title: 'Wyjazdy',
    href: '/oferta/wyjazdy',
    image: '/home/offers/offer3.webp',
    imageAlt: 'Grupa dzieci z deskorolkami i instruktor na rampie skateparku',
    imageFocus: '50% 30%',
    price: 'Cena zależy od miejsca',
    summary:
      'Jednodniowe wypady na skateparki w innych miastach, np. do Rawicza, Leszna i Opola.'
  },
  {
    key: 'workshops',
    title: 'Warsztaty',
    href: '/oferta/warsztaty',
    image: '/home/gallery/gallery2.webp',
    imageAlt: 'Warsztaty w sali: dzieci w kaskach ćwiczą na deskorolkach',
    imageFocus: '50% 55%',
    price: 'Wycena indywidualna',
    summary:
      'Warsztaty dla grup 10-15 osób: szkoły, kolonie, eventy i urodziny, ze sprzętem i przeszkodami.'
  }
];

export const offerByKey = (key: OfferKey) => {
  const offer = offers.find(item => item.key === key);
  if (!offer) {
    throw new Error(`Unknown offer ${key}`);
  }
  return offer;
};

export const cooperation = {
  title: 'Współpraca',
  href: '/oferta/wspolpraca',
  summary:
    'Warsztaty, zajęcia i eventy skateboardowe dla miast, fundacji i organizacji, zwłaszcza w wakacje.'
};
