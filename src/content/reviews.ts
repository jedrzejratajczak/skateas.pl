export type ReviewSource = 'google' | 'e-korepetycje';

export type Review = {
  author: string;
  quote: string;
  source: ReviewSource;
  featured?: boolean;
};

export const reviewSources: Record<
  ReviewSource,
  { name: string; linkLabel: string; href: string }
> = {
  google: {
    name: 'Google',
    linkLabel: 'Opinie w Google',
    href: 'https://www.google.com/maps?cid=12634719110848324633'
  },
  'e-korepetycje': {
    name: 'e-korepetycje.net',
    linkLabel: 'Opinie na e-korepetycje.net',
    href: 'https://www.e-korepetycje.net/skateakademia/jazda-na-deskorolce'
  }
};

export const reviews: Review[] = [
  {
    author: 'Estera',
    source: 'e-korepetycje',
    quote:
      'Córka uwielbia chodzić na lekcje do Pana Adama, który zaraża swoją pasją dzieciaki. Ma genialne podejście, wspaniale przekazuje swoją wiedzę i po paru lekcjach widać niesamowite efekty. Do tego bez stresu, na pełnym luzie. Naprawdę warto i gorąco polecam.',
    featured: true
  },
  {
    author: 'Jacek',
    source: 'e-korepetycje',
    quote:
      'Bardzo polecam! Syn siedział często w domu przy komputerze. Kuzyn, który uczył się u Pana Adama, zachęcił go do jazdy na desce i zapisaliśmy go. W końcu odciął się od świata gier i znalazł fajne zajęcie. Jest bardzo zadowolony!',
    featured: true
  },
  {
    author: 'Marcin Molik',
    source: 'google',
    quote:
      'Nasz syn jeździ z Adamem od ponad roku i jesteśmy bardzo zadowoleni z tej nauki. Bez AS przygoda z deską pewnie skończyłaby się szybko. Adam ma świetne podejście do dzieci, jest cierpliwym, pozytywnym i sympatycznym nauczycielem. Szczerze polecam każdemu, kto chce pomóc dzieciom wejść w ten sport.',
    featured: true
  },
  {
    author: 'Iga',
    source: 'e-korepetycje',
    quote:
      'Dzień dobry! Potwierdzam, Pan Adam zaraża dzieciaki swoją pasją! Byłam pewna, że córka po pierwszych zajęciach powie, że to nie dla niej, a teraz aż miło się patrzy, jak śmiga :)'
  },
  {
    author: 'Karolina Jędrzejkiewicz-Nowak',
    source: 'google',
    quote:
      'Świetne zajęcia i rewelacyjny trener Adam. Dzieciaki go uwielbiają, ma bardzo dobre podejście i mega energię z ekipą młodych skejtów ;) Bardzo polecam zarówno początkującym, jak i tym zaawansowanym.'
  },
  {
    author: 'Piotr Wędzonka',
    source: 'google',
    quote:
      'Właściwy człowiek na właściwym miejscu! Adam świetnie jeździ na desce, ale przede wszystkim ma super podejście do młodych ludzi, nawiązuje z nimi dobry kontakt i naturalnie dzieli się swoimi umiejętnościami. Szczerze polecam.'
  },
  {
    author: 'Tomek Chołast',
    source: 'google',
    quote:
      'Mój syn złapał zajawkę od pierwszych zajęć taką, że teraz codziennie katuje deskę!'
  },
  {
    author: 'Bartosz',
    source: 'e-korepetycje',
    quote:
      '10/10. Adam ma super podejście, a lekcje zawsze są ciekawe, można się dużo nauczyć ;)'
  },
  {
    author: 'Ania Płanda',
    source: 'google',
    quote: 'Adam to świetny instruktor, bardzo polecam!!!'
  }
];
