import type { Tone } from '../lib/tone';

export type OfferCard = {
  title: string;
  text: string;
  href: string;
  image: string;
  tone: Tone;
  lowered?: boolean;
};

export const offerCards: OfferCard[] = [
  {
    title: 'Zajęcia indywidualne',
    text: 'Spersonalizowana nauka na lekcjach indywidualnych',
    href: '/oferta/indywidualne',
    image: '/home/offers/offer1.webp',
    tone: 'mint'
  },
  {
    title: 'Zajęcia grupowe',
    text: 'Wspólny rozwój i zabawa w grupie',
    href: '/oferta/grupowe',
    image: '/home/offers/offer2.webp',
    tone: 'yellow',
    lowered: true
  },
  {
    title: 'Wyjazdy',
    text: 'Jednodniowe wypady pełne wrażeń i ekspresowej nauki',
    href: '/oferta/wyjazdy',
    image: '/home/offers/offer3.webp',
    tone: 'blue'
  },
  {
    title: 'Warsztaty',
    text: 'Przeprowadzenie warsztatów deskorolkowych dla grup',
    href: '/oferta/warsztaty',
    image: '/home/offers/offer4.webp',
    tone: 'lilac',
    lowered: true
  }
];

export const workshopProvisions = [
  {
    icon: '/home/icons/skateboard.svg',
    label: 'kompletny sprzęt, w tym deskorolki, kaski, ochraniacze'
  },
  {
    icon: '/home/icons/check.svg',
    label: 'profesjonalną opiekę wykwalifikowanych instruktorów'
  },
  {
    icon: '/home/icons/skateboarder.svg',
    label: 'dostosowany trening deskorolkowy'
  },
  {
    icon: '/home/icons/ramp.svg',
    label: 'przeszkody, w celu urozmaicenia nauki i zabawy'
  }
];
