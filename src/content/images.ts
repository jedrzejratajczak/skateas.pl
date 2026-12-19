export type Picture = { src: string; width: number; height: number };

const picture = (src: string, width: number, height: number): Picture => ({
  src,
  width,
  height
});

export type Review = Picture & { alt: string };

const review = (
  src: string,
  width: number,
  height: number,
  alt: string
): Review => ({ src, width, height, alt });

export const reviewPairs: [Review, Review][] = [
  [
    review(
      '/home/comments/comment5.webp',
      683,
      343,
      'Opinia Jacka, ocena 5 na 5: „Bardzo polecam! Syn siedział często w domu przy komputerze. Kuzyn, który uczył się u Pana Adama, zachęcił go do jazdy na desce i zapisaliśmy go. W końcu odciął się od świata gier i znalazł fajne zajęcie. Jest bardzo zadowolony!”'
    ),
    review(
      '/home/comments/comment2.webp',
      638,
      150,
      'Opinia Ani Płandy, ocena 5 na 5: „Adam to świetny instruktor, bardzo polecam!!!”'
    )
  ],
  [
    review(
      '/home/comments/comment8.webp',
      691,
      264,
      'Opinia Bartosza, ocena 5 na 5: „10/10. Adam ma super podejście, a lekcje zawsze są ciekawe, można się dużo nauczyć ;)”'
    ),
    review(
      '/home/comments/comment4.webp',
      636,
      216,
      'Opinia Piotra Wędzonki, ocena 5 na 5: „Właściwy człowiek na właściwym miejscu! Adam świetnie jeździ na desce, ale przede wszystkim ma super podejście do młodych ludzi, nawiązuje z nimi dobry kontakt i naturalnie dzieli się swoimi umiejętnościami. Szczerze polecam.”'
    )
  ],
  [
    review(
      '/home/comments/comment6.webp',
      691,
      344,
      'Opinia Estery, ocena 5 na 5: „Córka uwielbia chodzić na lekcje do Pana Adama, który zaraża swoją pasją dzieciaki. Ma genialne podejście, wspaniale przekazuje swoją wiedzę i po paru lekcjach widać niesamowite efekty. Do tego bez stresu, na pełnym luzie. Naprawdę warto i gorąco polecam.”'
    ),
    review(
      '/home/comments/comment3.webp',
      637,
      195,
      'Opinia Karoliny Jędrzejkiewicz-Nowak, ocena 5 na 5: „Świetne zajęcia i rewelacyjny trener Adam. Dzieciaki go uwielbiają, ma bardzo dobre podejście i mega energię z ekipą młodych skejtów ;) Bardzo polecam zarówno początkującym, jak i tym zaawansowanym.”'
    )
  ],
  [
    review(
      '/home/comments/comment7.webp',
      688,
      308,
      'Opinia Igi, ocena 5 na 5: „Dzień dobry! Potwierdzam, Pan Adam zaraża dzieciaki swoją pasją! Byłam pewna, że córka po pierwszych zajęciach powie, że to nie dla niej, a teraz aż miło się patrzy, jak śmiga :)”'
    ),
    review(
      '/home/comments/comment1.webp',
      635,
      240,
      'Opinia Marcina Molika, ocena 5 na 5: „Nasz syn jeździ z Adamem od ponad roku i jesteśmy bardzo zadowoleni z tej nauki. Bez AS przygoda z deską pewnie skończyłaby się szybko. Adam ma świetne podejście do dzieci, jest cierpliwym, pozytywnym i sympatycznym nauczycielem. Szczerze polecam każdemu, kto chce pomóc dzieciom wejść w ten sport.”'
    )
  ]
];

export type GalleryPhoto = Picture & {
  layout: 'standard' | 'tall' | 'wide' | 'large';
};

const photo = (
  src: string,
  width: number,
  height: number,
  layout: GalleryPhoto['layout']
): GalleryPhoto => ({ src, width, height, layout });

export const galleryPhotos: GalleryPhoto[] = [
  photo('/home/gallery/gallery1.webp', 1536, 2048, 'tall'),
  photo('/home/gallery/gallery2.webp', 2048, 1536, 'standard'),
  photo('/home/gallery/gallery3.webp', 1204, 806, 'standard'),
  photo('/home/gallery/gallery4.webp', 2048, 957, 'wide'),
  photo('/home/gallery/gallery5.webp', 2048, 1536, 'standard'),
  photo('/home/gallery/gallery6.webp', 2000, 1333, 'standard'),
  photo('/home/gallery/gallery7.webp', 2048, 1536, 'large'),
  photo('/home/gallery/gallery8.webp', 2000, 1333, 'standard'),
  photo('/home/gallery/gallery9.webp', 1200, 1800, 'tall'),
  photo('/home/gallery/gallery10.webp', 2048, 1365, 'standard'),
  photo('/home/gallery/gallery11.webp', 2048, 1536, 'wide'),
  photo('/home/gallery/gallery12.webp', 2048, 1365, 'standard'),
  photo('/home/gallery/gallery13.webp', 1532, 2048, 'standard'),
  photo('/home/gallery/gallery14.webp', 2455, 3682, 'large')
];

export const galleryPreview: string[] = [
  '/home/mini-gallery/gallery1.webp',
  '/home/mini-gallery/gallery2.webp',
  '/home/mini-gallery/gallery3.webp',
  '/home/mini-gallery/gallery4.webp'
];

export const camp = {
  poster: picture('/stc/stc_plakat.png', 1414, 2000),
  schedule: picture('/stc/stc_harmonogram.png', 723, 1024)
};
